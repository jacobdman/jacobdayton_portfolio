// Blog posts data - easily editable without a database
// Link posts to projects using projectId (optional)
//
// IMAGE PATHS:
// - Use Firebase Storage paths (e.g., "blog/2024-01-15T10-00-00-hero.jpg")
// - Or use full URLs if hosted elsewhere
// - The getStorageUrl() helper will convert Storage paths to public URLs
// - Upload images to Firebase Storage in the "blog" folder
//
// SLUG FORMAT:
// - Slugs are generated from publishedAt timestamp: YYYY-MM-DDTHH-mm-ss
// - Example: publishedAt: '2024-01-15T10:00:00Z' -> slug: '2024-01-15T10-00-00'

/**
 * Convert ISO timestamp to URL-safe slug format
 * @param {string} isoTimestamp - ISO timestamp string (e.g., '2024-01-15T10:00:00Z')
 * @returns {string} URL-safe slug (e.g., '2024-01-15T10-00-00')
 */
const timestampToSlug = (isoTimestamp) => {
  // Remove 'Z' and milliseconds if present, replace colons with hyphens
  return isoTimestamp.replace('Z', '').replace(/:\d{2}\.\d{3}/, '').replace(/:/g, '-');
};

export const blogPosts = [
  {
    id: 1,
    title: 'Starting CBC: A Book Club About More Than Books',
    slug: timestampToSlug('2024-01-20T10:00:00Z'), // '2024-01-20T10-00-00'
    excerpt: 'Two years ago some friends and I wanted to start a book club, but we wanted it to be about more than just the books.',
    content: `# Starting CBC: A Book Club About More Than Books

Two years ago some friends and I wanted to start a book club, but we wanted it to be about more than just the books.

We decided on a rotation of 3 themes, one for personal development/business, fiction/creative works, and philosophy/religion. This rotation has kept members with different interests engaged month after month, and the focus on discussion brings those members voices into conversations they might have otherwise missed.

Keeping on the theme of this being a personal development club, we've been tracking quarterly goals and habits and (as I'm sure you'd expect from any accountability group) seeing some huge progress towards huge goals.

Today I'm proud to announce that we have developed a simple, and very niche, web app for book clubs. With goal tracking, club-wide reading progress, a chat feed with the ability to mark messages as spoilers, meetings with a custom calendar feed, and extensive reporting for competitive and collaborative growth!

We hope this can bring more discussion and value into existing group conversations. Check it out! [consciousbook.club](https://consciousbook.club/) (or jump straight into the app at [app.consciousbook.club](https://app.consciousbook.club/)).`,
    publishedAt: '2025-11-14T10:00:00Z',
    projectId: 1, // CBC
    tags: ['Community', 'Personal Development', 'Books'],
    image: null,
    images: [],
  },
  {
    id: 2,
    title: 'Mentis: My Journey Away from Adderall',
    slug: timestampToSlug('2024-01-18T14:00:00Z'), // '2024-01-18T14-00-00'
    excerpt: 'I used to take 25mg of adderall everyday… more to come.',
    content: `# Mentis: My Journey Away from Adderall

I used to take 25mg of adderall everyday… more to come.`,
    publishedAt: '2024-01-18T14:00:00Z',
    projectId: 2, // Mentis
    tags: ['Health', 'Wellness', 'Personal Story'],
    image: null,
    images: [],
  },
  {
    id: 3,
    title: 'Showboat: Connecting Bands and Venues',
    slug: timestampToSlug('2024-01-15T16:00:00Z'), // '2024-01-15T16-00-00'
    excerpt: 'I\'ve played in many bands! More to come…',
    content: `# Showboat: Connecting Bands and Venues

I've played in many bands! More to come…`,
    publishedAt: '2024-01-15T16:00:00Z',
    projectId: 3, // Showboat
    tags: ['Music', 'Platform', 'Startup'],
    image: null,
    images: [],
  },
  {
    id: 4,
    title: 'HTMElephant: A Different Kind of Bootcamp',
    slug: timestampToSlug('2024-01-12T11:00:00Z'), // '2024-01-12T11-00-00'
    excerpt: 'I personally did a web dev bootcamp but it\'s gone to crap - more to come.',
    content: `# HTMElephant: A Different Kind of Bootcamp

I personally did a web dev bootcamp but it's gone to crap - more to come.`,
    publishedAt: '2024-01-12T11:00:00Z',
    projectId: 4, // HTMElephant
    tags: ['Education', 'Bootcamp', 'Web Development'],
    image: null,
    images: [],
  },
  {
    id: 5,
    title: 'Emerge/Veille API Story',
    slug: timestampToSlug('2024-01-10T09:00:00Z'), // '2024-01-10T09-00-00'
    excerpt: 'The story of building the API for Emerge/Veille and the lessons learned.',
    content: `# Emerge/Veille API Story

Emerge/Veille api story`,
    publishedAt: '2024-01-10T09:00:00Z',
    projectId: 5, // Contract Work
    tags: ['API Development', 'Contracting', 'Case Study'],
    image: null,
    images: [],
  },
  {
    id: 6,
    title: 'A History of Bands I\'ve Played With',
    slug: timestampToSlug('2024-01-08T15:00:00Z'), // '2024-01-08T15-00-00'
    excerpt: 'A history of bands I\'ve played with.',
    content: `# A History of Bands I've Played With

A history of bands I've played with.`,
    publishedAt: '2024-01-08T15:00:00Z',
    projectId: 6, // Music
    tags: ['Music', 'Personal', 'History'],
    image: null,
    images: [],
  },
  {
    id: 7,
    title: 'Billiards Dungeon Crawler: The Idea',
    slug: timestampToSlug('2024-01-05T13:00:00Z'), // '2024-01-05T13-00-00'
    excerpt: 'I was thinking of a good idea for a game and I thought it would be cool to have a dungeon crawler game where battles are played with billiards physics!',
    content: `# Billiards Dungeon Crawler: The Idea

I was thinking of a good idea for a game and I thought it would be cool to have a dungeon crawler game where battles are played with billiards physics!`,
    publishedAt: '2024-01-05T13:00:00Z',
    projectId: 7, // Billiards Dungeon Crawler
    tags: ['Game Development', 'Roguelike', 'Billiards'],
    image: null,
    images: [],
  },
  {
    id: 8,
    title: 'CBC Milestones: Site Live + TestFlight Open',
    slug: timestampToSlug('2026-03-26T10:00:00Z'), // '2026-03-26T10-00-00'
    excerpt: 'We just hit a couple big milestones for CBC: the marketing site is live, and the iOS TestFlight beta is officially open.',
    content: `# CBC Milestones: Site Live + TestFlight Open

We just hit a couple big milestones for CBC.

- The marketing site is now live: [consciousbook.club](https://consciousbook.club/)
- The iOS TestFlight beta is officially open.

CBC started as something simple for our group - a way to stay consistent with reading and actually follow through on the ideas.

But we kept running into the same problem:

> Most book clubs are great for discussion...
> but nothing really changes.

So we built something different.

A way to create your own group where you can:

- track goals
- stay accountable
- turn what you read into action

The habit leaderboard has honestly been one of my favorite parts so far - it's made consistency weirdly competitive (in a good way).

If you've ever wanted to build a group that actually helps you grow, we're opening things up now.

You can check out the site and sign up for the beta here:
[https://consciousbook.club/](https://consciousbook.club/)`,
    publishedAt: '2026-03-26T10:00:00Z',
    projectId: 1, // CBC
    tags: ['Community', 'Product Update', 'Accountability'],
    image: null,
    images: [],
  },
  {
    id: 9,
    title: 'How to Pick the Next Book Without Starting a Civil War',
    slug: timestampToSlug('2026-12-10T10:00:00Z'), // '2026-12-10T10-00-00'
    excerpt:
      'Book clubs don\'t implode because people hate reading—they implode because choosing the next book turns into a hostage negotiation. A few rules that work with a spreadsheet and a group chat.',
    content: `# How to Pick the Next Book Without Starting a Civil War

I've watched book clubs die in the most embarrassing way possible: not from boredom, but from **book selection**.

Someone suggests *Atomic Habits*. Someone else counters with Dostoevsky. A third person sends a PDF of a blog post. Two people mute the thread. By meeting three, you're a "wine group" that occasionally mentions chapters.

I'm Jacob. I run a men's self-development book club (and ended up building software for it because I have poor impulse control). Book picking was the first thing we had to get right—and none of this requires an app. A shared spreadsheet and the chat you already use are plenty.

Spoiler: the answer is not "debate until someone gives up."

## The real problem: too many opinions, not enough commitment

Most clubs treat every suggestion like it's equally "on the table."

That's how you end up with forty books and zero decisions.

What you want is two different things at once:

1. A **wide suggestions pool** where ideas can show up without drama.
2. A **committed backlog** the club has actually agreed is worth reading someday.

Call them whatever you want—*Ideas* vs *Queue*, *Parking lot* vs *Shortlist*—the job is the same. One tab is "we could consider this." The other is "we said yes to this as a club."

If you skip that split, you get the social failure mode where Dave thinks everyone is reading *The Count of Monte Cristo* because Dave really wants to read *The Count of Monte Cristo* and Dave is loud.

## Rule #1: cap how many books are "active" (three is a good default)

**Limit concurrent reads.** Not "books we mentioned once." Books you are **actually reading together right now**, with a meeting on the calendar.

Three at a time is a sweet spot for a lot of clubs. Not twelve. Twelve is how you collect guilt and fake "finished!" checkmarks.

You can do three parallel picks outright, or **one active book per lane** if you rotate themes. In my club we use **Classy / Creative / Curious**—business and self-development, fiction and art, philosophy and religion—so we always have three active reads without pretending everyone will crush every title.

Why it works:

- **Variety without chaos.** Fiction people aren't sentenced to a year of stoicism PDFs.
- **Parallel momentum.** You're behind on one pick; you can still show up for another discussion.
- **Honest expectations.** Not everyone finishes every book. A small active set keeps the club human.

In a spreadsheet: one column or tab for **Active** (max three rows, hard rule). Everything else waits in the backlog until something graduates or gets dropped.

## Discovery vs. backlog: stop treating suggestions like promises

**Suggestions** are cheap. Anyone can add a title, a link, a half-remembered podcast recommendation. Great. That's discovery.

The **backlog** is expensive. It means the group has done something like: *"Yeah, we'd actually read this."*

Operational rule that saves friendships:

- New title → **Suggestions** sheet (wide pool, no shame).
- Title earns consensus → copy to **Backlog** (committed queue).
- Title gets a meeting date → move to **Active** (and enforce your cap).

Nobody is "assigned" a book because they typed it in chat at midnight. Promotion is a deliberate step.

## Promotion needs real consensus (pick a bar and stick to it)

How does a suggestion graduate to the backlog? **Write down a rule before anyone gets petty.**

Good patterns:

- **Minimum votes:** e.g. at least **3 members** must thumbs-up the title.
- **Majority of active members:** e.g. **half of people who've participated recently** (picked a simple definition: attended a meeting, voted, or posted in the book thread in the last month).

Whichever is **higher** is even better—small clubs avoid one superfan carrying a title, bigger clubs avoid silent majorities getting steamrolled.

In the group chat: one message per candidate book, emoji reactions only, spreadsheet tracks counts. Boring? Yes. Boring is the point. Boring doesn't ruin holidays.

**Strong votes** (I call them super-likes when I'm feeling meme-y) should be **separate** from normal yes votes—different column in the sheet, different emoji. Don't let ten casual "sure"s count the same as one person who will host, buy copies, and bake brownies.

## Give everyone a small budget of "strong votes"

Some books are fine.

Some books are *"I will personally host if we pick this."*

You want a way to signal intensity **without** letting the loudest person filibuster every pick.

Give each member **a limited number of strong votes at a time**—often three is enough. Rules that keep it from becoming Lord of the Flies:

- A strong vote means **"I really want this in the backlog"** (define whether it skips the normal vote bar or just counts extra—either can work if you're consistent).
- When you're out of strong votes, you're out. Go lobby like a normal human.
- Strong votes are scarce on purpose. Scarcity is the feature.

Track them in the spreadsheet. Reset when a book moves to Active or gets cut. Drama drops sharply when "I care a lot" is a measurable thing, not volume.

## Make voting async and fast (not a meeting-long trial)

The worst book club agenda item is **45 minutes of unstructured "what should we read?"** while the host dies inside.

Instead:

- Voting happens **between meetings** in the chat or a form.
- Each person gets a **short list** to react to (not the entire suggestions dump).
- **Timebox it:** "Votes close Sunday." Then publish results and move on.

You're aiming for **two-minute participation**, not a dissertation. If someone wants to pitch a book, great—one paragraph max, then it goes in the pool with everything else.

Meetings are for **discussion and scheduling**, not reinventing democracy from scratch every month.

## Periodically audit the backlog (stale picks are zombies)

Backlogs rot. Interests change. Someone added a 900-page biography during a motivated January and it's been glaring at you ever since.

**Once a quarter** (or whatever rhythm fits), run a **backlog check-in:**

- Post the backlog list.
- Everyone marks still-interested / no-longer-interested (anonymous is fine).
- Titles that lost the room go back to suggestions—or off the sheet entirely.

No guilt. No "we promised in 2019." You're not a museum of good intentions.

## If you want a tool that packages this

All of the above works with zero software. I've seen clubs run it on Google Sheets and venomous politeness alone.

If you'd rather not maintain the ritual yourself, **[Conscious Book Club](https://consciousbook.club/)** is what we built for our group: separate discovery from a real backlog, consensus-style promotion, limited strong votes, quick async voting (including swipe-to-vote on your phone), and periodic backlog check-ins—plus goals and accountability if that's your thing.

Origin story: [Starting CBC: A Book Club About More Than Books](/blog/2024-01-20T10-00-00).

Try it with your club: **[app.consciousbook.club](https://app.consciousbook.club/)**.`,
    publishedAt: '2026-12-10T10:00:00Z',
    projectId: 1, // CBC
    tags: ['Books', 'Community', 'Book Clubs'],
    image: null,
    images: [
      'projects/cbc/app_store_images/4. swipe book vote.png',
    ],
  },
  {
    id: 10,
    title: 'Start the Year Together: A 31-Day January Reset for Your Group',
    slug: timestampToSlug('2026-12-18T10:00:00Z'), // '2026-12-18T10-00-00'
    excerpt:
      'New Year\'s resolutions are lonely and brittle. A short, shared January reset—same habits, daily check-ins, visible streaks—lets a book club or accountability group build momentum without the guilt spiral.',
    content: `# Start the Year Together: A 31-Day January Reset for Your Group

Every January, someone in your group will buy a planner, announce a "new era," and quietly disappear by February 7.

Solo resolutions are fragile. They ask one person to generate all the discipline, all the accountability, and all the shame when life happens. Groups are different. When a few friends agree on something small for **31 days**, January stops being a personal guilt trip and starts being a season you share.

I'm Jacob. I run a men's book club that cares about doing things, not just talking about them. This is the January reset we've used in spirit for years—now written so **any** club, men's group, or accountability chat can run it with a spreadsheet and a group thread.

No apps required. (I'll mention one at the end if you want the easy mode.)

## What a January reset actually is

A **January reset** is not "transform your entire life." It's a bounded experiment:

- **Pick a few simple daily habits** as a group (think 2–4, not fourteen).
- **Start together on January 1.**
- **Check in daily** through the month.
- **Keep streaks visible** so effort is social, not invisible.
- **Celebrate together** when January ends—win or learning.
- **Agree upfront** that a missed day is data, not disqualification.

You're building **shared rhythm**, not perfection. Thirty-one days is long enough to matter and short enough that people will say yes.

## Choose habits the whole group can actually do

The habits should be **simple, binary, and daily**. Can you honestly say "yes, I did it today"? Good.

Examples that work well in book clubs and accountability groups:

- **Read daily** (a few pages counts—seriously).
- **Workout** (walk, lift, sport; define "counts" once so nobody lawyering each other).
- **Journal** (a few lines about the day).
- **No phone for the first hour** you're awake (brutal, clarifying, optional).

Avoid habits that need perfect conditions ("meditate 45 minutes at sunrise"). You're not training monks. You're building a runway.

**Group rule of thumb:** everyone picks from the **same menu** (or a small shared list), but each person chooses **which ones** they'll commit to. Some people take two habits; some take four. Consistency beats heroics.

In a spreadsheet: one row per member, columns for each shared habit, one tab for the habit definitions so nobody argues mid-month.

## Start on January 1 (and set expectations the week before)

Send a short "we're doing this" message before New Year's:

- What habits are on the menu.
- How check-ins work (see below).
- That **missing a day does not remove you from the challenge.**

January 1 is **Day 1** for everyone, even if someone checks in at 11pm. Time zones exist; be kind.

Optional but useful: a **kickoff note** in the chat—each person posts which habits they chose. Public commitment helps. It also prevents the awkward "I thought we were all doing journaling?" conversation on January 9.

## Daily check-ins: keep them light

The fastest way to kill a January reset is a check-in that feels like homework.

Pick **one channel** (group chat, Slack, Discord, whatever you already use) and one format:

- A single **daily thread** ("January Reset — Day 12"), or
- Each person replies with **emoji + habit initials** when they're done, or
- A **checkbox row** in the spreadsheet everyone updates once a day.

Aim for **ten seconds**, not a journal entry. If someone wants to share more, great—that's culture, not requirement.

**Host or rotate a "nudge"** once a day. Not a lecture. A ping: "Day 8. Who's still in?" That single message saves more streaks than any motivational speech.

## Make streaks visible (this is the cheat code)

Streaks work because humans are vain in the best possible way. We hate breaking a chain we can see.

In a spreadsheet:

- Auto-count consecutive days per habit per person, or
- Post a **weekly leaderboard screenshot** on Sundays—gentle, not punitive.

In chat:

- Celebrate **first 7-day streaks** with too many emoji.
- When someone breaks a streak, the culture says **"welcome back tomorrow"**—not "well, you failed."

The point of visibility is **momentum**, not ranking who's best. If your group is competitive, channel it into encouragement. If someone wants to keep streaks private, give them a personal column only they edit. Inclusion beats spectacle.

## How to handle missed days without everyone quitting

Here is the real January trap: one missed day becomes an excuse to ghost the whole month.

Agree on this sentence as law:

> **A missed day resets the streak, not the person.**

Write it in the doc header. Repeat it when someone goes quiet.

Practical norms:

- **No backfilling** yesterday unless your group explicitly wants that flex.
- **No shame posts.** If someone checks in late, reply "good work" and move on.
- **Re-entry is always allowed.** Day 17 is not too late to check in again.

Optional bonus: a **"grace token"**—one optional pass per month per person for travel or sickness. Keep it scarce (one token) so it stays honest.

You're teaching the skill you'll need all year: **return without drama.**

## Close January like a real milestone

On **January 31** (or your first February meetup), do a short **closing round**:

- What habit stuck?
- What surprised you?
- What will you keep in February—if anything?

This is not a performance review. Nobody owes the group a TED talk. Thirty seconds each is plenty.

Then celebrate in a way that fits your people: breakfast, a walk, a chapter together, a dumb trophy emoji in the chat. Mark the end. Bounded challenges need an finish line.

## If you want the tooling built in

Everything above works with Google Sheets and a group chat. I've seen it work. I've also seen the spreadsheet die because one person forgot they were the only one updating the streak formulas.

**[Conscious Book Club](https://consciousbook.club/)** runs a **January Reset Challenge** for groups that want this without maintaining the ritual by hand: pick shared habits (read daily, workout, journal, no-phone-first-hour, and similar), **start together on January 1**, check habits off day by day, see **streaks**, and follow a **31-day progress view** with your club. You can **join and choose your habits now** ahead of January so Day 1 isn't setup day.

Open the app: **[app.consciousbook.club](https://app.consciousbook.club/)**.

However you run it—spreadsheet or software—I hope your January feels less like a solo contract and more like a room full of people willing to show up again tomorrow.`,
    publishedAt: '2026-12-18T10:00:00Z',
    projectId: 1, // CBC
    tags: ['Habits', 'Community', 'New Year', 'Accountability'],
    image: null,
    images: [
      'projects/cbc/app_store_images/7. streak calendar.png',
    ],
  },
];

// Helper function to get blog post by slug (handles timestamp-based slugs)
export const getBlogPostBySlug = (slug) => {
  return blogPosts.find((post) => post.slug === slug);
};

// Helper function to get all blog post slugs
export const getAllBlogPostSlugs = () => {
  return blogPosts.map((post) => post.slug);
};

// Helper function to get blog posts by project ID
export const getBlogPostsByProjectId = (projectId) => {
  return blogPosts
    .filter((post) => post.projectId === projectId)
    .sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt));
};

// Helper function to get all blog posts (sorted by date, newest first)
export const getAllBlogPosts = () => {
  return blogPosts.sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt));
};

// Helper function to get blog images for a project (sorted chronologically, newest first)
// Returns array of objects with: { image, post, type: 'hero' | 'gallery' }
export const getBlogImagesForProject = (projectId) => {
  const posts = getBlogPostsByProjectId(projectId);
  const images = [];
  
  posts.forEach((post) => {
    // Add hero image if available
    if (post.image) {
      images.push({
        image: post.image,
        post,
        type: 'hero',
      });
    }
    // Add gallery images if available
    if (post.images && post.images.length > 0) {
      post.images.forEach((image) => {
        images.push({
          image,
          post,
          type: 'gallery',
        });
      });
    }
  });
  
  // Sort by publishedAt (newest first)
  return images.sort((a, b) => new Date(b.post.publishedAt) - new Date(a.post.publishedAt));
};


