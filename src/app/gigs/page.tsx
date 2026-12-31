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
  user_id: string;
};

export default function Gigs() {
  const [currentUserId, setCurrentUserId] = useState<string | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [mineOnly, setMineOnly] = useState(false);
  const [search, setSearch] = useState("");
  const [gigs, setGigs] = useState<Gig[]>([]);

  useEffect(() => {
    async function load() {
      const { data: { user } } = await supabase.auth.getUser();
setCurrentUserId(user?.id ?? null);
setIsAdmin(user?.email === "brownato0787@gmail.com"); 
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
const filteredGigs = gigs.filter((gig) => {
  const q = search.toLowerCase();
  const matchesSearch =
    gig.instrument.toLowerCase().includes(q) ||
    gig.location.toLowerCase().includes(q) ||
    gig.program.toLowerCase().includes(q);
  return matchesSearch && (!mineOnly || gig.user_id === currentUserId);
});
  return (
    <main className="min-h-screen bg-black text-white p-6">
      <a href="/" className="text-yellow-400 font-bold">← GigPlug GH</a>
      <h1 className="text-4xl font-bold mt-10">Find a Gig</h1>

    {filteredGigs.length === 0 && <p className="mt-6 text-zinc-400">No gigs found. Try another search.</p>}

      <input
  value={search}
  onChange={(e) => setSearch(e.target.value)}
  placeholder="Search instrument or location..."
  className="mt-6 w-full p-3 rounded-xl bg-zinc-900 border border-zinc-700"
/>
      <label className="mt-6 flex items-center gap-2">
  <input
    type="checkbox"
    checked={mineOnly}
    onChange={(e) => setMineOnly(e.target.checked)}
  />
  My gigs only
</label>

      <div className="grid md:grid-cols-3 gap-4 mt-8">

 {filteredGigs.map((gig) => (
          <div key={gig.id} className="bg-zinc-900 p-5 rounded-2xl">
            <h2 className="text-2xl font-bold text-yellow-400">{gig.instrument}</h2>
            <p className="mt-2">{gig.program}</p>
            <p>📍 {gig.location}</p>
            <p>📅 {gig.date}</p>
            <p className="font-bold mt-2">GH₵ {gig.budget}</p>
            <a href={`https://wa.me/233${gig.phone.slice(1)}?text=${encodeURIComponent(`Hello, I saw your ${gig.instrument} gig at ${gig.location} on GigPlug. Is it still available?`)}`} target="_blank" className="block text-center mt-3 bg-green-600 text-white font-bold py-2 rounded-xl">
              WhatsApp
            </a>
            {(currentUserId === gig.user_id || isAdmin) && (
              <>
            <button
  onClick={() => deleteGig(gig.id)}
  className="block w-full text-center mt-2 bg-red-600 text-white font-bold py-2 rounded-xl"
>
  Delete
  
</button>
<a
  href={`/post-gig?id=${gig.id}`}
  className="block w-full text-center mt-2 bg-yellow-400 text-black font-bold py-2 rounded-xl"
>
  Edit
</a>
</>
 )}
          </div>
        ))}
      </div>
    </main>
  );
}