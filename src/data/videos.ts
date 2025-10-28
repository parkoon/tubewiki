export interface Video {
  id: string;
  title: string;
  channel: string;
  thumbnail: string;
  views: string;
  likes: string;
  description: string;
  url: string;
}

export const mockVideos: Video[] = [
  {
    id: "1",
    title: "Next.js 15 - What's New? Complete Tutorial",
    channel: "Vercel",
    thumbnail: "https://picsum.photos/seed/nextjs15/640/360",
    views: "324K",
    likes: "12.5K",
    description: "Complete guide to Next.js 15 new features including Server Actions, improved caching, and more.",
    url: "https://youtube.com/watch?v=example1"
  },
  {
    id: "2",
    title: "React 19 New Features You Need to Know",
    channel: "Meta Developers",
    thumbnail: "https://picsum.photos/seed/react19/640/360",
    views: "567K",
    likes: "23.1K",
    description: "Explore the latest React 19 features including Server Components, Actions, and enhanced hooks.",
    url: "https://youtube.com/watch?v=example2"
  },
  {
    id: "3",
    title: "Tailwind CSS 4.0 - Revolutionary Changes",
    channel: "Tailwind Labs",
    thumbnail: "https://picsum.photos/seed/tailwind4/640/360",
    views: "189K",
    likes: "8.7K",
    description: "Deep dive into Tailwind CSS 4.0 with new CSS engine and modern features.",
    url: "https://youtube.com/watch?v=example3"
  },
  {
    id: "4",
    title: "TypeScript 5.5 Advanced Patterns",
    channel: "TypeScript Official",
    thumbnail: "https://picsum.photos/seed/typescript55/640/360",
    views: "412K",
    likes: "18.3K",
    description: "Master advanced TypeScript patterns and new language features in version 5.5.",
    url: "https://youtube.com/watch?v=example4"
  },
  {
    id: "5",
    title: "Building Modern Web Apps with Remix",
    channel: "Remix Team",
    thumbnail: "https://picsum.photos/seed/remix/640/360",
    views: "145K",
    likes: "6.2K",
    description: "Learn how to build fast, modern web applications using Remix framework.",
    url: "https://youtube.com/watch?v=example5"
  },
  {
    id: "6",
    title: "State Management in 2025: The Complete Guide",
    channel: "JavaScript Mastery",
    thumbnail: "https://picsum.photos/seed/statemgmt/640/360",
    views: "892K",
    likes: "34.5K",
    description: "Comprehensive comparison of state management solutions: Zustand, Jotai, Redux Toolkit, and more.",
    url: "https://youtube.com/watch?v=example6"
  },
  {
    id: "7",
    title: "Mastering Server Components in React",
    channel: "Web Dev Simplified",
    thumbnail: "https://picsum.photos/seed/servercomponents/640/360",
    views: "278K",
    likes: "11.9K",
    description: "Everything you need to know about React Server Components and how to use them effectively.",
    url: "https://youtube.com/watch?v=example7"
  },
  {
    id: "8",
    title: "Prisma ORM Full Course - Database Made Easy",
    channel: "Prisma",
    thumbnail: "https://picsum.photos/seed/prisma/640/360",
    views: "623K",
    likes: "28.7K",
    description: "Complete Prisma ORM tutorial from basics to advanced database operations.",
    url: "https://youtube.com/watch?v=example8"
  },
  {
    id: "9",
    title: "GraphQL vs REST API in 2025",
    channel: "Apollo GraphQL",
    thumbnail: "https://picsum.photos/seed/graphql/640/360",
    views: "456K",
    likes: "19.4K",
    description: "Detailed comparison between GraphQL and REST APIs with real-world examples.",
    url: "https://youtube.com/watch?v=example9"
  },
  {
    id: "10",
    title: "Docker & Kubernetes for Developers",
    channel: "Docker",
    thumbnail: "https://picsum.photos/seed/docker/640/360",
    views: "734K",
    likes: "31.2K",
    description: "Learn containerization and orchestration with Docker and Kubernetes from scratch.",
    url: "https://youtube.com/watch?v=example10"
  },
  {
    id: "11",
    title: "AI-Powered Development with GitHub Copilot",
    channel: "GitHub",
    thumbnail: "https://picsum.photos/seed/copilot/640/360",
    views: "512K",
    likes: "22.8K",
    description: "Boost your productivity with AI pair programming using GitHub Copilot.",
    url: "https://youtube.com/watch?v=example11"
  },
  {
    id: "12",
    title: "Web Performance Optimization Masterclass",
    channel: "Google Chrome Developers",
    thumbnail: "https://picsum.photos/seed/performance/640/360",
    views: "389K",
    likes: "16.5K",
    description: "Advanced techniques for optimizing web performance: Core Web Vitals, lazy loading, and more.",
    url: "https://youtube.com/watch?v=example12"
  }
];
