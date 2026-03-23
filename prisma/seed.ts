import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding database...");

  // Create admin user
  const hashedPassword = await bcrypt.hash("admin123", 10);
  const admin = await prisma.user.upsert({
    where: { email: "admin@churchofchrist.org" },
    update: {},
    create: {
      email: "admin@churchofchrist.org",
      name: "Admin User",
      password: hashedPassword,
      role: "ADMIN",
    },
  });
  console.log("✅ Created admin user:", admin.email);

  // Create sample events
  const events = [
    {
      title: "Sunday Morning Worship",
      description: "Join us for a powerful time of worship and the Word. Experience heartfelt praise and biblical teaching.",
      location: "Main Sanctuary",
      startDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
      endDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000 + 2 * 60 * 60 * 1000),
      category: "WORSHIP" as const,
      imageUrl: "https://images.unsplash.com/photo-1507692049790-de58290a4334?w=800",
    },
    {
      title: "Women's Bible Study",
      description: "A deep dive into the book of Proverbs with fellowship and prayer.",
      location: "Fellowship Hall",
      startDate: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000),
      endDate: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000 + 2 * 60 * 60 * 1000),
      category: "WOMENS_MINISTRY" as const,
      imageUrl: "https://images.unsplash.com/photo-1529070538774-1843cb3265df?w=800",
    },
    {
      title: "Youth Night",
      description: "An evening of games, worship, and teaching for teens.",
      location: "Youth Center",
      startDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000),
      endDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000 + 3 * 60 * 60 * 1000),
      category: "YOUTH" as const,
      imageUrl: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=800",
    },
  ];

  for (const event of events) {
    await prisma.event.create({ data: event });
  }
  console.log("✅ Created sample events");

  // Create sample sermons
  const sermons = [
    {
      title: "Walking by Faith, Not by Sight",
      speaker: "Pastor John Smith",
      description: "Discover how to trust God even when the path ahead seems unclear.",
      date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
      series: "Faith Journey",
      scripture: "2 Corinthians 5:7",
      duration: 2580,
      thumbnailUrl: "https://images.unsplash.com/photo-1504052434569-70ad5836ab65?w=800",
      isFeatured: true,
    },
    {
      title: "The Power of Prayer",
      speaker: "Pastor John Smith",
      description: "Understanding the transformative power of consistent prayer life.",
      date: new Date(Date.now() - 9 * 24 * 60 * 60 * 1000),
      series: "Spiritual Disciplines",
      scripture: "James 5:16",
      duration: 2340,
      thumbnailUrl: "https://images.unsplash.com/photo-1445633629932-0029acc44e88?w=800",
    },
    {
      title: "Living with Purpose",
      speaker: "Elder David Johnson",
      description: "Finding and fulfilling God's unique purpose for your life.",
      date: new Date(Date.now() - 16 * 24 * 60 * 60 * 1000),
      series: "Life with Purpose",
      scripture: "Jeremiah 29:11",
      duration: 2820,
      thumbnailUrl: "https://images.unsplash.com/photo-1490730141103-6cac27abb37f?w=800",
      isFeatured: true,
    },
  ];

  for (const sermon of sermons) {
    await prisma.sermon.create({ data: sermon });
  }
  console.log("✅ Created sample sermons");

  // Create sample prayer requests
  const prayers = [
    {
      name: "Sarah Johnson",
      email: "sarah@example.com",
      subject: "Healing",
      request: "Please pray for my mother who is recovering from surgery.",
      status: "APPROVED" as const,
    },
    {
      name: "Anonymous",
      subject: "Family",
      request: "Pray for reconciliation in my family.",
      isAnonymous: true,
      status: "APPROVED" as const,
    },
    {
      name: "Michael Thompson",
      email: "michael@example.com",
      subject: "Job Search",
      request: "I've been out of work for 3 months. Please pray for employment.",
      isPrivate: true,
      status: "PENDING" as const,
    },
  ];

  for (const prayer of prayers) {
    await prisma.prayerRequest.create({ data: prayer });
  }
  console.log("✅ Created sample prayer requests");

  // Create leadership members
  const leaders = [
    {
      name: "Pastor John Smith",
      title: "Senior Pastor",
      bio: "Pastor John has served faithfully for over 20 years.",
      imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400",
      email: "pastor.john@churchofchrist.org",
      order: 1,
    },
    {
      name: "Elder David Johnson",
      title: "Teaching Elder",
      bio: "Elder David brings 15 years of ministry experience.",
      imageUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400",
      email: "david.johnson@churchofchrist.org",
      order: 2,
    },
  ];

  for (const leader of leaders) {
    await prisma.leadershipMember.create({ data: leader });
  }
  console.log("✅ Created leadership members");

  console.log("🎉 Database seeding completed!");
}

main()
  .catch((e) => {
    console.error("❌ Error seeding database:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });


