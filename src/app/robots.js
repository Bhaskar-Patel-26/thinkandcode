export default function robots() {
    return {
      rules: [
        {
          userAgent: "*",
          allow: "/",
        },
      ],
      sitemap: "https://thinkandcode.in/sitemap.xml",
    };
  }
  