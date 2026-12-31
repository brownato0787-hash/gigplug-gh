"use client";
import { useEffect, useState } from "react";
import { supabase } from "./lib/supabase";

export default function Home() {
  const [user, setUser] = useState<any>(null);
  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => setUser(data.user));
  }, []);
  return (
    <main className="min-h-screen bg-black text-white">
      <nav className="flex justify-between items-center p-6">
        <h1 className="text-xl sm:text-2xl whitespace-nowrap font-bold text-yellow-400">GigPlug GH 🇬🇭</h1>
        <a href={user ? "/post-gig" : "/login"} className="bg-yellow-400 text-black px-4 py-2 whitespace-nowrap rounded-full font-bold">Post a Gig</a>
      </nav>

      <section className="text-center px-6 py-20">
        <p className="text-yellow-400 font-bold">FOR CHURCH • WEDDING • EVENTS</p>
        <h2 className="text-5xl md:text-7xl font-bold mt-4">
          Need a musician?<br />Find am fast.
        </h2>
        <p className="text-zinc-400 mt-6 max-w-xl mx-auto">
          Drummers, keyboardists, bassists, saxophonists and guitarists across Ghana. Post your gig, connect on WhatsApp.
        </p>

        <div className="flex justify-center gap-3 mt-10 px-4">
  <a href="/gigs" className="bg-yellow-400 text-black px-4 sm:px-8 py-3 sm:py-4 text-sm sm:text-base whitespace-nowrap rounded-full font-semibold">Browse Gigs</a>
  <a href={user ? "/post-gig" : "/login"} className="border border-zinc-700 px-4 sm:px-8 py-3 sm:py-4 text-sm sm:text-base whitespace-nowrap rounded-full font-semibold">Post a Gig</a></div>
      </section>

      <section className="grid md:grid-cols-3 gap-4 px-6 pb-20 max-w-5xl mx-auto">
        <div className="bg-zinc-900 p-6 rounded-2xl"><h3 className="text-3xl">🥁</h3><p className="font-bold mt-3">Post in 1 minute</p><p className="text-zinc-400">Instrument, location, budget, date.</p></div>
        <div className="bg-zinc-900 p-6 rounded-2xl"><h3 className="text-3xl">📍</h3><p className="font-bold mt-3">Ghana locations</p><p className="text-zinc-400">Accra, Kumasi, Takoradi and more.</p></div>
        <div className="bg-zinc-900 p-6 rounded-2xl"><h3 className="text-3xl">💬</h3><p className="font-bold mt-3">WhatsApp direct</p><p className="text-zinc-400">No middleman. Talk, agree, play.</p></div>
      </section>
    </main>
  );
}