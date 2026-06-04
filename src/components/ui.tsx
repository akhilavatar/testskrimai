import React from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Reusable Components
export function GlassCard({ className, children, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("glass-panel rounded-2xl p-4", className)} {...props}>
      {children}
    </div>
  );
}

export function NeonButton({ className, children, variant = "purple", ...props }: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "purple" | "blue" | "outline" }) {
  const base = "w-full py-3 px-6 rounded-full font-semibold transition-all duration-300 flex items-center justify-center gap-2";
  
  const variants = {
    purple: "bg-gradient-to-r from-[#B026FF] to-[#8000FF] text-white shadow-neon-purple hover:opacity-90 active:scale-95",
    blue: "bg-gradient-to-r from-[#00F0FF] to-[#00A0FF] text-black hover:opacity-90 active:scale-95",
    outline: "border border-[rgba(255,255,255,0.2)] text-white hover:bg-[rgba(255,255,255,0.05)] active:scale-95"
  };

  return (
    <button className={cn(base, variants[variant], className)} {...props}>
      {children}
    </button>
  );
}

export function AvatarWithRing({ src, size = "md", isStory = false, className }: { src: string, size?: "sm"|"md"|"lg"|"xl", isStory?: boolean, className?: string }) {
  const sizes = { sm: "w-8 h-8", md: "w-12 h-12", lg: "w-16 h-16", xl: "w-24 h-24" };
  
  return (
    <div className={cn("relative rounded-full flex items-center justify-center", sizes[size], className, isStory && "p-[2px] bg-gradient-to-tr from-[#B026FF] to-[#00F0FF]")}>
      <img src={src} alt="avatar" className="w-full h-full object-cover rounded-full border-2 border-skrim-bg" />
    </div>
  );
}
