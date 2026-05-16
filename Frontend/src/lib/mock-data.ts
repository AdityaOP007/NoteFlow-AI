export type Note = {
  id: string;
  title: string;
  content: string;
  excerpt: string;
  tags: string[];
  createdAt: string;
  updatedAt: string;
  isPinned: boolean;
  isArchived: boolean;
};

export const MOCK_NOTES: Note[] = [
  {
    id: "1",
    title: "Product Strategy 2025",
    content: "<h2>Q1 Goals</h2><ul><li>Launch AI Features</li><li>Revamp Dashboard</li><li>Improve Onboarding</li></ul><p>We need to focus heavily on user retention this quarter. The AI integration will be the key differentiator.</p>",
    excerpt: "Q1 Goals: Launch AI Features, Revamp Dashboard, Improve Onboarding...",
    tags: ["strategy", "planning", "q1"],
    createdAt: "2026-05-15T10:00:00Z",
    updatedAt: "2026-05-16T08:30:00Z",
    isPinned: true,
    isArchived: false,
  },
  {
    id: "2",
    title: "Meeting Notes: Design Sync",
    content: "<p><strong>Date:</strong> May 16, 2026</p><p><strong>Attendees:</strong> Alex, Sarah, Mike</p><p>Discussed the new component library and standardizing shadows across the application. Decided to use OKLCH color space for better perceptual uniform gradients.</p>",
    excerpt: "Discussed the new component library and standardizing shadows across the application...",
    tags: ["meeting", "design", "ui"],
    createdAt: "2026-05-16T09:00:00Z",
    updatedAt: "2026-05-16T09:45:00Z",
    isPinned: false,
    isArchived: false,
  },
  {
    id: "3",
    title: "React Server Components Guide",
    content: "<h1>RSC Basics</h1><p>Server components allow you to render HTML on the server, sending zero JS to the client for that component.</p><h2>Benefits</h2><ul><li>Smaller bundle sizes</li><li>Direct database access</li><li>Better SEO</li></ul>",
    excerpt: "Server components allow you to render HTML on the server, sending zero JS to the client...",
    tags: ["engineering", "react", "guide"],
    createdAt: "2026-05-10T14:20:00Z",
    updatedAt: "2026-05-12T11:15:00Z",
    isPinned: true,
    isArchived: false,
  },
  {
    id: "4",
    title: "Grocery List",
    content: "<ul><li>Oat milk</li><li>Avocados</li><li>Sourdough bread</li><li>Coffee beans</li><li>Eggs</li></ul>",
    excerpt: "Oat milk, Avocados, Sourdough bread, Coffee beans, Eggs",
    tags: ["personal"],
    createdAt: "2026-05-15T18:00:00Z",
    updatedAt: "2026-05-15T18:05:00Z",
    isPinned: false,
    isArchived: false,
  },
  {
    id: "5",
    title: "Marketing Campaign Ideas",
    content: "<p>Idea 1: User generated content contest.</p><p>Idea 2: Partner with tech influencers on YouTube.</p><p>Idea 3: Sponsor local hackathons.</p>",
    excerpt: "Idea 1: User generated content contest. Idea 2: Partner with tech influencers...",
    tags: ["marketing", "ideas"],
    createdAt: "2026-05-01T09:00:00Z",
    updatedAt: "2026-05-05T10:00:00Z",
    isPinned: false,
    isArchived: false,
  },
  {
    id: "6",
    title: "Q4 2025 Retrospective",
    content: "<p>What went well: We shipped the mobile app on time.</p><p>What didn't go well: Several severe bugs slipped into production.</p><p>Action items: Implement stricter QA processes.</p>",
    excerpt: "What went well: We shipped the mobile app on time. What didn't go well...",
    tags: ["planning", "retro"],
    createdAt: "2026-01-10T10:00:00Z",
    updatedAt: "2026-01-15T14:00:00Z",
    isPinned: false,
    isArchived: true,
  }
];

export const MOCK_TAGS = [
  { name: "strategy", count: 12 },
  { name: "engineering", count: 8 },
  { name: "design", count: 5 },
  { name: "meeting", count: 24 },
  { name: "personal", count: 3 },
  { name: "ideas", count: 7 },
];

export const MOCK_DASHBOARD_STATS = {
  totalNotes: 142,
  aiSummaries: 38,
  tagsUsed: 24,
  productivityScore: 85,
};

export const MOCK_ACTIVITY_DATA = [
  { day: "Mon", notes: 4, ai: 2 },
  { day: "Tue", notes: 7, ai: 5 },
  { day: "Wed", notes: 3, ai: 1 },
  { day: "Thu", notes: 8, ai: 4 },
  { day: "Fri", notes: 5, ai: 3 },
  { day: "Sat", notes: 2, ai: 0 },
  { day: "Sun", notes: 1, ai: 0 },
];

export const MOCK_TIMELINE = [
  { id: "1", action: "Created note", target: "Product Strategy 2025", time: "2 hours ago" },
  { id: "2", action: "Used AI to summarize", target: "Meeting Notes", time: "5 hours ago" },
  { id: "3", action: "Archived note", target: "Q4 2025 Retrospective", time: "1 day ago" },
  { id: "4", action: "Shared note with", target: "Sarah Connor", time: "2 days ago" },
];
