import { PrismaClient } from "../src/generated/prisma/client.js";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import bcrypt from "bcryptjs";

const adapter = new PrismaBetterSqlite3({ url: "file:./dev.db" });
const prisma = new PrismaClient({ adapter });

async function main() {
  // Clear existing data
  await prisma.follow.deleteMany();
  await prisma.tweet.deleteMany();
  await prisma.user.deleteMany();

  const passwordHash = await bcrypt.hash("password123", 10);

  // Create users
  const users = await Promise.all([
    prisma.user.create({
      data: {
        name: "Test User",
        username: "testuser",
        email: "test@test.com",
        passwordHash,
        bio: "Just here for testing things out.",
      },
    }),
    prisma.user.create({
      data: {
        name: "Sarah Chen",
        username: "sarahchen",
        email: "sarah@example.com",
        passwordHash,
        bio: "Software engineer. Building things that matter.",
      },
    }),
    prisma.user.create({
      data: {
        name: "Marcus Johnson",
        username: "marcusj",
        email: "marcus@example.com",
        passwordHash,
        bio: "Designer by day, photographer by night.",
      },
    }),
    prisma.user.create({
      data: {
        name: "Priya Patel",
        username: "priyap",
        email: "priya@example.com",
        passwordHash,
        bio: "Product manager. Obsessed with user experience.",
      },
    }),
    prisma.user.create({
      data: {
        name: "Alex Rivera",
        username: "alexr",
        email: "alex@example.com",
        passwordHash,
        bio: "Full-stack dev. Coffee enthusiast. Open source contributor.",
      },
    }),
    prisma.user.create({
      data: {
        name: "Jordan Kim",
        username: "jordank",
        email: "jordan@example.com",
        passwordHash,
        bio: "Data scientist. Making sense of the noise.",
      },
    }),
    prisma.user.create({
      data: {
        name: "Emily Torres",
        username: "emilyt",
        email: "emily@example.com",
        passwordHash,
        bio: "Frontend developer. CSS wizard. Accessibility advocate.",
      },
    }),
    prisma.user.create({
      data: {
        name: "David Park",
        username: "davidp",
        email: "david@example.com",
        passwordHash,
        bio: "Startup founder. Building the future one commit at a time.",
      },
    }),
  ]);

  const [testUser, sarah, marcus, priya, alex, jordan, emily, david] = users;

  // Create follow relationships (everyone follows test user, test user follows a few)
  const follows = [
    { followerId: testUser.id, followingId: sarah.id },
    { followerId: testUser.id, followingId: marcus.id },
    { followerId: testUser.id, followingId: priya.id },
    { followerId: sarah.id, followingId: testUser.id },
    { followerId: sarah.id, followingId: alex.id },
    { followerId: sarah.id, followingId: emily.id },
    { followerId: marcus.id, followingId: testUser.id },
    { followerId: marcus.id, followingId: sarah.id },
    { followerId: priya.id, followingId: testUser.id },
    { followerId: priya.id, followingId: david.id },
    { followerId: alex.id, followingId: sarah.id },
    { followerId: alex.id, followingId: jordan.id },
    { followerId: jordan.id, followingId: alex.id },
    { followerId: jordan.id, followingId: emily.id },
    { followerId: emily.id, followingId: sarah.id },
    { followerId: emily.id, followingId: testUser.id },
    { followerId: david.id, followingId: testUser.id },
    { followerId: david.id, followingId: priya.id },
  ];

  for (const follow of follows) {
    await prisma.follow.create({ data: follow });
  }

  // Create tweets with staggered timestamps
  const now = new Date();
  const tweets = [
    { content: "Just shipped a new feature! Feels great to see it live.", authorId: sarah.id, createdAt: new Date(now.getTime() - 1000 * 60 * 5) },
    { content: "Hot take: tabs > spaces. Fight me.", authorId: alex.id, createdAt: new Date(now.getTime() - 1000 * 60 * 12) },
    { content: "The golden hour light today was absolutely incredible. Shot 200 photos and maybe 3 are keepers.", authorId: marcus.id, createdAt: new Date(now.getTime() - 1000 * 60 * 25) },
    { content: "User research session today completely changed our roadmap. Sometimes the best product decisions come from just listening.", authorId: priya.id, createdAt: new Date(now.getTime() - 1000 * 60 * 40) },
    { content: "Finally figured out that CSS grid issue that's been bugging me for days. The answer was minmax(). It's always minmax().", authorId: emily.id, createdAt: new Date(now.getTime() - 1000 * 60 * 55) },
    { content: "Day 47 of our startup journey. Revenue is growing 15% week over week. Small numbers, but the trend is everything.", authorId: david.id, createdAt: new Date(now.getTime() - 1000 * 60 * 70) },
    { content: "Built a neural net that predicts coffee consumption based on git commit frequency. R² = 0.94. I'm not sure if I should be proud or concerned.", authorId: jordan.id, createdAt: new Date(now.getTime() - 1000 * 60 * 90) },
    { content: "Hello Chirp! Excited to be here.", authorId: testUser.id, createdAt: new Date(now.getTime() - 1000 * 60 * 100) },
    { content: "TypeScript 6.0 is looking incredible. Pattern matching is going to change everything.", authorId: sarah.id, createdAt: new Date(now.getTime() - 1000 * 60 * 120) },
    { content: "Controversial opinion: most A/B tests are run for too short a period to be statistically significant.", authorId: jordan.id, createdAt: new Date(now.getTime() - 1000 * 60 * 150) },
    { content: "The best code is the code you don't write. Deleted 2,000 lines today and the app got faster.", authorId: alex.id, createdAt: new Date(now.getTime() - 1000 * 60 * 180) },
    { content: "Just discovered you can use CSS container queries for responsive components. Mind = blown.", authorId: emily.id, createdAt: new Date(now.getTime() - 1000 * 60 * 200) },
    { content: "Our biggest customer just renewed for 3 years. Sometimes the boring B2B stuff is the most exciting.", authorId: david.id, createdAt: new Date(now.getTime() - 1000 * 60 * 240) },
    { content: "Photography tip: the best camera is the one you have with you. Shot this on my phone and it's going in my portfolio.", authorId: marcus.id, createdAt: new Date(now.getTime() - 1000 * 60 * 280) },
    { content: "Spent 3 hours in a design review today. Every minute was worth it. Caught two UX issues that would have shipped to 50k users.", authorId: priya.id, createdAt: new Date(now.getTime() - 1000 * 60 * 320) },
    { content: "Pair programming is underrated. Just solved in 30 minutes what I'd been stuck on for 2 days.", authorId: sarah.id, createdAt: new Date(now.getTime() - 1000 * 60 * 360) },
    { content: "New blog post: \"Why your data pipeline is slower than it needs to be\" — link in bio.", authorId: jordan.id, createdAt: new Date(now.getTime() - 1000 * 60 * 400) },
    { content: "Accessibility isn't a feature, it's a requirement. Just added screen reader support to our main nav.", authorId: emily.id, createdAt: new Date(now.getTime() - 1000 * 60 * 440) },
    { content: "Morning coffee + clean git history = productivity. What's your morning dev ritual?", authorId: alex.id, createdAt: new Date(now.getTime() - 1000 * 60 * 480) },
    { content: "Lesson learned: always validate your assumptions with data, not intuition.", authorId: priya.id, createdAt: new Date(now.getTime() - 1000 * 60 * 520) },
    { content: "Just hit 1,000 stars on our open source project. Community is everything.", authorId: david.id, createdAt: new Date(now.getTime() - 1000 * 60 * 560) },
    { content: "Street photography in the rain hits different. There's something about reflections on wet pavement.", authorId: marcus.id, createdAt: new Date(now.getTime() - 1000 * 60 * 600) },
    { content: "Deployed on a Friday. Living dangerously.", authorId: testUser.id, createdAt: new Date(now.getTime() - 1000 * 60 * 640) },
    { content: "The more I learn about distributed systems, the more I appreciate SQLite.", authorId: sarah.id, createdAt: new Date(now.getTime() - 1000 * 60 * 680) },
    { content: "Refactored our auth flow today. Went from 400 lines to 120. Sometimes less really is more.", authorId: alex.id, createdAt: new Date(now.getTime() - 1000 * 60 * 720) },
    { content: "Working on a new color palette for our design system. Accessibility contrast ratios make you a better designer.", authorId: emily.id, createdAt: new Date(now.getTime() - 1000 * 60 * 760) },
    { content: "Raised our seed round! Can't share details yet but very excited about what's ahead.", authorId: david.id, createdAt: new Date(now.getTime() - 1000 * 60 * 800) },
    { content: "Black and white film photography is making a comeback and I am here for it.", authorId: marcus.id, createdAt: new Date(now.getTime() - 1000 * 60 * 840) },
    { content: "The best product decisions are informed by customer support tickets. Read them every week.", authorId: priya.id, createdAt: new Date(now.getTime() - 1000 * 60 * 880) },
    { content: "Built a custom Prometheus exporter for our ML pipeline. Monitoring is not optional.", authorId: jordan.id, createdAt: new Date(now.getTime() - 1000 * 60 * 920) },
    { content: "Three things I wish someone told me when I started coding: 1) Read the docs 2) Read the error messages 3) Read the docs again", authorId: sarah.id, createdAt: new Date(now.getTime() - 1000 * 60 * 960) },
    { content: "Weekend project: building a CLI tool that generates commit messages from diffs. Already 80% done.", authorId: alex.id, createdAt: new Date(now.getTime() - 1000 * 60 * 1000) },
    { content: "Just discovered that our most-used feature was an accident. The team built it as a debugging tool.", authorId: priya.id, createdAt: new Date(now.getTime() - 1000 * 60 * 1040) },
    { content: "First day using Chirp. This timeline is way more chill than the other place.", authorId: jordan.id, createdAt: new Date(now.getTime() - 1000 * 60 * 1080) },
    { content: "Minimalism in design isn't about removing things. It's about keeping only what matters.", authorId: marcus.id, createdAt: new Date(now.getTime() - 1000 * 60 * 1120) },
    { content: "Shipped my first open source contribution today. Small fix, but it feels huge.", authorId: emily.id, createdAt: new Date(now.getTime() - 1000 * 60 * 1160) },
    { content: "Year one: survived. Year two: thriving. Startup life is a marathon, not a sprint.", authorId: david.id, createdAt: new Date(now.getTime() - 1000 * 60 * 1200) },
    { content: "Good morning Chirp! Starting the day with some code reviews and strong coffee.", authorId: testUser.id, createdAt: new Date(now.getTime() - 1000 * 60 * 1240) },
    { content: "Fun fact: the average person spends 6 months of their life waiting for red lights. I spend mine debugging CSS.", authorId: emily.id, createdAt: new Date(now.getTime() - 1000 * 60 * 1280) },
    { content: "If your standup is longer than 15 minutes, it's not a standup — it's a meeting.", authorId: priya.id, createdAt: new Date(now.getTime() - 1000 * 60 * 1320) },
  ];

  for (const tweet of tweets) {
    await prisma.tweet.create({ data: tweet });
  }

  console.log("Seeded database with:");
  console.log(`  ${users.length} users`);
  console.log(`  ${follows.length} follows`);
  console.log(`  ${tweets.length} tweets`);
  console.log("\nTest user: test@test.com / password123");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
