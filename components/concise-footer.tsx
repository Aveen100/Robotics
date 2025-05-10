"use client"

import { Brain } from "lucide-react"

export default function ConciseFooter() {
  return (
    <footer className="w-full bg-slate-900 text-white py-8 px-4 sm:px-6 lg:px-8 border-t border-blue-500/20">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center space-x-3">
            <div className="h-8 w-8 text-blue-400">
              <Brain className="h-8 w-8" />
            </div>
            <span className="font-bold text-xl">
              <span className="text-blue-400">AI</span>Robotics
            </span>
          </div>

          <div className="flex flex-wrap justify-center gap-6">
            {["About", "Solutions", "Products", "Contact", "Privacy"].map((item) => (
              <a key={item} href="#" className="text-slate-300 hover:text-blue-400 transition-colors">
                {item}
              </a>
            ))}
          </div>

          <div className="flex space-x-4">
            {[
              {
                name: "Twitter",
                icon: (
                  <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
                ),
              },
              {
                name: "LinkedIn",
                icon: (
                  <>
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                    <rect width="4" height="12" x="2" y="9" />
                    <circle cx="4" cy="4" r="2" />
                  </>
                ),
              },
              {
                name: "GitHub",
                icon: (
                  <>
                    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                    <path d="M9 18c-4.51 2-5-2-7-2" />
                  </>
                ),
              },
            ].map((social) => (
              <a
                key={social.name}
                href="#"
                className="text-slate-400 hover:text-blue-400 transition-colors p-2 rounded-full bg-slate-800/50 hover:bg-slate-800"
              >
                <span className="sr-only">{social.name}</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  {social.icon}
                </svg>
              </a>
            ))}
          </div>
        </div>

        <div className="mt-6 pt-6 border-t border-slate-800 text-center md:text-left">
          <p className="text-slate-400 text-sm">© 2025 AIRobotics. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
