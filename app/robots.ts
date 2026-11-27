import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/api/",
          "/quiz/teacher/",
          "/quiz/teacher",
          "/quiz/results/",
          "/quiz/results",
          "/smartlink/admin/",
          "/smartlink/admin",
          "/smartlink/dashboard/",
          "/smartlink/dashboard",
          "/smartlink/activate/",
          "/smartlink/activate",
          "/test/",
          "/test",
        ],
      },
    ],
    sitemap: "https://thinkandcode.in/sitemap.xml",
    host: "https://thinkandcode.in",
  };
}
