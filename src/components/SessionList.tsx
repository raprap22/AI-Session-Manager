"use client";

import { useRouter } from "next/navigation";

interface Session {
  id: string;
  title: string;
  createdAt?: string;
}

interface Props {
  sessions: Session[];
  onCreate: () => void;
}

export default function SessionList({ sessions, onCreate }: Props) {
  const router = useRouter();

  return (
    <div className="space-y-4">
      <button
        onClick={onCreate}
        className="w-full py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
      >
        + New Session
      </button>

      {sessions.length === 0 && (
        <p className="text-gray-500 text-sm text-center">
          No sessions yet.
        </p>
      )}

      {sessions.map((session) => (
        <div
          key={session.id}
          onClick={() => router.push(`/session/${session.id}`)}
          className="p-4 border rounded-xl cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800 transition select-none"
        >
          <h3 className="font-semibold">{session.title}</h3>
          {session.createdAt && (
            <p className="text-xs text-gray-500">
              {new Date(session.createdAt).toLocaleString()}
            </p>
          )}
        </div>
      ))}
    </div>
  );
}