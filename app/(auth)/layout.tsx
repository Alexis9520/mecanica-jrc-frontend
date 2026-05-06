/**
 * Auth Layout
 * Premium login experience with JRC branding
 * Background: dark gradient with animated mesh
 */

import type { ReactNode } from 'react';

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0a0a0a]">
      {/* Animated background gradient */}
      <div
        className="absolute inset-0 opacity-40"
        style={{
          background:
            'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(220, 38, 38, 0.25) 0%, transparent 60%), ' +
            'radial-gradient(ellipse 60% 50% at 80% 100%, rgba(185, 28, 28, 0.15) 0%, transparent 50%), ' +
            'radial-gradient(ellipse 50% 40% at 10% 60%, rgba(239, 68, 68, 0.1) 0%, transparent 50%)',
        }}
      />

      {/* Subtle grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      {/* Content */}
      <div className="relative z-10 w-full max-w-md px-4 animate-fade-in-up">
        {children}
      </div>
    </div>
  );
}