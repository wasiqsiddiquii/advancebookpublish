import type { Metadata } from "next";
import { getContent } from "@/lib/content";
import { PageHero, CtaBand } from "@/components/site/Sections";
import SampleBooks from "@/components/site/SampleBooks";

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getContent();
  const p = seo.pages["sample-books"];
  return { title: p?.title || "Sample Books", description: p?.description, alternates: { canonical: "/sample-books" } };
}

export default async function SampleBooksPage() {
  const c = await getContent();
  return (
    <>
      <PageHero
        eyebrow="Sample Books"
        title="Open a Book. *Turn the Pages.*"
        subtitle="Flip through samples written, designed and formatted by our team — open the cover, turn each page and close the book when you're done."
        crumbs={[{ label: "Sample Books" }]}
      />
      <section className="pb-20">
        <div className="container-x">
          <SampleBooks books={c.sampleBooks} emblem={c.settings.favicon} />
        </div>
      </section>
      <CtaBand cta={{ ...c.home.cta, title: "Want your own book to look this good?" }} phone={c.contact.phones[0]} />
    </>
  );
}
