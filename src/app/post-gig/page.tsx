"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "../lib/supabase";

export default function PostGig() {
  const router = useRouter();
  const [instrument, setInstrument] = useState("Drummer");
  const [program, setProgram] = useState("");
  const [location, setLocation] = useState("");
  const [budget, setBudget] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [editId, setEditId] = useState<string | null>(null);

useEffect(() => {
  const id = new URLSearchParams(window.location.search).get("id");
  if (!id) return;
  setEditId(id);
  supabase.from("gigs").select("*").eq("id", id).single().then(({ data }) => {
    if (!data) return;
    setInstrument(data.instrument);
    setProgram(data.program);
    setLocation(data.location);
    setBudget(String(data.budget));
    setPhone(data.phone);
    setDate(data.date);
  });
}, []);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const { data: { user } } = await supabase.auth.getUser();
if (!user) {
  router.push("/login");
  return;
}

   const gigData = {
  instrument,
  program,
  location,
  budget: Number(budget),
  phone,
  date,
};

const { error } = editId
  ? await supabase.from("gigs").update(gigData).eq("id", editId)
  : await supabase.from("gigs").insert({ ...gigData, user_id: user.id });

    if (error) {
      alert(error.message);
      return;
    }

    router.push("/gigs");
  }

  return (
    <main className="min-h-screen bg-black text-white p-6">
      <a href="/" className="text-yellow-400 font-bold">← GigPlug GH</a>
      <h1 className="text-4xl font-bold mt-10">{editId ? "Edit Gig" : "Post a Gig"}</h1>

      <form onSubmit={submit} className="mt-8 max-w-md space-y-4">
        <select value={instrument} onChange={(e) => setInstrument(e.target.value)} className="w-full p-3 rounded-xl bg-zinc-900">
          <option>Drummer</option>
          <option>Keyboardist</option>
          <option>Bassist</option>
          <option>Saxophonist</option>
          <option>Guitarist</option>
        </select>

        <input required placeholder="Program e.g. Wedding" value={program} onChange={(e) => setProgram(e.target.value)} className="w-full p-3 rounded-xl bg-zinc-900" />
        <input required placeholder="Location e.g. East Legon" value={location} onChange={(e) => setLocation(e.target.value)} className="w-full p-3 rounded-xl bg-zinc-900" />
        <input required type="number" placeholder="Budget GH₵" value={budget} onChange={(e) => setBudget(e.target.value)} className="w-full p-3 rounded-xl bg-zinc-900" />
        <input required placeholder="WhatsApp e.g. 0241234567" value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full p-3 rounded-xl bg-zinc-900" />
        <input required type="date" value={date} onChange={(e) => setDate(e.target.value)} className="w-full p-3 rounded-xl bg-zinc-900" />

        <button className="w-full bg-yellow-400 text-black py-3 rounded-full font-bold">
          {editId ? "Save Changes" : "Post Gig"}
        </button>
      </form>
    </main>
  );
}