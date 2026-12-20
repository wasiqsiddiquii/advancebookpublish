import type { SampleBook } from "../types";

const p = (title: string, text: string) => ({ title, text, image: "" });

export const sampleBooks: SampleBook[] = [
  {
    id: "lantern-keeper",
    title: "The Lantern Keeper",
    subtitle: "A Fantasy Writing Sample",
    author: "Advance Book Publish",
    genre: "Fantasy",
    description: "An original fantasy opening written by our fiction team to show voice, world-building and pacing.",
    coverImage: "",
    coverColor: "#0f3d2e",
    backText: "In a city where every light holds a memory, one girl is sworn to keep them burning — until the night the lanterns start going dark.",
    published: true,
    pages: [
      p("Chapter One", "The lanterns of Vell never went out. That was the first thing every child in the city learned, and the first lie Mira ever caught her grandmother telling.\n\nShe found the dark lantern on the seventh step of the Bellstair, cold as river stone, its glass fogged from the inside."),
      p("", "Nobody else noticed. The night market roared below — spice-sellers shouting, bells chiming the hour, the smell of honeyed bread drifting up the stairs — and the lantern simply sat there, a hole in the light.\n\nMira knelt and pressed her palm to the glass. Something inside it flinched."),
      p("", "\"You shouldn't touch those,\" said a voice behind her.\n\nShe turned. A boy in a ferryman's coat stood two steps below, a coil of rope over one shoulder and a look on his face she couldn't read — fear, or recognition, or both.\n\n\"It's out,\" she said. \"They don't go out.\""),
      p("", "\"They do now.\" He climbed until they were level, and in the thin light she saw the ash on his sleeves. \"That's the third one tonight. The Keepers are pretending not to see.\"\n\nMira's grandmother was a Keeper. Mira had been one for exactly eleven days."),
      p("Chapter Two", "The Hall of Keepers smelled of beeswax and old paper. Rows of lanterns lined the walls, each one labelled in a hand so small it looked like stitching: a name, a date, a single line describing the memory it held.\n\nMira carried the dark lantern under her cloak like something stolen."),
      p("", "Her grandmother was waiting at the long table, as if she had known. Perhaps she had.\n\n\"Sit,\" she said, and for the first time Mira noticed how tired she looked — not the tiredness of a long day, but of a long secret.\n\n\"Grandmother, what happens when a lantern goes dark?\""),
      p("", "The old woman was quiet for so long that the candle between them burned down a finger's width.\n\n\"Then someone forgets,\" she said at last. \"And when enough people forget, Mira, the city forgets too.\"\n\nOutside, very faintly, another bell stopped ringing."),
      p("Want a book like this?", "This sample was written by our fiction writing team to demonstrate genre voice, world-building and chapter hooks.\n\nYour story can be next — talk to us about ghostwriting, editing, cover design and publishing."),
    ],
  },
  {
    id: "ink-and-influence",
    title: "Ink & Influence",
    subtitle: "A Non-Fiction Writing Sample",
    author: "Advance Book Publish",
    genre: "Business",
    description: "An original non-fiction sample showing how we turn expertise into a clear, authority-building book.",
    coverImage: "",
    coverColor: "#12305c",
    backText: "Why the most trusted experts write books — and a practical framework for turning what you know into a book people actually finish.",
    published: true,
    pages: [
      p("Introduction", "Every expert has a book inside them. Most of those books never get written — not for lack of knowledge, but for lack of a path from scattered ideas to a finished manuscript.\n\nThis book is that path."),
      p("", "Over the next chapters we will cover three things:\n\n1. Why a book is the strongest credibility asset you can own.\n2. How to shape what you know into a structure readers can follow.\n3. How to publish and launch so the right people actually read it."),
      p("Chapter 1 — The Authority Gap", "A business card says what you do. A website says what you sell. A book says how you think.\n\nWhen a prospective client reads your book, they spend hours inside your reasoning. No sales call can do that."),
      p("", "That is the authority gap: the distance between being good at what you do and being known for it. Books close that gap faster than almost anything else, because they scale your voice without scaling your time.\n\nAnd unlike a social post, a book doesn't disappear by tomorrow morning."),
      p("Chapter 2 — From Notes to Narrative", "Start with the questions your clients ask most. Write each one on a card. Group the cards. You now have chapters.\n\nUnder each chapter, list the stories, examples and frameworks you already use when you answer that question in person."),
      p("", "This is the method our ghostwriters use in discovery sessions. It turns a lifetime of expertise into an outline in an afternoon — and it guarantees the book answers questions real readers are already asking.\n\nThe writing comes next. The structure comes first."),
      p("Want a book like this?", "This sample was written by our team to demonstrate clear, authority-building non-fiction.\n\nBook a free consultation and we'll map your book's outline with you."),
    ],
  },
];
