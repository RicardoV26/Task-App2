import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <section id="center">
        <div className="hero">
          <img src={heroImg} className="base" width="170" height="179" alt="" />
          <img src={reactLogo} className="framework" alt="React logo" />
          <img src={viteLogo} className="vite" alt="Vite logo" />
        </div>
        <div>
          <h1>Get started</h1>
          <p>
            Edit <code>src/App.jsx</code> and save to test <code>HMR</code>
          </p>
        </div>
        <div className="flex items-center gap-4">
          <button
            type="button"
            className="counter"
            onClick={() => setCount((count) => count + 1)}
          >
            Count is {count}
          </button>

          {/* Delete Button */}
          <button
            type="button"
            onClick={() => setCount(0)}
            className="
          group flex items-center gap-2 px-5 py-2.5
          bg-red-600 hover:bg-red-500 active:bg-red-700
          text-white text-sm font-semibold tracking-wide
          rounded-lg border border-red-400/40
          shadow-md shadow-red-900/30
          transition-all duration-200 ease-out
          hover:shadow-lg hover:shadow-red-700/40 hover:-translate-y-0.5
          active:translate-y-0 active:shadow-sm
          focus-visible:outline-none focus-visible:ring-2
          focus-visible:ring-red-400 focus-visible:ring-offset-2
          focus-visible:ring-offset-[#1a1a1a]
        "
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-4 h-4 transition-transform duration-200 group-hover:scale-110"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="3 6 5 6 21 6" />
              <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
              <path d="M10 11v6M14 11v6" />
              <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
            </svg>
            Delete
          </button>
        </div>
      </section>

      {/* ... rest of your JSX unchanged ... */}
    </>
  )
}

export default App
