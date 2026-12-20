"use client";

import { ExternalLink } from "lucide-react";
import { useSection } from "../AdminContext";
import { Area, Field, Grid, ImageInput, ListEditor, Loading, PageTitle, SaveBar, Text, Toggle, uid } from "../ui";
import type { BookPage, SampleBook } from "@/lib/types";

export function SampleBooksEditor() {
  const s = useSection("sampleBooks");
  if (!s.draft) return <Loading />;
  return (
    <>
      <PageTitle title="Sample Books" desc="Books shown in the page-flip reader on /sample-books. Add a cover image (or use a colour cover), back-cover text and as many pages as you like.">
        <a href="/sample-books" target="_blank" className="btn-sm">
          <ExternalLink className="h-3.5 w-3.5" /> View page
        </a>
      </PageTitle>
      <ListEditor<SampleBook>
        items={s.draft}
        onChange={s.setDraft}
        title={(b) => `${b.title} — ${b.pages.length} pages${b.published ? "" : "  (hidden)"}`}
        thumb={(b) =>
          b.coverImage ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={b.coverImage} alt="" className="h-10 w-7 rounded-sm object-cover" />
          ) : (
            <span className="h-10 w-7 rounded-sm" style={{ background: b.coverColor }} />
          )
        }
        create={() => ({
          id: uid(),
          title: "New Book",
          subtitle: "",
          author: "Author Name",
          genre: "Fiction",
          description: "",
          coverImage: "",
          coverColor: "#12305c",
          backText: "",
          pages: [{ title: "Chapter One", text: "", image: "" }],
          published: true,
        })}
        addLabel="Add sample book"
        render={(b, up) => (
          <div className="space-y-5">
            <Toggle checked={b.published} onChange={(v) => up({ published: v })} label="Published" />
            <Grid>
              <Field label="Title">
                <Text value={b.title} onChange={(v) => up({ title: v })} />
              </Field>
              <Field label="Subtitle">
                <Text value={b.subtitle} onChange={(v) => up({ subtitle: v })} />
              </Field>
              <Field label="Author">
                <Text value={b.author} onChange={(v) => up({ author: v })} />
              </Field>
              <Field label="Genre">
                <Text value={b.genre} onChange={(v) => up({ genre: v })} />
              </Field>
              <Field label="Short description (above the reader)" full>
                <Area value={b.description} onChange={(v) => up({ description: v })} rows={2} />
              </Field>
              <Field label="Back-cover blurb" full>
                <Area value={b.backText} onChange={(v) => up({ backText: v })} rows={3} />
              </Field>
              <Field label="Cover colour (used when no cover image)">
                <div className="flex items-center gap-3">
                  <input type="color" value={b.coverColor} onChange={(e) => up({ coverColor: e.target.value })} className="h-11 w-14 cursor-pointer rounded-lg border border-white/10 bg-transparent" />
                  <Text value={b.coverColor} onChange={(v) => up({ coverColor: v })} />
                </div>
              </Field>
              <Field label="Front cover image (portrait, about 2:3)">
                <ImageInput value={b.coverImage} onChange={(v) => up({ coverImage: v })} aspect="aspect-[2/3] !max-w-[180px]" />
              </Field>
            </Grid>
            <div>
              <p className="mb-2 font-medium text-white">Pages</p>
              <p className="mb-3 text-xs text-slate-500">Keep each page to roughly 80–120 words so it fits. Separate paragraphs with a blank line.</p>
              <ListEditor<BookPage>
                items={b.pages}
                onChange={(v) => up({ pages: v })}
                title={(pg, i) => `Page ${i + 1}${pg.title ? " — " + pg.title : ""}`}
                create={() => ({ title: "", text: "", image: "" })}
                addLabel="Add page"
                render={(pg, upp) => (
                  <Grid>
                    <Field label="Heading (optional, e.g. Chapter Two)">
                      <Text value={pg.title} onChange={(v) => upp({ title: v })} />
                    </Field>
                    <Field label={`Text (${pg.text.split(/\s+/).filter(Boolean).length} words)`} full>
                      <Area value={pg.text} onChange={(v) => upp({ text: v })} rows={7} />
                    </Field>
                    <Field label="Illustration (optional)">
                      <ImageInput value={pg.image} onChange={(v) => upp({ image: v })} />
                    </Field>
                  </Grid>
                )}
              />
            </div>
          </div>
        )}
      />
      <SaveBar dirty={s.dirty} saving={s.saving} onSave={s.save} onDiscard={s.discard} onReset={s.resetDefaults} />
    </>
  );
}
