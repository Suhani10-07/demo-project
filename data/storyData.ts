// ============================================================
// OUR STORY — MAIN DATA FILE
// Edit everything here. This is the only file you need to touch.
// ============================================================

export const storyMeta = {
  // ✏️ Replace with your story title
  title: "Riya-Aditya",
  // ✏️ Replace with your names
  subtitle: "A love story told in chapters",
  // ✏️ Replace with the year your story began
  year: "2024",
  // ✏️ Replace with how long you've been together
  runtime: "2 years, 2 months",
  // ✏️ Replace with your story genres
  genres: ["Romance", "Adventure", "Comedy", "Drama"],
  // ✏️ Replace with your story description
  description:
    "Two people. One extraordinary journey. When the topic is LOVE and we finally won this time. This is not just a story — this is our story.",
  // ✏️ Replace with your hero background video path (place in /public/media/videos/)
  heroVideo: "/media/videos/1.mp4", // e.g. "/media/videos/hero.mp4"
  // ✏️ Replace with your hero background image (used when no video, place in /public/media/photos/)
  heroImage: "/media/photos/3.jpeg", // e.g. "/media/photos/1000300792.jpg"
};

export const episodes = [
  {
    id: 1,
    number: "E01",
    title: "My Happy Place",
    description:
      "You are the best unplanned thing that happened in my life",
    duration: "22 min",
    // ✏️ Replace with episode cover image path
    cover: "/media/photos/1.jpeg", // e.g. "/media/photos/ep1.jpg"
    date: "January 2026",
    // ✏️ Add media items for the episode viewer
    media: [
      {
        type: "quote" as const,
        content: "Every love story is beautiful, but ours is my favourite.",
        caption: "Love is in the air",
      },
      {
        type: "text" as const,
        content:
          "Some things in life don't announce themselves. They arrive quietly, without warning, and change the entire direction of your world.",
      },
    ],
  },
  {
    id: 2,
    number: "E02",
    title: "First Adventures",
    description:
      "We discovered that the best memories are made when you say yes to the unexpected.",
    duration: "28 min",
    cover: "/media/photos/2.jpeg",
    date: "December 2025",
    media: [
      {
        type: "quote" as const,
        content: "Let's get lost somewhere beautiful.",
        caption: "Our first road trip",
      },
      {
        type: "text" as const,
        content:
          "There's a certain magic in exploring the world with someone who makes even wrong turns feel like the right ones.",
      },
    ],
  },
  {
    id: 3,
    number: "E03",
    title: "2 Year it is",
    description: "The ordinary moments became the ones we'd cherish forever.",
    duration: "19 min",
    cover: "/media/photos/3.jpeg",
    date: "April 2026",
    media: [
      {
        type: "quote" as const,
        content: "I want a thousand more moments like this.",
        caption: "Over coffee",
      },
    ],
  },
  {
    id: 4,
    number: "E04",
    title: "Glowing",
    description:
      "When the world went glowing, we found our glow with us.",
    duration: "31 min",
    cover: "/media/photos/4.jpeg",
    date: "Nov 2025",
    media: [
      {
        type: "quote" as const,
        content:
          "We should sleep. But also — tell me everything you're thinking.",
        caption: "— 2:47 AM",
      },
    ],
  },
  {
    id: 5,
    number: "E05",
    title: "The Trip",
    description:
      "A journey that became about far more than the destination we planned.",
    duration: "35 min",
    cover: "/media/photos/5.jpeg",
    date: "December 2025",
    media: [
      {
        type: "quote" as const,
        content: "I don't care where we go, as long as it's with you.",
        caption: "All the time",
      },
    ],
  },
  {
    id: 6,
    number: "E06",
    title: "Growing Together",
    description:
      "We didn't just fall in love. We grew into each other, slowly and completely.",
    duration: "24 min",
    cover: "/media/photos/6.jpeg",
    date: "January 2024",
    media: [
      {
        type: "text" as const,
        content:
          "Love is not a destination you arrive at. It's a direction you keep choosing, every single day.",
      },
    ],
  },
  {
    id: 7,
    number: "E07",
    title: "Days Like these",
    description:
      "Because every real story has chapters that test you — and ours made us stronger.",
    duration: "26 min",
    cover: "/media/photos/7.jpeg",
    date: "February 2026",
    media: [
      {
        type: "quote" as const,
        content:
          "The storms don't scare me when I know you're in the shelter with me.",
        caption: "My cutu babyy",
      },
    ],
  },
  {
    id: 8,
    number: "E08",
    title: "Valentines Week",
    description:
      "Every milestone felt bigger because we were celebrating together.",
    duration: "29 min",
    cover: "/media/photos/8.jpeg",
    date: "February 2025",
    media: [
      {
        type: "quote" as const,
        content:
          "Here's to every ordinary day that turned extraordinary with you.",
        caption: "— New Year's Eve",
      },
    ],
  },
  {
    id: 9,
    number: "E09",
    title: "Random Date",
    description:
      "It's the tiny details — the inside jokes, the rituals, the glances — that make us, us.",
    duration: "21 min",
    cover: "/media/photos/9.jpeg",
    date: "March 2025",
    media: [
      {
        type: "text" as const,
        content:
          "The small things are the big things. I know this now.",
      },
    ],
  },
  {
    id: 10,
    number: "E10",
    title: "To Be Continued...",
    description:
      "Every chapter we've written has only been setting up for everything still to come.",
    duration: "∞",
    cover: "/media/photos/10.jpeg",
    date: "June 2024",
    media: [
      {
        type: "quote" as const,
        content: "The best part of our story hasn't been written yet.",
        caption: "Always",
      },
    ],
  },
];

export const timeline = [
  {
    id: 1,
    // ✏️ Replace with your real date
    date: "January 14, 2025",
    // ✏️ Replace with your event title
    title: "U & Me",
    // ✏️ Replace with your event description
    description:
      "A chance encounter that didn't feel like chance at all. Some meetings are written before they happen.",
    // ✏️ Replace with your image path
    image: "/media/photos/11.jpeg", // e.g. "/media/photos/timeline1.jpg"
  },
  {
    id: 2,
    date: "March 3, 2026",
    title: "Happy Hour",
    description:
      "I got the Man I always wanted.",
    image: "/media/photos/12.jpeg",
  },
  {
    id: 3,
    date: "February 13, 2026",
    title: "The Words",
    description:
      "Three words. Eight letters. Everything changed in a heartbeat.",
    image: "/media/photos/13.jpeg",
  },
  {
    id: 4,
    date: "December 28, 2025",
    title: "Our First Trip",
    description:
      "We packed too much and planned too little. It was perfect.",
    image: "/media/photos/14.jpeg",
  },
  {
    id: 5,
    date: "December 28, 2025",
    title: "New Year, Together",
    description: "Midnight. Fireworks. Your face. The year couldn't have ended better.",
    image: "/media/photos/15.jpeg",
  },
  {
    id: 6,
    date: "December 27, 2025",
    title: "One Year",
    description:
      "A year of amazing moments. A year of becoming something neither of us expected.",
    image: "/media/photos/16.jpeg",
  },
  {
    id: 7,
    date: "July 12, 2025",
    title: "My Sweetuu",
    description: "You said it was just another day. I made sure it wasn't.",
    image: "/media/photos/17.jpeg",
  },
  {
    id: 8,
    date: "January 2025",
    title: "Still Here",
    description: "Every day since has been another reason.",
    image: "/media/photos/18.jpeg",
  },
];

export const memoryWall = {
  categories: [
    {
      id: "favorite-moments",
      title: "Favourite Moments",
      // ✏️ Add your photos here — place files in /public/media/photos/
      items: [
        { id: 1, title: "That Smile", caption: "The one that started everything", image: "/media/photos/19.jpeg", date: "Jan 2025" },
        { id: 2, title: "Golden Hour", caption: "Somewhere beautiful", image: "/media/photos/20.jpeg", date: "April 2025" },
        { id: 3, title: "Laughing Too Hard", caption: "I don't even remember why", image: "/media/photos/21.jpeg", date: "May 2024" },
        { id: 4, title: "Quiet Moment", caption: "Some silences say everything", image: "/media/photos/22.jpeg", date: "Jan 2024" },
        { id: 5, title: "That Look", caption: "Caught on camera", image: "/media/photos/23.jpeg", date: "Sep 2025" },
      ],
    },
    {
      id: "adventures",
      title: "Adventures",
      items: [
        { id: 6, title: "Lost Together", caption: "Best kind of lost", image: "/media/photos/24.jpeg", date: "Oct 2024" },
        { id: 7, title: "The Climb", caption: "Worth every step", image: "/media/photos/25.jpeg", date: "Nov 2025" },
        { id: 8, title: "Sunrise Drive", caption: "4 AM, no regrets", image: "/media/photos/26.jpeg", date: "Dec 2024" },
        { id: 9, title: "Rainy Day", caption: "Puddles and laughter", image: "/media/photos/27.jpeg", date: "Dec 2025" },
        { id: 10, title: "That Detour", caption: "Best wrong turn ever", image: "/media/photos/28.jpeg", date: "Sept 2024" },
      ],
    },
    {
      id: "trips",
      title: "Trips",
      items: [
        { id: 11, title: "Lost in you", caption: "Cold air, warm heart", image: "/media/photos/29.jpeg", date: "Mar 2025" },
        { id: 12, title: "The view", caption: "Salt and sunsets", image: "/media/photos/30.jpeg", date: "Apr 2024" },
        { id: 13, title: "City Scenes", caption: "Lights everywhere", image: "/media/photos/31.jpeg", date: "May 2024" },
        { id: 14, title: "My biggest Flex", caption: "Windows down", image: "/media/photos/32.jpeg", date: "Jun 2025" },
        { id: 15, title: "Featuring", caption: "U&Me", image: "/media/photos/33.jpeg", date: "Dec 2025" },
      ],
    },
    {
      id: "celebrations",
      title: "Celebrations",
      items: [
        { id: 16, title: "Your Smile", caption: "The one I planned for weeks", image: "/media/photos/34.jpeg", date: "Aug 2022" },
        { id: 17, title: "Anniversary", caption: "One year of us", image: "/media/photos/35.jpeg", date: "Sep 2022" },
        { id: 18, title: "Baby's Day out", caption: "bowling", image: "/media/photos/36.jpeg", date: "Dec 2022" },
        { id: 19, title: "I love you", caption: "My Darling", image: "/media/photos/37.jpeg", date: "Jan 2023" },
        { id: 20, title: "The Perfect Date", caption: "Exploring", image: "/media/photos/38.jpeg", date: "Feb 2023" },
      ],
    },
    {
      id: "random",
      title: "Random Memories",
      items: [
        { id: 21, title: "Love is in the air", caption: "Somehow always an event", image: "/media/photos/39.jpeg", date: "Mar 2023" },
        { id: 22, title: "View", caption: "Love", image: "/media/photos/40.jpeg", date: "Apr 2023" },
        { id: 23, title: "Cutest", caption: "What I always wanted", image: "/media/photos/41.jpeg", date: "May 2023" },
        { id: 24, title: "Just for you", caption: "I was blusing", image: "/media/photos/42.jpeg", date: "Jun 2023" },
        { id: 25, title: "Just Us", caption: "No occasion needed", image: "/media/photos/43.jpeg", date: "Jul 2023" },
      ],
    },
  ],
};

export const videos = [
  {
    id: 1,
    title: "Us, In Motion",
    description: "The moments that were too alive to be just photographs.",
    // ✏️ Replace with your video path or YouTube/Vimeo embed URL
    src: "/media/videos/2.mp4", // e.g. "/media/videos/clip1.mp4" or "https://www.youtube.com/embed/..."
    thumbnail: "/media/photos/44.jpeg", // ✏️ Replace with thumbnail image path
    duration: "2:34",
    year: "2025",
  },
  {
    id: 2,
    title: "The Trip",
    description: "Every second of the journey we almost didn't take.",
    src: "/media/videos/3.mp4",
    thumbnail: "/media/photos/45.jpeg",
    duration: "4:12",
    year: "2025",
  },
  {
    id: 3,
    title: "Everyday Magic",
    description: "The ordinary days that turned out to be extraordinary.",
    src: "/media/videos/4.mp4",
    thumbnail: "/media/photos/46.jpeg",
    duration: "3:05",
    year: "2024",
  },
  {
    id: 4,
    title: "One Year",
    description: "A year of us, condensed into something you can replay.",
    src: "/media/videos/.mp4",
    thumbnail: "/media/photos/47.jpeg",
    duration: "5:48",
    year: "2025",
  },
];

export const loveLetterContent = {
  // ✏️ Replace with your letter title
  title: "A Letter For You",
  // ✏️ Replace with your name
  from: "With all my love",
  // ✏️ Replace with your letter — each string is a paragraph
  paragraphs: [
    "I don't know if words will ever be enough to express what you mean to me, but I want to try.",
    "Before you came into my life, my days felt ordinary, moving from one moment to the next without much meaning.",
    "Then you arrived, and somehow everything changed. The smallest things became special because they reminded me of you—a song on the radio, a beautiful sunset, a random message that made me smile.",
    "You have a way of turning simple moments into memories I never want to forget. ",
    "What I love most about you isn't just your smile or the way you laugh, though those things make my heart skip a beat. It's the kindness you carry, the strength you show when life gets difficult, and the comfort I feel whenever I'm with you. You make me feel understood, appreciated, and loved in ways I never imagined possible.",
    "Thank you for being you. Thank you for your patience, your care, your laughter, and your love. If I could make one promise, it would be this: I will always cherish you, respect you, and choose you, today and every day that follows.",
  ],
  // ✏️ Replace with your signature
  signature: "Yours Forever ❤️",
};

export const finaleContent = {
  // ✏️ Replace with your final title
  title: "Happy Birthday My Love",
  // ✏️ Replace with your final message
  message:
    "You may not realize it, but you make my world brighter every day. Your smile brings me peace, your voice brings me comfort, and your presence makes everything feel better. No matter where life takes us, a part of my heart will always belong to you.",
  // ✏️ Replace with a special closing note
  closingNote: "With you, forever isn't long enough.",
};

// ============================================================
// BACKGROUND MUSIC
// Place your music file in /public/media/music/
// ✏️ Replace the src with your music file path
// ============================================================
export const musicConfig = {
  src: "/media/music/1.mp3", // e.g. "/media/music/1.mp3"
  title: "Our Song", // ✏️ Replace with your song title
  artist: "— Tum ho to sab accha h....", // ✏️ Replace with artist name
};
