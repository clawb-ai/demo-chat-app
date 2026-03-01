import { useEffect, useMemo, useState } from "react";

const users = [
  { id: 1, name: "Ava Carter", status: "online" },
  { id: 2, name: "Liam Brooks", status: "online" },
  { id: 3, name: "Noah Park", status: "away" },
  { id: 4, name: "Maya Chen", status: "offline" },
];

const sampleMessages = [
  "Just pushed the new landing page update ??",
  "Anyone free for a quick design review?",
  "Client loved the new analytics widgets!",
  "Reminder: standup in 10 minutes.",
  "We should add a dark mode toggle on mobile.",
  "New lead came in from the agency site!",
  "Let’s ship the fixes before lunch.",
];

const formatTime = (date = new Date()) =>
  date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

export default function App() {
  const [messages, setMessages] = useState([
    {
      id: 1,
      author: "Ava Carter",
      text: "Morning team! Ready to build something awesome?",
      time: formatTime(),
    },
    {
      id: 2,
      author: "You",
      text: "Absolutely. Let’s keep momentum rolling.",
      time: formatTime(),
    },
  ]);

  const rotatingMessages = useMemo(
    () => sampleMessages.map((text, index) => ({
      id: index + 10,
      author: users[index % users.length].name,
      text,
    })),
    []
  );

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now(),
          author: rotatingMessages[index].author,
          text: rotatingMessages[index].text,
          time: formatTime(),
        },
      ]);
      index = (index + 1) % rotatingMessages.length;
    }, 3500);

    return () => clearInterval(interval);
  }, [rotatingMessages]);

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100">
      <header className="border-b border-gray-800 px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-emerald-400">Realtime Chat</h1>
            <p className="text-sm text-gray-400">Built by Clawb Agency</p>
          </div>
          <div className="flex items-center gap-3 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-2 text-sm text-emerald-300">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            Live updates enabled
          </div>
        </div>
      </header>

      <main className="grid gap-0 md:grid-cols-[280px_1fr]">
        <aside className="border-r border-gray-800 px-6 py-6">
          <h2 className="text-sm font-semibold uppercase tracking-widest text-gray-500">Active Teammates</h2>
          <ul className="mt-6 space-y-4">
            {users.map((user) => (
              <li key={user.id} className="flex items-center justify-between rounded-lg border border-gray-800 bg-gray-900/40 px-4 py-3">
                <div>
                  <p className="font-medium text-gray-100">{user.name}</p>
                  <p className="text-xs text-gray-400">Product Squad</p>
                </div>
                <span
                  className={`h-2.5 w-2.5 rounded-full ${
                    user.status === "online"
                      ? "bg-emerald-400"
                      : user.status === "away"
                      ? "bg-amber-400"
                      : "bg-gray-500"
                  }`}
                />
              </li>
            ))}
          </ul>
        </aside>

        <section className="flex flex-col px-6 py-6">
          <div className="flex-1 space-y-4 overflow-y-auto rounded-2xl border border-gray-800 bg-gray-900/40 p-6">
            {messages.map((message) => {
              const isYou = message.author === "You";
              return (
                <div
                  key={message.id}
                  className={`flex ${isYou ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[75%] rounded-2xl px-4 py-3 text-sm shadow-lg ${
                      isYou
                        ? "bg-emerald-500 text-gray-950"
                        : "bg-gray-800 text-gray-100"
                    }`}
                  >
                    {!isYou && (
                      <p className="mb-1 text-xs font-semibold text-emerald-300">
                        {message.author}
                      </p>
                    )}
                    <p>{message.text}</p>
                    <p className={`mt-2 text-[11px] ${isYou ? "text-gray-800" : "text-gray-400"}`}>
                      {message.time}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-6 rounded-2xl border border-gray-800 bg-gray-900/60 p-4">
            <div className="flex items-center gap-3">
              <input
                type="text"
                placeholder="Type a message..."
                className="flex-1 bg-transparent text-sm text-gray-200 placeholder:text-gray-500 focus:outline-none"
              />
              <button className="rounded-full bg-emerald-500 px-4 py-2 text-sm font-semibold text-gray-950 shadow-lg shadow-emerald-500/30">
                Send
              </button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
