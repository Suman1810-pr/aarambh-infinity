"use client";

import Header from "./components/layout/Header";
import Hero from "./components/home/Hero";
import ValueProposition from "./components/home/ValueProposition";

export default function Home() {
  return (
    <main className="min-h-screen bg-white font-sans antialiased">
      <Header />
      <Hero />
      <ValueProposition />

      <section className="relative min-h-screen overflow-hidden bg-white"></section>
    </main>
  );
}
