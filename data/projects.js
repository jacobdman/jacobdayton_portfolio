// Project data - easily editable without a database
// Add your projects here with images, descriptions, and links
//
// IMAGE PATHS:
// - Use Firebase Storage paths (e.g., "projects/project-one-hero.jpg")
// - Or use full URLs if hosted elsewhere
// - The getStorageUrl() helper will convert Storage paths to public URLs
// - Upload images to Firebase Storage in the "projects" folder

export const projects = [
  {
    id: 1,
    title: 'CBC',
    slug: 'cbc',
    description: 'CBC is a simple app for small groups who want to grow together.',
    fullDescription: `CBC is a simple app for small groups who want to grow together.

It combines books, goals, and accountability into one shared experience - so ideas don't just stay ideas.

Create your own group and use CBC to:

track personal goals and habits
stay consistent with your reading
share progress and insights
keep each other accountable

Whether you're reading philosophy, working on discipline, or building something creative, CBC helps turn discussion into action.

This isn't just a book club. It's a way to grow with people who care about getting better.`,
    image: 'https://firebasestorage.googleapis.com/v0/b/jacobdayton-e716a.firebasestorage.app/o/projects%2Fcbc.png?alt=media&token=c8c20a6a-b1de-4b0a-87f6-e9c84a46e441',
    images: [
      'https://firebasestorage.googleapis.com/v0/b/jacobdayton-e716a.firebasestorage.app/o/projects%2Fcbc%2FNavBar.png?alt=media&token=2207bb7b-860d-49ce-b6c7-0264a0ba10e5',
      'https://firebasestorage.googleapis.com/v0/b/jacobdayton-e716a.firebasestorage.app/o/projects%2Fcbc%2Fclub_books_in_flight.PNG?alt=media&token=56a4ea51-0d24-419f-ad52-4aee0453eed0',
      'https://firebasestorage.googleapis.com/v0/b/jacobdayton-e716a.firebasestorage.app/o/projects%2Fcbc%2Fclub_goals.PNG?alt=media&token=748bff9b-6b81-4478-9238-78363f46b365',
      'https://firebasestorage.googleapis.com/v0/b/jacobdayton-e716a.firebasestorage.app/o/projects%2Fcbc%2Fdashboard.png?alt=media&token=df1af08c-84cb-4cd6-9372-143a1f008f1c',
      'https://firebasestorage.googleapis.com/v0/b/jacobdayton-e716a.firebasestorage.app/o/projects%2Fcbc%2Fdashboard_upcoming_books.PNG?alt=media&token=9b5e555c-188f-4b9e-b298-4f4eb28e6755',
      'https://firebasestorage.googleapis.com/v0/b/jacobdayton-e716a.firebasestorage.app/o/projects%2Fcbc%2Fdesktop_personal_goals_reporting.png?alt=media&token=18a5d778-7e88-4b69-bca8-7a16d2860aa7',
      'https://firebasestorage.googleapis.com/v0/b/jacobdayton-e716a.firebasestorage.app/o/projects%2Fcbc%2Ffeed.png?alt=media&token=d1abea03-9ae1-4a66-b21a-5c9a75230660',
      'https://firebasestorage.googleapis.com/v0/b/jacobdayton-e716a.firebasestorage.app/o/projects%2Fcbc%2Fpersonal_goals.PNG?alt=media&token=024b114f-f0bd-41a3-9409-eb095a1dd2e3',
      'https://firebasestorage.googleapis.com/v0/b/jacobdayton-e716a.firebasestorage.app/o/projects%2Fcbc%2Fpersonal_goals_reporting.PNG?alt=media&token=f0000b07-c871-47c1-aed1-bb174442262e',
    ],
    tags: ['Web App', 'iOS App', 'Goal Tracking'],
    github: '#',
    liveUrl: 'https://consciousbook.club',
    latestUpdate: '2026-03-26T10:00:00Z',
  },
  {
    id: 2,
    title: 'Mentis',
    slug: 'mentis',
    description: 'Mentis creates natural nootropic capsules using organic mushroom extracts to help people with ailments from ADHD, Anxiety, Stress, and lethargy.',
    fullDescription: `Mentis is a health and wellness platform focused on natural alternatives to traditional medications. The product line features carefully formulated nootropic capsules made from organic mushroom extracts.

Designed to help people manage ADHD, anxiety, stress, and lethargy, Mentis offers a natural approach to cognitive enhancement and mental wellness. The platform combines e-commerce functionality with educational content about the benefits of natural nootropics and mushroom-based supplements.`,
    image: 'https://firebasestorage.googleapis.com/v0/b/jacobdayton-e716a.firebasestorage.app/o/projects%2Fmentis_hero.jpeg?alt=media&token=cc6d9504-e13b-4424-822e-99cc2536b560',
    images: [],
    tags: ['E-commerce', 'Health', 'Wellness'],
    github: '#',
    liveUrl: 'https://takementis.com',
    latestUpdate: '2024-01-18T14:00:00Z',
  },
  {
    id: 3,
    title: 'Showboat',
    slug: 'showboat',
    description: 'AirBnB for local bands and venues! Fill the bill for your next show easily, and know upfront what to expect when booking a venue.',
    fullDescription: `Showboat connects local bands with venues, making it easier than ever to book shows and fill bills. Think AirBnB, but for the music scene.

The platform allows bands to browse available venues, see detailed information about each space, and book shows directly. Venues can list their spaces, set availability, and manage bookings. Bands can see upfront what to expect—equipment available, capacity, sound system details, and more—before committing to a show.

Showboat aims to democratize the local music scene by removing barriers between artists and venues, making it easier for emerging bands to find performance opportunities.`,
    image: 'https://firebasestorage.googleapis.com/v0/b/jacobdayton-e716a.firebasestorage.app/o/projects%2Fshowboat_hero.png?alt=media&token=a98b69d9-a09d-4de1-884e-63fe246ab44a',
    images: [],
    tags: ['Music', 'Marketplace', 'Booking Platform'],
    github: '#',
    latestUpdate: '2024-01-15T16:00:00Z',
  },
  {
    id: 4,
    title: 'HTMElephant',
    slug: 'htmelephant',
    description: 'A Web-Development Bootcamp that focuses on the individual instead. Become a full-stack web developer in 6 months!',
    fullDescription: `HTMElephant is a web development bootcamp designed with a different philosophy—focusing on the individual learner rather than a one-size-fits-all curriculum.

The program takes students from beginner to full-stack web developer in 6 months, but with personalized learning paths, one-on-one mentorship, and a curriculum that adapts to each student's learning style and career goals.

Unlike traditional bootcamps that rush through material, HTMElephant emphasizes deep understanding, practical projects, and real-world experience. The program includes portfolio development, interview preparation, and job placement support, all tailored to the individual student's needs.`,
    image: 'https://firebasestorage.googleapis.com/v0/b/jacobdayton-e716a.firebasestorage.app/o/projects%2FHTMElephant.png?alt=media&token=40cda81a-6b96-4d44-a8a6-82b894fc9bd1',
    images: [],
    tags: ['Education', 'Bootcamp', 'Web Development'],
    github: '#',
    latestUpdate: '2024-01-12T11:00:00Z',
  },
  {
    id: 5,
    title: 'Contract Work',
    slug: 'contract-work',
    description: 'Various posts about contracting work I\'ve done, and lessons I\'ve learned from it.',
    fullDescription: `A collection of projects and experiences from my contract work. This includes various client projects, API integrations, custom solutions, and the lessons learned along the way.

From building APIs for startups like Emerge/Veille to working on enterprise solutions, these projects showcase the diverse range of challenges and solutions I've encountered as a contractor. Each project has taught me something new about development, client relations, and problem-solving.`,
    image: null,
    images: [],
    tags: ['Contracting', 'API Development', 'Freelance'],
    github: '#',
    latestUpdate: '2024-01-10T09:00:00Z',
  },
  {
    id: 6,
    title: 'Music',
    slug: 'music',
    description: 'I\'ve been in many bands! Here are my current and former projects.',
    fullDescription: `Music has been a significant part of my life, and I've had the privilege of playing in various bands over the years. This project documents my musical journey, including current and former bands, recordings, performances, and the stories behind the music.

From local gigs to recording sessions, each band has been a unique experience that has shaped both my musical and personal growth.`,
    image: 'https://firebasestorage.googleapis.com/v0/b/jacobdayton-e716a.firebasestorage.app/o/projects%2Fmusic_hero.JPEG?alt=media&token=13d6ca0f-2caf-4794-a7e4-9ad59da2d965',
    images: [],
    tags: ['Music', 'Bands', 'Creative'],
    github: '#',
    latestUpdate: '2024-01-08T15:00:00Z',
  },
  {
    id: 7,
    title: 'Billiards Dungeon Crawler',
    slug: 'billiards-dungeon-crawler',
    description: 'A rogue-like dungeon crawler game where battles are played with billiards physics!',
    fullDescription: `Billiards Dungeon Crawler is a unique fusion of two classic game genres—rogue-like dungeon crawlers and billiards. Instead of traditional turn-based or action combat, battles are resolved using billiards physics.

Players navigate through procedurally generated dungeons, encountering enemies that must be defeated through skillful billiards shots. The game combines strategic dungeon exploration with the precision and skill of billiards, creating a completely unique gaming experience.

Each battle becomes a puzzle where players must use angles, spin, and strategy to defeat enemies, collect loot, and progress through increasingly challenging dungeons.`,
    image: 'https://firebasestorage.googleapis.com/v0/b/jacobdayton-e716a.firebasestorage.app/o/projects%2Fbilliards_hero.png?alt=media&token=fa2412ad-166c-47ca-89c9-5f1ff6770e0c',
    images: ['https://firebasestorage.googleapis.com/v0/b/jacobdayton-e716a.firebasestorage.app/o/projects%2Fbilliards_gif.gif?alt=media&token=1db6a6ff-863d-4ad7-8501-52b6b676cc45'],
    tags: ['Game Development', 'Roguelike', 'Billiards'],
    github: '#',
    latestUpdate: '2024-01-05T13:00:00Z',
  },
];

// Helper function to get project by slug
export const getProjectBySlug = (slug) => {
  return projects.find((project) => project.slug === slug);
};

// Helper function to get all project slugs (for static generation)
export const getAllProjectSlugs = () => {
  return projects.map((project) => project.slug);
};

