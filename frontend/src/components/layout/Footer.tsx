"use client";
import { Brain } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative border-t border-white/5 mt-20">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#06d6a0]/30 to-transparent" />
      <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <Brain className="w-5 h-5 text-[#06d6a0]" />
            <span className="text-sm text-gradient font-semibold">AI in Sanskrit & Pāṇini&apos;s Grammar</span>
          </div>
          <p className="text-xs text-white/30 text-center">
            वाक्यं रसात्मकं काव्यम् — &quot;Poetry is language infused with essence&quot;
          </p>
          <p className="text-xs text-white/40">
            Research & Visualization Platform © {new Date().getFullYear()}
          </p>
        </div>
      </div>
    </footer>
  );
}
