"use client"

import { useState, useEffect } from "react"

export default function Page() {
  const [screen, setScreen] = useState<"setup" | "focus">("setup")
  const [task, setTask] = useState("")
  const [duration, setDuration] = useState(25)
  const [timeLeft, setTimeLeft] = useState(0)

  useEffect(() => {
    if (screen !== "focus") return
    if (timeLeft <= 0) return
    const interval = setInterval(() => {
      setTimeLeft((prev) => prev - 1)
    }, 1000)
    return () => clearInterval(interval)
  }, [screen, timeLeft])

  return (
    <main>
      {screen === "setup" ? (
        <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center gap-6">
          <h1 className="text-4xl font-bold tracking-tight">Dev Discipline</h1>
          <p className="text-gray-400">Lock in. One task. No escape.</p>
          <input
            type="text"
            placeholder="What are you working on?"
            value={task}
            onChange={(e) => setTask(e.target.value)}
            className="bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 w-80 text-white outline-none focus:border-blue-500"
          />
          <div className="flex items-center gap-4">
            <label className="text-gray-400">Duration (mins)</label>
            <input
              type="number"
              value={duration}
              onChange={(e) => setDuration(Number(e.target.value))}
              className="bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 w-24 text-white outline-none focus:border-blue-500"
            />
          </div>
          <button
            onClick={() => {
              setTimeLeft(duration * 60)
              setScreen("focus")
              document.documentElement.requestFullscreen()
            }}
            className="bg-blue-600 hover:bg-blue-700 px-8 py-3 rounded-lg font-semibold text-lg transition"
          >
            Lock In
          </button>
        </div>
      ) : (
        <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center gap-8 relative">
          <div className="absolute inset-0 bg-blue-950 opacity-20 pointer-events-none" />
          {timeLeft === 0 ? (
            <div className="flex flex-col items-center gap-4">
              <h1 className="text-5xl font-bold text-green-400">Session Complete</h1>
              <p className="text-gray-400">You stayed locked in. Good.</p>
              <button
                onClick={() => setScreen("setup")}
                className="mt-4 bg-gray-800 px-6 py-3 rounded-lg hover:bg-gray-700"
              >
                New Session
              </button>
            </div>
          ) : (
            <>
              <p className="text-gray-400 uppercase tracking-widest text-sm">Locked In</p>
              <h1 className="text-5xl font-bold">{task}</h1>
              <div className="text-8xl font-mono font-bold text-blue-400">
                {String(Math.floor(timeLeft / 60)).padStart(2, "0")}:
                {String(timeLeft % 60).padStart(2, "0")}
              </div>
              <p className="text-gray-600 text-sm">No escape. Finish your task.</p>
            </>
          )}
        </div>
      )}
    </main>
  )
}