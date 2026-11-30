import prisma from "@/lib/prisma";
import { MetadataRoute } from "next";

export const revalidate = 3600; // Revalidate sitemap every hour on Vercel

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://thinkandcode.in";

  // 1. Fetch all blog posts safely
  let blogEntries: MetadataRoute.Sitemap = [];
  try {
    const posts = await prisma.post.findMany({
      where: { status: 'PUBLISHED' },
      select: {
        slug: true,
        updatedAt: true,
        publishedAt: true,
        createdAt: true,
      },
    });
    blogEntries = posts.map((post) => ({
      url: `${baseUrl}/blog/${post.slug}`,
      lastModified: post.updatedAt || post.publishedAt || post.createdAt || new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    }));
  } catch (e) {
    console.error("Error fetching blog posts for sitemap:", e);
  }

  // 2. Fetch all published quizzes
  let quizEntries: MetadataRoute.Sitemap = [];
  try {
    const quizzes = await prisma.quiz.findMany({
      where: { isPublished: true },
      select: {
        code: true,
        updatedAt: true,
        createdAt: true,
      },
    });
    quizEntries = quizzes.map((q) => ({
      url: `${baseUrl}/quiz/take/${q.code}`,
      lastModified: q.updatedAt || q.createdAt || new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.7,
    }));
  } catch (e) {
    console.error("Error fetching quizzes for sitemap:", e);
  }

  // 3. Fetch all published SmartLink customer landing pages
  let smartlinkEntries: MetadataRoute.Sitemap = [];
  try {
    const pages = await prisma.sLPage.findMany({
      where: { isPublished: true },
      select: {
        slug: true,
        updatedAt: true,
        createdAt: true,
      },
    });
    smartlinkEntries = pages.map((p) => ({
      url: `${baseUrl}/smartlink/p/${p.slug}`,
      lastModified: p.updatedAt || p.createdAt || new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.7,
    }));
  } catch (e) {
    console.error("Error fetching smartlink pages for sitemap:", e);
  }

  // 4. Core Static Pages
  const staticEntries: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/quiz`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/smartlink`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/portfolio`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/happy-valentine-day`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${baseUrl}/new-year`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${baseUrl}/privacy-policy`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${baseUrl}/terms`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${baseUrl}/disclaimer`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${baseUrl}/affiliate-disclosure`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];

  return [...staticEntries, ...blogEntries, ...quizEntries, ...smartlinkEntries];
}
