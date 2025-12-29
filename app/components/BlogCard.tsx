import Link from "next/link";

interface BlogCardProps {
  title: string;
  excerpt: string;
  date: string;
  to: string;
}

const BlogCard = ({ title, excerpt, date, to }: BlogCardProps) => {
  return (
    <div className="group p-8 bg-white border border-slate-200 rounded-2xl hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col h-full">
      <div className="mb-6 flex items-center justify-between">
        <span className="px-3 py-1 bg-indigo-50 text-indigo-600 text-xs font-bold rounded-lg uppercase tracking-wider">
          Article
        </span>
        <span className="text-slate-400 text-sm">{date}</span>
      </div>
      <h3 className="text-xl font-bold text-slate-900 mb-4 group-hover:text-indigo-500 transition-colors">
        {title}
      </h3>
      <p className="text-slate-600 leading-relaxed mb-6 grow">{excerpt}</p>
      <Link
        href={to}
        className="inline-flex items-center gap-1 text-slate-900 font-bold group/link bg-amber-100 px-4 py-2 rounded-lg hover:bg-amber-200 transition w-fit mt-auto"
      >
        Read More
        <span className="group-hover/link:translate-x-1 transition-transform">
          →
        </span>
      </Link>
    </div>
  );
};

export default BlogCard;
