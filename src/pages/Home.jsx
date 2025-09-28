import React from 'react';
import AnimatedCard from '../components/AnimatedCard';

export default function Home() {
  // placeholder handlers — replace with react-router navigate or your functions
  const goVisualizer = () => {
    // example: navigate('/visualizer') if using react-router
    window.alert('You clicked: Go to Visualizer — hook this to your real route.');
  };
  const goLearnJava = () => {
    window.alert('You clicked: Learn Java — hook this to your real route.');
  };

  return (
    
    <main className="min-h-screen flex items-center justify-center px-6">
      <div className="max-w-6xl w-full">
        {/* <header className="text-center mb-12"> */}
        <header className="text-center mb-12">
  <h1 className="text-4xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 animate-gradient-x">
    Code Visualizer
  </h1>
  <p className="mt-3 text-slate-300 max-w-2xl mx-auto text-lg md:text-xl">
    🔍 Visualize code execution step-by-step and master Java with interactive lessons!
  </p>
        </header>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <AnimatedCard
            title="Go to Visualizer"
            subtitle="Step through code execution & see values in real-time."
            emoji="🧠"
            onClick={goVisualizer}
          />
          <AnimatedCard
            title="Learn Java"
            subtitle="Curated lessons with visual examples and runnable snippets."
            emoji="☕"
            onClick={goLearnJava}
          />
        </section>

        <footer className="mt-12 text-center text-sm text-slate-500">
        </footer>
      </div>
    </main>
  );
}
