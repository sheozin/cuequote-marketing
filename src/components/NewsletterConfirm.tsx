"use client";

import { useActionState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { confirmNewsletter } from "../app/actions";

export default function NewsletterConfirm({ token }: { token: string }) {
  const t = useTranslations("newsletterConfirm");
  const [state, formAction, isPending] = useActionState(confirmNewsletter, null);
  const finished = state === "done" || state === "invalid";

  return (
    <>
      <h1 style={{ fontFamily: "var(--font-dm-sans)", fontWeight: 800, fontSize: 32, color: "#08172E", marginBottom: 12 }}>{t(state === "done" ? "doneTitle" : "title")}</h1>
      <p role="status" style={{ fontSize: 17, color: "#4b5563", lineHeight: 1.7, maxWidth: 460, margin: "0 auto 32px" }}>
        {state ? t(state) : t("text")}
      </p>
      {finished ? (
        <Link href="/" style={{ color: "#047857", fontWeight: 600, fontSize: 16 }}>{t("home")}</Link>
      ) : (
        <form action={formAction}>
          <input type="hidden" name="token" value={token} />
          <button
            type="submit"
            disabled={isPending}
            style={{ background: "#10b981", color: "#fff", padding: "14px 32px", borderRadius: 12, fontWeight: 600, fontSize: 16, border: "none", cursor: "pointer", opacity: isPending ? 0.7 : 1 }}
          >
            {t("button")}
          </button>
        </form>
      )}
    </>
  );
}
