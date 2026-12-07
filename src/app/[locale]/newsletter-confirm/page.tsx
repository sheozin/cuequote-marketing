import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import Nav from "../../../components/Nav";
import Footer from "../../../components/Footer";
import NewsletterConfirm from "../../../components/NewsletterConfirm";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("newsletterConfirm");
  return { title: t("title"), robots: { index: false, follow: false }, referrer: "same-origin" };
}

export default async function NewsletterConfirmPage({ searchParams }: { searchParams: Promise<{ token?: string | string[] }> }) {
  const { token } = await searchParams;
  return (
    <>
      <Nav />
      <main style={{ minHeight: "60vh", padding: "160px 24px 80px", textAlign: "center" }}>
        <NewsletterConfirm token={typeof token === "string" ? token : ""} />
      </main>
      <Footer />
    </>
  );
}
