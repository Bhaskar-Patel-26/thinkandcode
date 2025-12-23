import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Think And Code",
  description: "Think And Code: A comprehensive coding learning platform for developers featuring in-depth tutorials, expert-written blogs, and resources to help you master programming skills and advance your career.",
  icons: {
    icon: "/logo_white.png",
  },
  keywords: ["thinkandcode", "thinkandcode.in", "ThinkAndCode", "ThinkAndCode.in", "Think And Code", "think and code", "Think N Code", "think n code", "Full Stack", "MERN", "ReactJs", "NextJS", "Coding", "Learning", "Programming", "Tutorials", "Blogs", "Resources"],
  authors: [
    {
      name: "Think and Code",
      url: "https://thinkandcode.in/",
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-slate-950 flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
