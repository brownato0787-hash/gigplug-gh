"use client";
import { useState } from "react";
import { supabase } from "../lib/supabase";
import { useRouter } from "next/navigation";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  async function signUp() {
    const { error } = await supabase.auth.signUp({ email, password });
    if (error) alert(error.message);
    else alert("Account created. Now click Login.");
  }

  async function signIn() {
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) alert(error.message);
    else router.push("/post-gig");
  }

  return (
    <main className="min-h-screen bg-zinc-950 text-white p-6">
      <div className="max-w-md mx-auto mt-20">
        <h1 className="text-3xl font-bold mb-6">Login to GigPlug</h1>
        <input className="w-full p-3 mb-3 rounded-xl bg-zinc-900" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <input type="password" className="w-full p-3 mb-4 rounded-xl bg-zinc-900" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
        <button onClick={signIn} className="w-full bg-green-500 text-black font-bold py-3 rounded-xl mb-3">Login</button>
        <button onClick={signUp} className="w-full bg-zinc-800 font-bold py-3 rounded-xl">Create Account</button>
      </div>
    </main>
  );
}