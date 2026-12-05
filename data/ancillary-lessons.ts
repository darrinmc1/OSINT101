// Three short reference lessons that sit outside the long tracks.
// Each one is written to be at least a five-minute read (the site counts words:
// see lib/read-time.ts). Dry humour stays on. No invented statistics.

type LessonLevel = "Beginner" | "Intermediate" | "Advanced"

type LessonSection = {
  title: string
  duration: string
  content: string
  exercise?: string
}

type Lesson = {
  id: string
  title: string
  description: string
  level: LessonLevel
  estimatedTime: string
  sections: LessonSection[]
}

export const ancillaryLessons: Record<string, Lesson> = {
  pricing: {
    id: "pricing",
    title: "Foundations curriculum",
    description:
      "What the free beginner track actually covers, and the two things it will not do for you.",
    level: "Beginner",
    estimatedTime: "6 min",
    sections: [
      {
        title: "Foundations, not a pile of links",
        duration: "2 min",
        content: `
## Foundations, not a pile of links

A foundations track is the part you read before you start collecting other people's public lives. On this site that means a question, lawful sources, a way to search, a way to judge what you found, and a stop condition. It does not mean a badge, and it does not mean the site will go and fetch the records.

Most people skip it. They open forty tabs, find something that looks dramatic, and write it down as a finding. Three days later they cannot say where it came from, which is the moment the finding stops being a finding and becomes an anecdote.

### What the beginner lessons actually cover

*   **The question.** If you cannot say it in one sentence a stranger would understand, you are browsing.
*   **Public sources.** Pages, filings, and records a member of the public can view without a stolen login or a made-up identity.
*   **Search.** Operators and a written query, not "I typed the vibe into Google."
*   **Verification.** Who published it, when, and whether anyone independent agreed.
*   **Notes.** Timestamp, URL, and why you opened the page. Memory is not a source.
*   **The stop.** A time budget or a sentence that says "enough for this question."

The long version of that list is OSINT Fundamentals and OSINT Methodology. The email, domain, and company tracks come after you can write the question down.

### Why the order matters

The tracks are in the order they are because each one assumes the one before it. Email and username lessons assume you already keep notes. Domain lessons assume you can tell a published fact from a guess. The company track assumes you have a stop condition, because company records go on for ever and so will you.

If you jump straight to the tool lessons, you will get a tool that runs and a result you cannot defend. That is the most common way to feel productive and be wrong.
`,
        exercise:
          "Write one investigation question in a single sentence. Read it to someone who does not work in security. If they ask what you mean, rewrite it.",
      },
      {
        title: "A small worked example",
        duration: "2 min",
        content: `
## A small worked example

Take a plain, harmless case. A small business says on its website that it has been trading since 1998. You want to know whether that is reasonable before you sign a contract with it. That is a question with an edge: it has one claim, one subject, and an end.

### Step 1: write the question

"Is there independent public evidence that this business existed before 2005?" Not "tell me everything about this business." The second version has no stop, so you will keep going until lunch, then dinner.

### Step 2: pick the sources before you search

Write down three places you would open, and why. For example: the business register in the jurisdiction the company says it operates in, the web archive for its own site, and one outside mention such as a local news item or a directory listing. If one of your three sources needs a login that is not yours, or a lie about who you are, cross it out and pick another.

### Step 3: search with the query written down

Searching is not a mood. Write the exact phrase you used and the date. If you change the query, write the new one. A search you cannot repeat is a search you cannot check.

### Step 4: judge what you found

For each result, note who published it, when, and whether it depends on another page that says the same thing. Two pages that both copied the same press release are one source. A register entry and an archived page that agree with each other, from different publishers, are better.

### Step 5: stop

Your stop condition was already written down in step 1. If you have independent evidence from two places, write the answer and the confidence you have in it. If you do not, write "not established," and say what you tried. Both are real results. Only one of them feels good.
`,
        exercise:
          "Pick a business that is happy to be looked at, such as a large public company, and run the five steps on one claim from its About page. Stop when your note says what you found, where, and how sure you are.",
      },
      {
        title: "What this curriculum will not do",
        duration: "2 min",
        content: `
## What this curriculum will not do

It will not run the collection for you. The Case File Planner writes a cited plan. You still open the pages.

It will not turn a private person into a practice target. Use a company, a published story, or an account you own. A lesson that needs you to look up your neighbour is a lesson written by someone who has not met your neighbour.

### Notes you can defend

A good note has four parts: what you opened, when, where it came from, and what you concluded from it. Here is the whole template:

*   **Time and URL.** The page can change tomorrow. Your note should not.
*   **Why you opened it.** One line. It keeps you honest about drift.
*   **What it says.** A short quote or a paraphrase, kept separate from your opinion.
*   **How sure you are.** Low, medium, or high, with one reason.

This takes thirty seconds a page and saves you an afternoon later. It also tells whoever reads your work that you were not guessing, which is more than most reports manage.

### Common beginner mistakes

*   **Treating the first result as the answer.** The first result is the one the search engine liked, not the one that is true.
*   **Writing "checked socials."** You checked nothing. Name the platform and the date, or admit you skimmed.
*   **Mixing facts and guesses in the same sentence.** Keep them in separate columns, or at least separate words.
*   **No stop.** The investigation ends when the question is answered or the budget is spent, not when you are bored.

### A short test

If your notes say "checked socials," you checked nothing. If your notes say "searched this phrase on this date, opened these three pages, two agreed," you have the start of a method.

> **Rule of thumb:** foundations are a height restriction. If the conclusion needs a tool you have not learned and a legal theory you have not written down, you are still on the ground floor. Say so.
`,
        exercise:
          "Write one investigation question and a stop condition under it. List three public sources you would actually open. If one of them requires a lie or a login you do not have, cross it out.",
      },
    ],
  },

  community: {
    id: "community",
    title: "Public communities as sources",
    description:
      "Forums, groups, and comment threads are sources. They are also where a rumour gets a standing ovation.",
    level: "Intermediate",
    estimatedTime: "6 min",
    sections: [
      {
        title: "The room is a source, the regulars are not a jury",
        duration: "2 min",
        content: `
## The room is a source. The regulars are not a jury.

This site does not host a forum. Other people do, in public, and they talk. A group, a subreddit, a comment thread, or a professional post can answer a collection question. It can also repeat one person's guess until it looks like a fact.

Public communities are some of the most useful sources an open-source investigator has, because people volunteer details they would never put in a press release. They are also some of the least reliable, for exactly the same reason.

### What you may use

*   Posts and comments that are public without you logging into someone else's account.
*   The author's name as shown, the date, and the URL.
*   A second source, from somewhere else, before you treat the thread as established.

### What you do not do

*   Join under a pretext, or message members to "just confirm."
*   Scrape a member list that sits behind a login.
*   Quote a statistic from the thread unless the thread itself cites a source you can open.

If a community is public, you can read it. If you have to pretend to be someone to get in, it is not a public source any more, and the lesson ends there.

### Why length of membership is not corroboration

A pub is useful because people talk. They also talk rubbish, and the person who has been there longest often repeats it with the most confidence. A username with ten thousand posts is not ten thousand confirmations. It is one person who posts a lot.

The same goes for upvotes, likes, and "this." Agreement inside a room measures how the room feels, not whether the claim is true.
`,
        exercise:
          "Open one public thread about a published event. Note who made the main claim, the date, and whether anyone cited something outside the thread.",
      },
      {
        title: "How to read one thread",
        duration: "2 min",
        content: `
## How to read one thread

You are not reading for the mood. You are reading for claims, and each claim needs a source.

### The five-step read

1. **Write the question** the thread is supposed to answer. If you cannot, the thread is entertainment.
2. **Note who spoke, when, and whether they claim to have seen the thing.** "I was there" and "my cousin says" are different grades of evidence.
3. **Mark anything that is only "someone said."** Rumours travel without footnotes.
4. **Look for one independent source outside the thread.** A filing, a published report, a photo with a traceable origin.
5. **If you cannot find it, the thread stays a lead.** A lead tells you where to look next. It does not go in the report as a fact.

### Echo and the single source problem

Three people repeating the same sentence are one source wearing three usernames. The tell is wording: if the phrasing is identical, someone copied it, and you should find the original.

Another tell is timing. A claim that appears in several places within an hour often started in one, and the others picked it up. Find the earliest copy you can, note its date, and work from that.

### Screenshots and quotes

Threads get deleted, edited, and locked. Save the URL and the time you read it, and keep a copy of what you relied on in your own notes. Do not repost a private person's comments somewhere new. Keeping a note is research. Re-publishing it is a different act with different rules.

### Handling people in threads

Communities are full of private individuals who did not agree to be part of your case. Keep your notes to the claim, not the commenter. If a name turns out to be a real person with nothing to do with your question, stop collecting about them. You are not building a file; you are checking a statement.

> **Rule of thumb:** three people repeating the same sentence are one source wearing three usernames. Check before you brief it.
`,
        exercise:
          "Take the thread you opened. Write the claim, who said it, the earliest date you can find it, and one outside source that agrees or disagrees.",
      },
      {
        title: "Where this goes wrong",
        duration: "2 min",
        content: `
## Where this goes wrong

Most mistakes with public communities are not technical. They are about what you decide to believe and what you decide to do about it.

### Confirmation by volume

You search for a claim, you find ten threads that repeat it, and you feel sure. Count the origins, not the threads. If all ten trace back to one post, you have one data point and a lot of noise.

### The helpful stranger

Someone in the thread offers to "send you the full file" or "DM the real story." That is the point to stop. You do not know who they are, what they want, or how they got the material. If it is stolen or leaked data about a living person, you do not want it in your notes.

### Mistaking a place for a person

A group exists in a place. A member lives somewhere. Those are different facts, and linking them from a single post is how investigators end up naming the wrong household. Hold each link to the same standard as the original claim.

### Time decay

Communities move on. A thread from several years ago may describe a company that has changed hands, a product that no longer exists, or a person who has left the field. Always check the date before you rely on what a thread says, and say how old the evidence is when you write it up.

### When to walk away

If a thread asks you to harass someone, find a private address, or confront a person, close it. The investigation question you wrote at the start did not include that, and no source is worth abandoning your own limits.

### A stop you can write down

"I read the public thread, found two independent sources that agree on the key claim, and I am medium confident." That is a finished piece of work. "I read a lot of comments and it seems right" is a mood.

> **Rule of thumb:** a community can tell you where to look. It cannot tell you what is true. That part is your job, and it comes with paperwork.
`,
        exercise:
          "Pick one claim from a public thread and write the origin, the date, and the weakest link in the chain from the claim to a source you could open yourself.",
      },
    ],
  },

  resources: {
    id: "resources",
    title: "OSINT Resources",
    description:
      "What this site actually keeps on the shelf, and how to use an outside tool without adopting it.",
    level: "Beginner",
    estimatedTime: "6 min",
    sections: [
      {
        title: "The shelf, not a souvenir shop",
        duration: "2 min",
        content: `
## The shelf, not a souvenir shop

A resource list that names forty tools and teaches none of them is a catalogue. This page is shorter on purpose, and it tells you what is here before it tells you what is out there.

### On this site

*   **Lessons.** The long tracks are the method. The tool briefings (Sherlock, Holehe, and the rest) are for accounts you own.
*   **Guides.** The asset library is six on-page notes: checklist, search operators, Kali reference, people-profiling workflow, tool categories, and the legal line. They are pages, not multi-megabyte downloads.
*   **Worksheets.** The PDF templates are blank forms. Fill them in. They are not sample cases. The Investigation Plan is free with an account, and the other sheets sit in a download pack that is not on sale yet.

### What each one is for

The guides answer "what do I do next?" in a few lines. The lessons answer "why does this work, and when does it stop working?" The worksheets answer "where do I write this down?" If you reach for a worksheet to learn a method, you will fill in boxes and learn nothing. If you read a lesson and never write anything down, you will learn something and forget it by Thursday.

Use one of each for a first case: read the lesson, keep the guide open in a tab, and fill in the worksheet as you go.

### How to tell if a resource is any good

Ask four questions of any page, here or elsewhere:

*   Does it say who wrote it and when?
*   Does it say what the tool does not do?
*   Does it name a legal or ethical limit?
*   Could you repeat what it describes and get the same result?

A page that fails all four is a brochure. A page that passes all four is rare enough that you should bookmark it and check its date again next year.
`,
        exercise:
          "Open one guide in the asset library and one worksheet PDF. Write the question each one is for. If you cannot tell them apart, read them again.",
      },
      {
        title: "Outside, and stable enough to name",
        duration: "2 min",
        content: `
## Outside, and stable enough to name

Some outside services have been around long enough, and behave predictably enough, to be worth knowing by name. None of them is magic, and none of them replaces writing down your question.

### A normal search engine, with the query written down

A search engine is a tool with moods. The same words give different results on different days, from different places, for different people. That is why the query and the date go in your notes. Search operators (quotes, site:, filetype:, date ranges) narrow a search so it is repeatable instead of lucky.

### The Wayback Machine

When a page has changed or vanished, an archived copy can show what it said and roughly when. It is a record of what a crawler saw, not a guarantee of what was true. Archive coverage has gaps, and pages saved on one date do not tell you about the week before. Note the archive date, and the date you looked.

### Have I Been Pwned

For an address you control, it tells you whether that address appears in known public breach collections, and in which ones. It does not tell you your passwords, and it is not for checking other people's addresses without a good reason and a legal basis. Treat a result as "this address showed up in that collection," and nothing more.

### Company and business registers

Every jurisdiction keeps a register of companies in some form. ASIC covers Australia, Companies House covers the United Kingdom, and the SEC's EDGAR database covers filings by US public companies. They publish different things in different shapes, so name the jurisdiction in your question before you open one.

### Why these four

They are boring, free to use at their basic level, and have documented behaviour. A stable tool earns trust the slow way: it behaves the same on Monday as it did on Friday.
`,
        exercise:
          "Pick a public company. Find its entry in the relevant register, then find one archived copy of its website. Write down the two dates and what changed between them, if anything.",
      },
      {
        title: "Using a tool without adopting it",
        duration: "2 min",
        content: `
## Using a tool without adopting it

If a tool is not in a lesson here, learn it from its own documentation and decide whether your question needs it. Installing it to "have it" is how the laptop fills up and the notes stay empty.

### Before you install anything

*   **Write the question the tool would answer.** If you cannot, you do not need it yet.
*   **Check the date of the last update.** Tools that have gone quiet for years tend to break in ways that look like findings.
*   **Read what it sends and where.** Some tools contact the thing you are researching. That can alert a person you did not mean to alert.
*   **Read the licence and the terms.** A free tool can still have rules about what you do with its output.
*   **Try it on something you own first.** Your own domain or handle makes a better test than a stranger's.

### Keep the list short

A short toolbox you understand beats a long one you do not. When a new tool does the same job as one you already use, run both once on your own data, compare, and keep the one whose output you can explain. Retire the other. Hoarding tools feels like preparation; it is mostly collecting.

### Outputs are leads

A tool result is a lead until you open the page it points to and confirm it yourself. A list of "found" accounts is a list of places to look, not a list of facts about a person. Record the tool, its version, the command or settings, and the date, so someone else can repeat the run.

### A word on legal lines

The legal guidelines guide on this site sets out the limits in plain language. Short version: public means public without deception, and a tool that gets you past a login, a paywall, or a person's consent is no longer doing open-source work.

> **Rule of thumb:** a new tool earns a place when it answers a question your current notes cannot. "Everyone uses it" is not that question.
`,
        exercise:
          "Choose one outside tool you have heard of. Write the question it would answer for you, when it was last updated, and what it would send to the target. If you cannot answer all three, do not install it yet.",
      },
    ],
  },
}
