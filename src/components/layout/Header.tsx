"use client";

import { useEffect, useState, useRef } from "react";
import { Search, X } from "lucide-react";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (isSearchOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isSearchOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled ? "bg-black/90 backdrop-blur-sm py-4" : "bg-transparent py-4"
        }`}
      >
        <div className="mx-auto flex max-w-[1400px] items-center justify-between px-4 md:px-6">
          <a href="#top" className="flex items-center focus-ring">
            <img
              src="/images/logo-large.png"
              alt="Hope Church Logo"
              className="h-12 w-12 md:h-16 md:w-16 rounded-full object-contain"
            />
          </a>

          <div className="flex items-center gap-4 text-white">
            <a href="#" className="font-semibold text-[15px] tracking-wide hidden md:block hover:text-gray-200 underline decoration-1 underline-offset-[6px]">
              Hope Church Australia
            </a>
            <button 
              onClick={() => setIsSearchOpen(true)}
              className="focus-ring p-2 hover:bg-white/10 rounded-full transition-colors"
            >
              <Search size={20} strokeWidth={2} />
            </button>
          </div>
        </div>
      </header>

      {/* Search Overlay */}
      <div 
        className={`fixed inset-0 z-[60] bg-black/85 backdrop-blur-sm transition-opacity duration-300 ${
          isSearchOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="absolute top-0 right-0 p-6 md:p-8 flex items-center gap-4 text-white/40 hover:text-white/70 transition-colors cursor-pointer" onClick={() => setIsSearchOpen(false)}>
          <span className="font-semibold text-[15px] tracking-wide hidden md:block">
            Hope Church Australia
          </span>
          <button className="p-1">
            <X size={26} strokeWidth={1.5} />
          </button>
        </div>
        
        <div className="flex h-full w-full items-center justify-center px-4">
          <form className="w-full max-w-[800px]" onSubmit={(e) => { e.preventDefault(); setIsSearchOpen(false); }}>
            <input
              ref={inputRef}
              type="text"
              placeholder="Type your keywords and hit Enter..."
              className="w-full bg-transparent text-center text-2xl md:text-[40px] font-light text-white/50 placeholder:text-white/40 focus:outline-none focus:text-white transition-colors"
            />
          </form>
        </div>
      </div>
    </>
  );
}
