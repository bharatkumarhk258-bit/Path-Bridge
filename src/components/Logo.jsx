import React from 'react';

export function Logo({ size = 'md', dark = true }) {
  const iconSize = size === 'sm' ? 'h-7 w-7' : size === 'lg' ? 'h-10 w-10' : 'h-8 w-8';
  const textSize = size === 'sm' ? 'text-base' : size === 'lg' ? 'text-2xl' : 'text-lg';

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <span
        className={`${iconSize} rounded-lg bg-[#1D2951] text-[#F5F5F5] flex items-center justify-center border border-[#56648C]`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.2">
          <path d="M4 17c3.5-6 12.5-6 16 0" strokeLinecap="round" />
          <path d="M7 17v-3.5M12 12.5V8M17 17v-3.5" strokeLinecap="round" />
          <circle cx="12" cy="6" r="1.5" fill="#34D399" stroke="none" />
        </svg>
      </span>
      <span
        className={`${textSize} font-bold tracking-tight ${
          dark ? 'text-[#F5F5F5]' : 'text-[#F5F5F5]'
        }`}
        style={{ fontFamily: 'Manrope, Inter, sans-serif' }}
      >
        Path<span className="text-[#3B82F6]">Bridge</span>
      </span>
    </span>
  );
}
