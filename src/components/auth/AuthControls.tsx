"use client";

import { useEffect, useState } from "react";
import { apiBaseUrl, apiFetch } from "@/lib/api";

type User = {
  id: string;
  email: string;
  name: string;
  picture: string | null;
};

type AuthResponse = {
  authenticated: boolean;
  user: User | null;
};

export default function AuthControls() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();

    apiFetch("/auth/me", { signal: controller.signal })
      .then(async (response) => {
        if (response.status === 401) return null;
        if (!response.ok) throw new Error("Unable to load session");

        const data = (await response.json()) as AuthResponse;
        return data.user;
      })
      .then((currentUser) => setUser(currentUser))
      .catch((error: unknown) => {
        if (error instanceof DOMException && error.name === "AbortError") return;
        setUser(null);
      })
      .finally(() => setLoading(false));

    return () => controller.abort();
  }, []);

  async function logout() {
    const response = await apiFetch("/auth/logout", { method: "POST" });
    if (response.ok) setUser(null);
  }

  if (loading) {
    return (
      <span className="px-2 py-1 text-sm text-stone-400" aria-label="Checking login">
        …
      </span>
    );
  }

  if (!user) {
    return (
      <a
        href={`${apiBaseUrl}/auth/google`}
        className="rounded-md bg-teal-700 px-3 py-1.5 text-sm font-medium text-white hover:bg-teal-800"
      >
        Sign in
      </a>
    );
  }

  return (
    <div className="flex items-center gap-2">
      {user.picture ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={user.picture}
          alt=""
          referrerPolicy="no-referrer"
          className="h-7 w-7 rounded-full"
        />
      ) : null}
      <span className="max-w-28 truncate text-sm text-stone-700" title={user.email}>
        {user.name}
      </span>
      <button
        type="button"
        onClick={logout}
        className="rounded border border-stone-300 px-2.5 py-1 text-sm text-stone-700 hover:bg-stone-100"
      >
        Logout
      </button>
    </div>
  );
}
