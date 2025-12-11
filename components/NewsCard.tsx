import { AiNewsItem } from "@/types/newsItem";

export default function NewsCard({ item }: { item: AiNewsItem }) {
  return (
    <article className="rounded-xl border-2 border-slate-800 bg-slate-900/60 p-4 mb-2 shadow-md hover:shadow-xl transition-shadow">
      <h2 className="text-[18px] font-semibold text-center text-amber-200 mb-5">
        {item.title}
      </h2>
      <div className="text-sm text-slate-400 flex flex-wrap gap-2">
        <p>{item.summary}</p>
        <span>{item.source}</span>
        <span className="text-blue-400">{item.date}</span>
      </div>
    </article>
  );
}
