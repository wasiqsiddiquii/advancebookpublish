import { notFound } from "next/navigation";
import SectionEditor from "@/components/admin/editors";

const KEYS = ["branding", "header-footer", "contact", "seo", "home", "services", "authors", "portfolio", "testimonials", "faqs", "brands", "sample-books", "about", "legal", "chatbot", "leads", "account"];

export default async function Page({ params }: { params: Promise<{ section: string }> }) {
  const { section } = await params;
  if (!KEYS.includes(section)) notFound();
  return <SectionEditor section={section} />;
}
