import React from 'react';

export const MistletoeHearthLogo: React.FC = () => {
  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#0F3526] via-[#184E3A] to-[#9E2A2B] flex items-center justify-center shadow-md ring-1 ring-[#D4A843]/40 shrink-0">
        <svg viewBox="0 0 48 48" fill="none" className="w-6 h-6" aria-hidden="true">
          {/* Ramas de muérdago */}
          <path
            d="M24 26C24 20 19 15.5 10.5 16.5C13.5 22 19 25 24 26Z"
            fill="#6EE7B7"
          />
          <path
            d="M24 26C24 20 29 15.5 37.5 16.5C34.5 22 29 25 24 26Z"
            fill="#34D399"
          />
          <path d="M24 25V32" stroke="#166534" strokeWidth="1.6" strokeLinecap="round" />
          {/* Bayas rojas */}
          <circle cx="15.5" cy="21" r="2.4" fill="#EF4444" />
          <circle cx="32.5" cy="21" r="2.4" fill="#DC2626" />
          <circle cx="15.5" cy="21" r="0.9" fill="#FCA5A5" />
          <circle cx="32.5" cy="21" r="0.9" fill="#FECACA" />
          {/* Chimenea con fuego */}
          <path
            d="M14 40V33C14 32 15 31.5 16 31.5H32C33 31.5 34 32 34 33V40"
            stroke="#FDE68A"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M24 39C21.5 39 20 37.3 20 35.2C20 33 22 31.5 22.6 29.5C23.5 31 24.5 31.3 25 30C26.5 31.3 28 33 28 35.2C28 37.3 26.5 39 24 39Z"
            fill="#F59E0B"
          />
          <path
            d="M24 37.4C22.9 37.4 22.2 36.5 22.2 35.5C22.2 34.4 23.1 33.7 23.5 32.6C24.1 33.5 25.8 34.4 25.8 35.5C25.8 36.5 25.1 37.4 24 37.4Z"
            fill="#FCD34D"
          />
          {/* Copos de nieve */}
          <g stroke="#BAE6FD" strokeWidth="1.4" strokeLinecap="round">
            <path d="M8 8v4M6 10h4M6.8 8.8l2.4 2.4M9.2 8.8l-2.4 2.4" />
            <path d="M40 7v4M38 9h4M38.8 7.8l2.4 2.4M41.2 7.8l-2.4 2.4" />
          </g>
        </svg>
      </div>
      <span className="font-serif-title text-xl sm:text-2xl font-bold tracking-tight text-[#184E3A] dark:text-[#E8D5A3] whitespace-nowrap">
        Mistletoe Hearth
      </span>
    </div>
  );
};
