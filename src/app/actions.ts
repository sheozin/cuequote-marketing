"use server";

import { headers } from "next/headers";
import { createClient } from "@supabase/supabase-js";
import { isRateLimited } from "@/lib/rate-limit";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!
);

export type SubscribeFormState = {
  success: boolean;
  message: string;
} | null;

export async function subscribeEmail(
  _prevState: SubscribeFormState,
  formData: FormData
): Promise<SubscribeFormState> {
  // Honeypot bot protection — if filled, silently succeed
  const honeypot = formData.get("company_url")?.toString() ?? "";
  if (honeypot) {
    return { success: true, message: "You're subscribed!" };
  }

  const email = formData.get("email")?.toString().trim() ?? "";

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { success: false, message: "Please enter a valid email address." };
  }

  // Rate limit: 3 subscribe attempts per IP per 10 minutes
  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (isRateLimited(`subscribe:${ip}`, 3, 10 * 60 * 1000)) {
    return { success: false, message: "Too many requests. Please try again later." };
  }

  try {
    const { error } = await supabase.from("newsletter_subscribers").insert({ email });

    if (error) {
      // Unique constraint violation = already subscribed
      if (error.code === "23505") {
        // Unsubscribed before: the database emails them a link to confirm
        // (mig 573). A no-op for an address that is still active.
        const { error: reErr } = await supabase.rpc("newsletter_resubscribe", { p_email: email });
        if (reErr) {
          console.error("[Subscribe Error]", reErr);
          return { success: false, message: "Something went wrong. Please try again." };
        }
        return { success: true, message: "You're subscribed! We'll keep you in the loop." };
      }
      console.error("[Subscribe Error]", error);
      return { success: false, message: "Something went wrong. Please try again." };
    }
  } catch (err) {
    console.error("[Subscribe Error]", err);
    return { success: false, message: "Something went wrong. Please try again." };
  }

  return {
    success: true,
    message: "You're subscribed! We'll keep you in the loop.",
  };
}

/** The button on /newsletter-confirm. A button, not the link itself: mail scanners open links. */
export async function confirmNewsletter(
  _prevState: "done" | "invalid" | "error" | null,
  formData: FormData
): Promise<"done" | "invalid" | "error"> {
  const token = formData.get("token")?.toString() ?? "";
  if (!/^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(token)) return "invalid";
  const { data, error } = await supabase.rpc("newsletter_confirm", { p_token: token });
  if (error) {
    console.error("[Newsletter Confirm Error]", error);
    return "error";
  }
  return data ? "done" : "invalid";
}
