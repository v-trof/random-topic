import { topics } from './topics';

export function App() {
  // Select 3 random topics once on load
  const randomTopics = [...topics]
    .sort(() => 0.5 - Math.random())
    .slice(0, 3);

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 flex flex-col items-center justify-center p-6 font-sans">
      <div className="max-w-2xl w-full space-y-12">
        <header className="text-center space-y-4">
          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl uppercase tracking-widest">
            1 minute talks
          </h1>
          <p className="text-neutral-400 text-lg font-medium">
            3 topics for today
          </p>
        </header>

        <main className="grid gap-6">
          {randomTopics.map((topic, index) => (
            <div
              key={index}
              className="group relative p-8 rounded-2xl bg-neutral-900 border border-neutral-800 hover:border-neutral-700 transition-all duration-300 shadow-2xl"
            >
              <div className="absolute -top-3 -left-3 w-8 h-8 rounded-full bg-white text-black flex items-center justify-center font-bold text-sm shadow-lg">
                {index + 1}
              </div>
              <p className="text-xl sm:text-2xl font-medium leading-relaxed text-neutral-200 group-hover:text-white transition-colors">
                {topic}
              </p>
            </div>
          ))}
        </main>

        <footer className="text-center pt-8">
          <button
            onClick={() => window.location.reload()}
            className="px-6 py-3 rounded-full bg-white text-black font-semibold hover:bg-neutral-200 transition-colors shadow-lg active:scale-95"
          >
            Refresh for New Topics
          </button>
        </footer>
      </div>
    </div>
  );
}
