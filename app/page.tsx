import NewsGenerator from "@/components/NewsGenerator";

export default function HomePage() {
  return (
    <main className="px-4 py-10">
      <div className="max-w-4xl mx-auto">
        <header className="mb-7 text-center">
          <h1 className="text-6xl font-semibold mb-3">
            AI Web Tech News Generator
          </h1>
          <p className="text-amber-200 text-lg mx-auto font-semibold">
            Click once, to get a list of the latest AI & web technology news
            summarize by OpenAI.
          </p>
        </header>

        <NewsGenerator />
      </div>
    </main>
  );
}
