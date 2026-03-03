"use client";

import { useEffect, useState } from "react";
import SessionList from "@/components/SessionList";
import DarkModeToggle from "@/components/DarkModeToggle";

interface Session {
  id: string;
  title: string;
  createdAt: string;
}

export default function Home() {
  const [sessions, setSessions] = useState<Session[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchSessions = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/session");

      if (!res.ok) throw new Error("Failed to fetch sessions");

      const data = await res.json();
      setSessions(data);
    } catch (error) {
      console.error("Error fetching sessions:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSessions();
  }, []);

  const createSession = async () => {
    try {
      const res = await fetch("/api/session", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: `Session ${sessions.length + 1}`,
        }),
      });

      if (!res.ok) throw new Error("Failed to create session");

      const newSession = await res.json();

      setSessions((prev) => [...prev, newSession]);
    } catch (error) {
      console.error("Error creating session:", error);
    }
  };

  return (
    <main className="bg-gray-100 dark:bg-gray-900 max-w-2xl mx-auto p-6 min-h-screen">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">AI Session Manager</h1>
        <DarkModeToggle />
      </div>

      {loading ? (
        <p className="text-sm text-gray-500">Loading sessions...</p>
      ) : (
        <SessionList
          sessions={sessions}
          onCreate={createSession}
        />
      )}
    </main>
  );
}