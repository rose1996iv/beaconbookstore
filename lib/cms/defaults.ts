import { books, categories, collections, testimonials } from "@/lib/catalog";
import type { Post, SiteContent } from "@/lib/types";

export const defaultPosts: Post[] = [
  {
    id: "post-01",
    slug: "how-to-build-a-faithful-family-reading-rhythm",
    title: "How to Build a Faithful Family Reading Rhythm",
    excerpt:
      "Simple ways to make Gospel reading part of ordinary family life without turning it into pressure.",
    content: `Faithful reading habits usually grow through small, repeatable rhythms rather than dramatic plans.

Start with one moment in the week that already feels calm enough to protect. For some families that is early morning prayer. For others it may be after dinner or before children sleep.

Choose short books that invite conversation rather than fatigue. A chapter from a devotional, a brief children's story Bible section, or a paragraph from a Christian living title is often enough to start well.

Do not measure faithfulness only by length. Measure it by steadiness, tenderness, and whether the reading is helping your household return to Christ with peace.

Beacon Bookstore is building shelves that support those kinds of rhythms for homes, churches, and friendships across Myanmar.`,
    coverTheme: {
      background: "#243550",
      foreground: "#f7f1e7",
      accent: "#c9a15d",
    },
    author: "Beacon Editorial",
    status: "published",
    publishedAt: "2026-03-10",
    tags: ["Family", "Discipleship", "Reading"],
  },
  {
    id: "post-02",
    slug: "why-myanmar-and-english-shelves-both-matter",
    title: "Why Myanmar and English Shelves Both Matter",
    excerpt:
      "A bilingual Christian bookstore serves readers, leaders, and families more faithfully than a one-language catalog.",
    content: `A healthy Christian bookstore in Myanmar should not force readers into one language lane.

Some homes naturally read devotionals in Myanmar while using English theology for deeper study. Some students move between both. Some pastors teach from English resources but disciple people best in Myanmar.

When both shelves are present, the bookstore becomes more useful to the local church. It allows books to travel naturally through homes, classrooms, Bible studies, and ministry teams.

That is why Beacon Bookstore treats bilingual access as part of the mission rather than a secondary feature.`,
    coverTheme: {
      background: "#6f563e",
      foreground: "#fbf4e8",
      accent: "#294058",
    },
    author: "Beacon Editorial",
    status: "published",
    publishedAt: "2026-03-08",
    tags: ["Myanmar", "English", "Ministry"],
  },
];

export const defaultSiteContent: SiteContent = {
  home: {
    heroEyebrow: "Faithful reading for Myanmar",
    heroTitle:
      "Books that guide hearts toward Christ with peace, truth, and hope.",
    heroDescription:
      "Beacon Bookstore is a warm Christian bookstore for Myanmar readers, offering Gospel-centered books in Myanmar and English for homes, churches, students, and ministry leaders.",
    readerNote: "စာဖတ်ခြင်းက ယုံကြည်ခြင်းကို အားဖြည့်ပေးနိုင်ပါတယ်။",
    missionTitle:
      "To help believers read deeply, live faithfully, and serve joyfully.",
    missionBody:
      "We are building a bookstore that feels less like a marketplace and more like a carefully kept reading room, where every title has a reason for being on the shelf.",
  },
  newsletter: {
    title: "Receive gentle updates on new books and featured reading lists",
    description:
      "A quiet email from time to time with new arrivals, seasonal selections, and bookstore news.",
  },
  ministry: {
    title:
      "Beacon Bookstore exists to place Gospel-rich books into the hands of readers across Myanmar.",
    body:
      "We care about trustworthy theology, readable design, and a calm shopping experience that supports church life, discipleship, and family devotion.",
  },
  contact: {
    email: "hello@beaconbookstore.com",
    location: "Yangon, Myanmar",
    hours: "Monday to Friday, 9:00 AM to 5:00 PM",
  },
};

export const defaultCmsData = {
  books,
  categories,
  collections,
  testimonials,
  posts: defaultPosts,
  site: defaultSiteContent,
};
