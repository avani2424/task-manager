import React from 'react';

export default function TaskCardSkeleton() {
  return (
    <div className="flex items-start gap-4 p-4 bg-white dark:bg-neutral-900 border border-neutral-100 dark:border-neutral-800 rounded-xl animate-pulse">
      <div className="mt-0.5 w-5 h-5 rounded-full bg-neutral-200 dark:bg-neutral-700 flex-shrink-0" />
      <div className="flex-1 space-y-2">
        <div className="h-3.5 bg-neutral-200 dark:bg-neutral-700 rounded w-3/4" />
        <div className="h-3 bg-neutral-100 dark:bg-neutral-800 rounded w-1/4" />
      </div>
      <div className="h-6 w-20 bg-neutral-100 dark:bg-neutral-800 rounded-full flex-shrink-0" />
    </div>
  );
}
