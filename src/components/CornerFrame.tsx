import React from "react";

interface CornerFrameProps {
  children: React.ReactNode;
  className?: string;
  active?: boolean;
}

/**
 * Architectural 4-corner bracket frame (┌ ┐ └ ┘) inspired by Elvara's editorial cards.
 */
export function CornerFrame({
  children,
  className = "",
  active = false,
}: CornerFrameProps) {
  const bracketColor = active
    ? "border-[#ff5900]"
    : "border-white/35 group-hover:border-white/80";

  return (
    <div
      className={`group relative border border-white/10 bg-[#121212]/70 transition-colors duration-300 ${className}`}
    >
      {/* Top-left bracket */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -top-px -left-px h-3 w-3 border-t border-l transition-colors duration-300 ${bracketColor}`}
      />
      {/* Top-right bracket */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -top-px -right-px h-3 w-3 border-t border-r transition-colors duration-300 ${bracketColor}`}
      />
      {/* Bottom-left bracket */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -bottom-px -left-px h-3 w-3 border-b border-l transition-colors duration-300 ${bracketColor}`}
      />
      {/* Bottom-right bracket */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -bottom-px -right-px h-3 w-3 border-b border-r transition-colors duration-300 ${bracketColor}`}
      />
      {children}
    </div>
  );
}
