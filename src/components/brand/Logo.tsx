"use client";

import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  showWordmark?: boolean;
  size?: number;
  onClick?: () => void;
}

export function Logo({ className, showWordmark = true, size = 36, onClick }: LogoProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn("group inline-flex items-center gap-2.5 outline-none", className)}
      aria-label="Patapo AI home"
    >
      <span
        className="relative inline-block transition-transform duration-500 group-hover:scale-105"
        style={{ width: size, height: size }}
      >
        <img
          src="/logo.svg"
          alt=""
          aria-hidden="true"
          width={size}
          height={size}
          className="block"
        />
        <span className="absolute inset-0 -z-10 rounded-full opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-60 bg-[radial-gradient(circle,rgba(34,211,238,0.6),transparent_70%)]" />
      </span>
      {showWordmark && (
        <span className="flex flex-col items-start leading-none">
          <span className="font-display text-[17px] font-bold tracking-tight text-foreground">
            Patapo<span className="text-gradient-cyan"> AI</span>
          </span>
          <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
            Manufacturing Intelligence
          </span>
        </span>
      )}
    </button>
  );
}
