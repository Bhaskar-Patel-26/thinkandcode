import Link from "next/link";

interface BlogCardProps {
  title: string;
  excerpt: string;
  date: string;
  to: string;
}

const BlogCard = ({ title, excerpt, date, to }: BlogCardProps) => {
  return (
    <Link
      href={to}
      className="group block border-t-2 border-slate-800/80 hover:border-indigo-500 pt-6 pb-4 px-2 transition-all duration-300 font-sans cursor-pointer"
    >
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-mono font-semibold text-indigo-400 uppercase tracking-widest">
          Article
        </span>
        <span className="text-slate-500 text-xs font-mono">{date}</span>
      </div>
      <h3 className="text-xl font-bold text-white mb-3 group-hover:text-indigo-300 transition-colors leading-snug">
        {title}
      </h3>
      <p className="text-slate-400 text-sm leading-relaxed mb-4">{excerpt}</p>
      <div className="flex items-center gap-2 text-indigo-400 font-bold text-sm group-hover:text-indigo-300 transition-colors">
        <span>Read Article</span>
        <span className="group-hover:translate-x-1.5 transition-transform duration-200">→</span>
      </div>
    </Link>
  );
};

export default BlogCard;

