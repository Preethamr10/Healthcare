import React from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function MutationBadge({ type }: { type: string }) {
  let badgeColor = "bg-gray-100 text-gray-800";
  if (type === "Activating") {
    badgeColor = "bg-amber-100 text-amber-800 border-amber-200";
  } else if (type === "Resistance") {
    badgeColor = "bg-red-100 text-red-800 border-red-200";
  } else if (type === "Reference") {
    badgeColor = "bg-slate-100 text-slate-800 border-slate-200";
  }

  return (
    <span className={cn("inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border", badgeColor)}>
      {type}
    </span>
  );
}
