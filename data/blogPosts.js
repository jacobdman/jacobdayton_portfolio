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
      'Book clubs don\'t implode because people hate reading—they implode because choosing the next book turns into a hostage negotiation. Here\'s the system we built (and why swiping beats group chat democracy).',
    content: `# How to Pick the Next Book Without Starting a Civil War

I've watched book clubs die in the most embarrassing way possible: not from boredom, but from **book selection**.

Someone suggests *Atomic Habits*. Someone else counters with Dostoevsky. A third person sends a PDF of a blog post. Two people mute the thread. By meeting three, you're a "wine group" that occasionally mentions chapters.

I'm Jacob, founder of **Conscious Book Club**—a men's self-development book club that started when a few friends wanted reading to actually change something. We built tooling for our own group, and book picking was the first problem we had to solve like adults.

Spoiler: the answer is not "let everyone argue in the group chat until someone gives up."

## The real problem: too many opinions, not enough commitment

Most clubs treat every suggestion like it's equally "on the table."

That's how you end up with forty books and zero decisions.

What you want is two different things at once:

1. A **wide funnel** where ideas can show up without drama.
2. A **narrow list** the club has actually agreed is worth reading.

In Conscious Book Club, that's the split between the **discovery pool** (we call it *Suggested*) and the **true backlog** (*Backlog*).

If that sounds like product jargon, good—that's because vague hand-waving is how you accidentally schedule *Finnegans Wake* for guys who just wanted to fix their sleep schedule.

## Rule #1: three active books at a time (not twelve)

Our club runs on a quarterly rotation of three themes—**Classy** (body: business, history, self-development), **Creative** (mind: fiction and art), and **Curious** (spirit: philosophy and religion).

Each month we discuss one theme. Each theme has **one active book** in play.

Do the math: **three active books at a time**, each with a long enough runway that people can actually finish (we aim for roughly three months per theme-cycle book—not because we're precious, but because "read 900 pages by Tuesday" is how you lose the room).

Why this works:

- **Variety without chaos.** Fiction lovers aren't trapped in twelve straight weeks of stoicism PDFs.
- **Parallel momentum.** While you're behind on the philosophy pick, you can still show up for the business book discussion.
- **Honest expectations.** Not everyone finishes every book. Three concurrent reads is enough to keep the club alive; twelve concurrent reads is how you get performative "I loved chapter 2" lies.

The app mirrors this with books marked **chosen for the club**—the ones you're actually reading together, with progress and meeting dates—not every cool title someone mentioned once at 11pm.

## Discovery vs. backlog: stop treating suggestions like promises

When a member adds a book in CBC, it lands in **Suggested**—the discovery layer.

Suggested is the wide pool: "here's an idea worth considering." **Nobody has committed to anything yet.** Think Pinterest board, not wedding vows.

The **Backlog** is the true backlog: books the club has collectively endorsed as *worth a spot in the queue.* If it's in the backlog, the sentence is: **"At some point, we agreed this belongs in our future."**

That distinction matters because it kills the social failure mode where Dave thinks the group is reading *The Count of Monte Cristo* because Dave really wants to read *The Count of Monte Cristo* and Dave is loud.

Suggested is where discovery lives. Backlog is where commitment lives.

## Promotion: how a suggestion earns its way into the backlog

Books move from Suggested → Backlog when they earn enough **likes** from members.

The promotion bar is dynamic: at minimum **3 likes**, or **half of your actively engaged members** (who've logged in recently)—whichever is higher. Small club? The floor keeps things from promoting on one enthusiastic thumbs-up. Bigger club? You need real consensus, not a coup.

Regular likes count toward that threshold. **Super-likes do not**—they're a separate, stronger signal (more on that in a second).

This is the part I wish every club had before they let the loudest person pick six months of reading: **collective endorsement is measurable**, not vibes.

## Super-likes: "I REALLY want this one" (use them like a grown-up)

Some books are fine.

Some books are *"I will personally host if we pick this."*

Super-like is that second category.

In the app, each member gets a small budget of super-likes (by default **three** active super-likes in the club at a time). A super-like **immediately promotes** a book from Suggested into the Backlog—no waiting for the like threshold.

Constraints keep it from becoming chaos:

- Super-likes only apply while a book is still in **Suggested** (you can't super-like your way around backlog politics).
- If the club later **chooses** that book for reading, your super-like quota gets **refunded**—because the point was momentum, not permanent tax.
- If you remove your super-like and the book no longer has enough support, it can drop back to Suggested.

Translation for humans: super-like is a flare gun, not a daily button.

## Swiping: Tinder for books, minus the awkward dates

All of this would still be annoying if it lived in a spreadsheet.

So we built **swipe review**:

- **Swipe right / like** — vote for the club (counts toward promotion).
- **Swipe up / super-like** — strongest signal; promotes now if you've got budget left.
- **Swipe left / pass** — removes the title from *your* queue only (you're not publicly announcing that you hate Dave's suggestion; you're just done seeing it).
- **Swipe down / bookmark** — save for later without spamming the whole group.

Queues like **Discover**, **Hot Picks**, and **Champion Picks** are just different lenses on the same idea: make voting **fast, low-friction, and mobile-shaped** instead of a 47-message debate.

We even stack a session so when Discover runs dry, you can keep going through **Bookmarked** titles and **Backlog Review** without losing momentum—because the killer feature is *actually finishing the voting*, not starting another thread about voting.

Once a month, backlog books can enter **Backlog Review**—a check-in where members re-swipe on whether they're still interested. Books that lose the room gracefully fall back to Suggested instead of rotting on a list forever.

## What this looks like in a real men's book club

Picture meeting night:

- One discussion for the **Classy** pick (something practical you can argue about over poker).
- Another month, **Creative** night might end with a movie or album tangent—because not every book has to feel like homework.
- **Curious** night is where the deep talks happen—the ones that go past midnight if you let them.

Meanwhile, book selection isn't a meeting-long agenda item. People swipe when they have two minutes. The backlog grows with intent. When it's time to schedule the next read, you're choosing from books the club already endorsed—not improvising democracy from scratch.

That's the difference between a book club and a reading-themed group chat.

## Try it with your group

If your club picks books like it's negotiating a hostage release, steal our workflow:

1. Keep **three active reads** (or three themes) so momentum doesn't collapse.
2. Separate **discovery** from the **true backlog**.
3. Let members signal intensity with **super-likes**, not volume yelling.
4. Make voting **swipe-fast** so participation isn't a part-time job.

**[Conscious Book Club](https://consciousbook.club/)** is live for groups that want accountability, goals, and book flow that doesn't require a parliamentary procedure.

Want the origin story first? Read [Starting CBC: A Book Club About More Than Books](/blog/2024-01-20T10-00-00).

Or open the app and start swiping: **[app.consciousbook.club](https://app.consciousbook.club/)**.`,
    publishedAt: '2026-12-10T10:00:00Z',
    projectId: 1, // CBC
    tags: ['Books', 'Community', 'Conscious Book Club', 'Product'],
    image: 'projects/cbc/app_store_images/4. swipe book vote.png',
    images: [
      'projects/cbc/app_store_images/5. upcoming discussions view.png',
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


