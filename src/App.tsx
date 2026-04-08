/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Clock, Sun, Moon, Coffee, Sparkles, Wind } from 'lucide-react';

const INTENTIONS = [
  "Focus on the present moment.",
  "Be kind to yourself today.",
  "Progress over perfection.",
  "Breathe deeply and let go.",
  "Small steps lead to big changes.",
  "Find joy in the little things.",
  "Your potential is limitless.",
  "Stay curious and open-minded."
];

export default function App() {
  const [time, setTime] = useState(new Date());
  const [intention, setIntention] = useState("");
  const [isFocusMode, setIsFocusMode] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    setIntention(INTENTIONS[Math.floor(Math.random() * INTENTIONS.length)]);
    return () => clearInterval(timer);
  }, []);

  const hours = time.getHours();
  const greeting = hours < 12 ? "Good Morning" : hours < 18 ? "Good Afternoon" : "Good Evening";
  const Icon = hours < 6 || hours >= 20 ? Moon : hours < 12 ? Coffee : hours < 17 ? Sun : Wind;

  const formattedTime = time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });
  const formattedDate = time.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 transition-colors duration-700">
      <main className="max-w-2xl w-full text-center space-y-12">
        
        {/* Header Section */}
        <AnimatePresence mode="wait">
          {!isFocusMode && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-2"
            >
              <div className="flex items-center justify-center gap-2 text-stone-400 mb-4">
                <Icon size={18} className="animate-pulse" />
                <span className="text-xs font-medium tracking-[0.2em] uppercase">{greeting}</span>
              </div>
              <h2 className="text-stone-400 text-sm font-medium tracking-wide">
                {formattedDate}
              </h2>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Clock Section */}
        <motion.div 
          layout
          className="relative py-8"
        >
          <motion.h1 
            className="text-8xl md:text-9xl font-light tracking-tighter text-stone-800 tabular-nums"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            {formattedTime.split(':').map((part, i) => (
              <span key={i} className="inline-block">
                {part}
                {i < 2 && <span className="opacity-20 mx-1">:</span>}
              </span>
            ))}
          </motion.h1>
        </motion.div>

        {/* Intention Section */}
        <AnimatePresence mode="wait">
          {!isFocusMode && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ delay: 0.4 }}
              className="space-y-6"
            >
              <p className="font-serif italic text-2xl md:text-3xl text-stone-600 leading-relaxed px-4">
                "{intention}"
              </p>
              
              <div className="flex justify-center gap-4 pt-4">
                <button 
                  onClick={() => setIntention(INTENTIONS[Math.floor(Math.random() * INTENTIONS.length)])}
                  className="p-3 rounded-full hover:bg-stone-100 transition-colors text-stone-400 hover:text-stone-600"
                  title="New Intention"
                >
                  <Sparkles size={20} />
                </button>
                <button 
                  onClick={() => setIsFocusMode(true)}
                  className="flex items-center gap-2 px-6 py-2 rounded-full border border-stone-200 text-stone-500 hover:bg-stone-800 hover:text-white hover:border-stone-800 transition-all text-sm font-medium"
                >
                  Focus Mode
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Focus Mode Exit */}
        <AnimatePresence>
          {isFocusMode && (
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsFocusMode(false)}
              className="fixed bottom-12 left-1/2 -translate-x-1/2 px-8 py-3 rounded-full bg-stone-800 text-white text-sm font-medium hover:bg-stone-700 transition-colors shadow-xl"
            >
              Exit Focus
            </motion.button>
          )}
        </AnimatePresence>

      </main>

      {/* Footer */}
      <footer className="fixed bottom-8 text-stone-300 text-[10px] tracking-[0.3em] uppercase font-medium">
        Zen Dash &copy; {time.getFullYear()}
      </footer>
    </div>
  );
}
