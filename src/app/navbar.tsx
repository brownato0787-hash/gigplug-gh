"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { supabase } from "./lib/supabase";

export default function Navbar() {
  const router = useRouter();
  const [email, setEmail] = useState<string | null>(null);

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      setEmail(data.user?.email ?? null);
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setEmail(session?.user?.email ?? null);
    });

    return () => listener.subscription.unsubscribe();
  }, []);

  async function logout() {
    await supabase.auth.signOut();
    router.push("/login");
  }

  return (
    <nav className="flex items-center justify-between border-b p-4">
     <Link href="/" className="font-bold whitespace-nowrap">GigPlug GH</Link>
      <div className="flex items-center gap-3 sm:gap-4 text-sm sm:text-base whitespace-nowrap">
        <Link href="/gigs">Gigs</Link>
        <Link href={email ? "/post-gig" : "/login"}>Post a Gig</Link>
        {email ? (
          <>
            <span className="hidden sm:inline text-sm">{email}</span>
            <button onClick={logout} className="rounded bg-black px-3 py-1 text-white">
              Logout
            </button>
          </>
        ) : (
          <Link href="/login">Login</Link>
        )}
      </div>
    </nav>
  );
}