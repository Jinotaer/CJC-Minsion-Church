const appName = import.meta.env.VITE_APP_NAME || "CJC Mission";

export const church = {
  short: "CJC",
  name: "Complete in Jesus Christ Mission Church",
  subtitle: "Mission Church",
  
  tagline: "We are on a Mission. We know that our message changes lives, so we declare it boldly. Jesus Saves!",
  facebook: "https://facebook.com",
  youtube: "https://youtube.com",
  instagram: "https://instagram.com",
  address: "123 Gospel Way, Anytown, ST 12345",
  email: "contact@cjcmission.test",
  phone: "(555) 123-4567",
};

export const worshipSchedule = [
  {
    day: "Sunday",
    title: "Morning Worship Service",
    time: "9 & 11 AM",
  },
  {
    day: "Wednesday",
    title: "Prayer and Bible Study",
    time: "7:00 PM",
  },
  {
    day: "Friday",
    title: "Youth Fellowship",
    time: "6:30 PM",
  },
];

export const verseOfTheDay = {
  text: "Let us hold unswervingly to the hope we profess, for he who promised is faithful.",
  reference: "Hebrews 10:23",
};

export const sermons = [
  {
    id: 1,
    title: "Rooted in Christ",
    speaker: "Pastor Daniel Cruz",
    date: "May 19, 2026",
    excerpt: "A reminder that steadfast faith is formed in both worship and daily obedience.",
    youtubeId: "dQw4w9WgXcQ",
    featured: true,
    category: "Faith",
  },
  {
    id: 2,
    title: "Walking in Grace",
    speaker: "Pastor Elaine Torres",
    date: "May 12, 2026",
    excerpt: "Grace not only saves us, it shapes the way we live with one another.",
    youtubeId: "M7lc1UVf-VE",
    featured: false,
    category: "Grace",
  },
  {
    id: 3,
    title: "The Power of Prayer",
    speaker: "Pastor Daniel Cruz",
    date: "May 5, 2026",
    excerpt: "Learn how to cultivate a powerful prayer life that moves mountains and changes lives.",
    youtubeId: "abc123def",
    featured: false,
    category: "Prayer",
  },
  {
    id: 4,
    title: "Living in the Spirit",
    speaker: "Pastor Elaine Torres",
    date: "April 28, 2026",
    excerpt: "Discover the gifts and fruits of the Holy Spirit and how to walk in them daily.",
    youtubeId: "xyz789uvw",
    featured: false,
    category: "Holy Spirit",
  },
];

export const announcements = [
  {
    id: 1,
    title: "Church-wide Prayer and Fasting Week",
    date: "June 2-7, 2026",
    excerpt: "Set aside time with the church family for prayer, fasting, and evening devotion.",
    featured: true,
  },
  {
    id: 2,
    title: "Youth Encounter Registration Open",
    date: "June 14, 2026",
    excerpt: "Students and young adults can now register for the upcoming youth encounter weekend.",
    featured: false,
  },
  {
    id: 3,
    title: "Community Outreach Volunteers Needed",
    date: "June 21, 2026",
    excerpt: "Help serve families in the neighborhood through prayer, food packs, and practical support.",
    featured: false,
  },
];

export const events = [
  {
    id: 1,
    title: "Sunday Service",
    date: "June 6, 2026",
    location: "Main Sanctuary",
    time: "9:00 AM",
    description: "Join us for our weekly morning worship service.",
    status: "upcoming"
  },
  {
    id: 2,
    title: "Prayer and Fasting",
    date: "June 2, 2026",
    location: "Online",
    time: "All Day",
    description: "A week of prayer and fasting for our church.",
    status: "ongoing"
  }
];

export const devotionals = [
  {
    id: 1,
    verse: "2 Corinthians 12:9",
    title: "Grace for Today",
    excerpt: "His grace is enough — not yesterday's, not tomorrow's, but the grace that meets you now.",
  },
  {
    id: 2,
    verse: "Isaiah 30:15",
    title: "Quiet Confidence",
    excerpt: "In quietness and trust is your strength. Slow down. He is near.",
  },
  {
    id: 3,
    verse: "Psalm 119:105",
    title: "A Lamp for the Path",
    excerpt: "You don't need to see the whole road — just the next faithful step.",
  }
];

export const leaders = [
  {
    name: "Pastor Daniel Cruz",
    role: "Senior Pastor",
    bio: "Leading our church family with wisdom and compassion for over 15 years."
  },
  {
    name: "Pastor Elaine Torres",
    role: "Associate Pastor",
    bio: "Passionate about discipleship and empowering believers to live out their faith."
  },
  {
    name: "Minister John Santos",
    role: "Youth Minister",
    bio: "Dedicated to guiding the next generation in their walk with Christ."
  },
  {
    name: "Sister Maria Lopez",
    role: "Worship Leader",
    bio: "Leading our congregation in heartfelt worship and praise."
  }
];
