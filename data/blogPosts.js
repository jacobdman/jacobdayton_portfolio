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
//
// AI DISCLOSURE:
// - Set aiGenerated: true to show "This post was written with AI." on the post page and blog index.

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
      'How to choose the next book without a group-chat meltdown. Spreadsheet tabs, vote rules, and a few habits that work for any club.',
    aiGenerated: true,
    content: `# How to Pick the Next Book Without Starting a Civil War

A lot of book clubs fall apart while picking the next title.

Someone suggests *Atomic Habits*. Someone else wants Dostoevsky. Another person drops a PDF. The thread stalls. Six months later you mostly hang out and sometimes mention chapters.

I'm Jacob. I run a men's self-development book club. We fixed book picking with a boring spreadsheet and our group chat. No special software required.

## Two lists: suggestions and backlog

Keep a wide list where anyone can add ideas. Keep a second list of books the group has agreed to read later.

Call them Suggestions and Backlog, or Parking Lot and Queue. Same job. Suggestions are low stakes. Backlog means the club said yes at some point.

If you only have one list, the loudest member often assumes their pick is everyone's pick.

## Cap active books

"Active" means a meeting is on the calendar and people are supposed to be reading it now.

We try to keep three active books at once. Past that, people stop finishing things.

We use three themes (Classy, Creative, Curious) and one current book per theme. Your club can just pick three titles without themes.

In a spreadsheet, use an Active tab with a hard maximum of three rows. Everything else waits in the backlog until it moves up or gets cut.

## Moving a title into the backlog

Pick the rule before arguments start. Examples: at least three member votes, or yes votes from half the people who came to recent meetings or voted in the last month. If you use both, take the higher bar.

Post one chat message per book and count emoji reactions. Put totals in the sheet.

Keep "strong votes" separate from normal yes votes. Give each person a small budget (we use three at a time). A strong vote means you really want the book on the backlog. Track them in their own column. When you spend them, you spend them.

## Vote between meetings

Don't burn half a meeting on "what should we read?" Send options before the meetup. Close voting on a deadline. Use the meeting to discuss the current book and schedule the next one from the backlog.

## Trim the backlog sometimes

Every few months, repost the backlog. People mark what they still want. Move the rest back to suggestions or delete them.

## Conscious Book Club

Google Sheets works. If you want the workflow packaged, we built **[Conscious Book Club](https://consciousbook.club/)** for our group: discovery vs backlog, group voting, strong votes, swipe voting on your phone, backlog check-ins. Background: [Starting CBC: A Book Club About More Than Books](/blog/2024-01-20T10-00-00). App: **[app.consciousbook.club](https://app.consciousbook.club/)**.`,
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
      'Run a shared January habit challenge with your club: a short daily checklist, visible streaks, and a clear rule for missed days. Spreadsheet + group chat is enough.',
    aiGenerated: true,
    content: `# Start the Year Together: A 31-Day January Reset for Your Group

Solo New Year's goals often fizzle by mid-January. A small group doing the same daily habits for 31 days can keep more people showing up.

I'm Jacob. I help run a men's book club. Below is how to run a January reset with a spreadsheet and a group chat. I'll mention our app at the end.

## What you're doing for the month

Agree on a small set of daily habits (two to four is plenty). Start on January 1. Everyone checks in once a day through the 31st. Put streaks somewhere the group can see them. Do a short wrap-up when January ends.

Before Day 1, write down that missing a day breaks the streak but does not remove anyone from the challenge.

## Choosing habits

Pick habits you can mark done or not done each day.

Common picks in our circles: read a little every day, workout, journal, no phone for the first hour after waking. Define what counts as a workout once so nobody debates it in week two.

Everyone chooses from the same menu. Each person can commit to a different subset.

In a spreadsheet, use one row per member and columns per habit. Put habit definitions on their own tab.

## Week before January 1

Post the habit list. Explain how check-ins work. Say that a missed day is fine.

Ask each person to post which habits they picked so there are no surprises on January 9.

## Daily check-ins

Use one chat channel. Keep it fast: a daily thread, checkboxes in the sheet, or a one-line reply. Ten seconds is the target.

Someone should send a daily reminder. One line is enough.

## Streaks

Track consecutive days in the spreadsheet, or share a weekly screenshot in chat. When a streak breaks, reply "see you tomorrow" instead of piling on.

If someone wants private tracking, give them a column only they edit.

## Missed days

One miss is normal. Streak resets; the person stays in. Skip backdating unless the group explicitly allows it. Late check-ins still count.

Some groups allow one grace day per person for travel or sickness.

## End of January

On January 31 or at your February meeting, ask what people might keep doing. Keep answers short. Do something small to mark the end if your group likes that.

## Conscious Book Club

A spreadsheet and chat are enough. **[Conscious Book Club](https://consciousbook.club/)** also runs a January Reset Challenge: shared habits, streaks, a 31-day progress view with your club, starting January 1. You can join and pick habits ahead of time so Day 1 is not setup day. App: **[app.consciousbook.club](https://app.consciousbook.club/)**.`,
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


