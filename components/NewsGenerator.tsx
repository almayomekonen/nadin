"use client";

import { useState } from "react";

import { AiNewsItem } from "@/types/newsItem";
import NewsCard from "./NewsCard";

export default function NewsGenerator() {
  const [news, setNews] = useState<AiNewsItem[]>([]);
  const [loading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  console.log(news);

  async function handleGenerate() {
    try {
      setIsLoading(true);
      setError(null);

      const response = await fetch("/api/news", {
        method: "POST",
      });

      if (!response.ok) {
        throw new Error("Failed to fetch AI news");
      }

      const newsData = await response.json();

      // we will need to add something...
      setNews(newsData.items);
    } catch (error: any) {
      console.log(error);
      setError(error.message || "Something went wrong, please try again later");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <section>
      <div className="space-y-6">
        <div className="flex flex-col items-center">
          <button
            onClick={handleGenerate}
            className="inline-flex items-center justify-center bg-indigo-500 px-8 py-3 rounded-full text-sm font-medium text-white shadow-md hover:bg-indigo-400 transition-colors cursor-pointer"
          >
            {loading
              ? "Thinking about the latest AI news"
              : "Generate Latest AI news"}
          </button>
          <p className="mt-4 text-slate-400">
            Powered by openAI &#183; Result are generated.
          </p>
        </div>

        {error && (
          <p className="text-red-400 text-center text-sm">Error: {error}</p>
        )}

        {news.length > 0 && (
          <div className="grid grid-cols-3 gap-4 w-full sm:grid-cols-2">
            {news.map((item, index) => (
              <NewsCard key={index} item={item} />
            ))}
          </div>
        )}

        {!loading && !error && news.length === 0 && (
          <p className="text-md text-slate-400 text-center">
            No News yet. Click the button to generate fresh AI tech stories.
          </p>
        )}
      </div>
    </section>
  );
}
