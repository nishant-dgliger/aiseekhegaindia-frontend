"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { apiFetch } from "@/lib/api";

export default function AuthCallbackPage() {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    apiFetch("/auth/me")
      .then((response) => {
        if (!response.ok) throw new Error("Session was not created");
        window.location.replace("/");
      })
      .catch(() => setFailed(true));
  }, []);

  return (
    <main className="mx-auto flex min-h-[50vh] max-w-xl items-center justify-center px-4 py-12 text-center">
      {failed ? (
        <div>
          <h1 className="text-2xl font-semibold text-stone-900">Sign-in failed</h1>
          <p className="mt-2 text-stone-600">
            The backend could not confirm your Google session.
          </p>
          <Link
            href="/"
            className="mt-5 inline-block rounded-md bg-teal-700 px-4 py-2 text-white hover:bg-teal-800"
          >
            Return home
          </Link>
        </div>
      ) : (
        <div>
          <h1 className="text-2xl font-semibold text-stone-900">Signing you in…</h1>
          <p className="mt-2 text-stone-600">Confirming your account securely.</p>
        </div>
      )}
    </main>
  );
}
