"use client";

import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

type Gig = {
  id: number;
  instrument: string;
  program: string;
  location: string;
  budget: number;
  phone: string;
  date: string;
};

export default function Gigs() {
  const [gigs, setGigs] = useState<Gig[]>([]);

  useEffect(() => {
    async function load() {
      const { data, error } = await supabase
        .from("gigs")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) alert(error.message);
      else setGigs(data || []);
    }
    load();
  }, []);
  
async function deleteGig(id: number) {
  if (!confirm("Delete this gig?")) return;

  const { error } = await supabase
    .from("gigs")
    .delete()
    .eq("id", id);

  if (error) alert(error.message);
  else setGigs(gigs.filter((g) => g.id !== id));
}

  return (
    <main className="min-h-screen bg-black text-white p-6">
      <a href="/" className="text-yellow-400 font-bold">← GigPlug GH</a>
      <h1 className="text-4xl font-bold mt-10">Find a Gig</h1>

      {gigs.length === 0 && <p className="mt-6 text-zinc-400">No gigs yet.</p>}

      <div className="grid md:grid-cols-3 gap-4 mt-8">
        {gigs.map((gig) => (
          <div key={gig.id} className="bg-zinc-900 p-5 rounded-2xl">
            <h2 className="text-2xl font-bold text-yellow-400">{gig.instrument}</h2>
            <p className="mt-2">{gig.program}</p>
            <p>📍 {gig.location}</p>
            <p>📅 {gig.date}</p>
            <p className="font-bold mt-2">GH₵ {gig.budget}</p>
            <a href={`https://wa.me/233${gig.phone.slice(1)}`} target="_blank" className="block text-center mt-4 bg-green-500 text-black py-2 rounded-full font-bold">
              WhatsApp
            </a>
            <button
  onClick={() => deleteGig(gig.id)}
  className="block w-full text-center mt-2 bg-red-600 text-white font-bold py-2 rounded-xl"
>
  Delete
</button>
          </div>
        ))}
      </div>
    </main>
  );
}