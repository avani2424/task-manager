import React from 'react';

export default function TaskDetailSkeleton() {
  return (
    <div className="animate-pulse space-y-4">
      <div className="h-4 bg-neutral-200 dark:bg-neutral-700 rounded w-1/4" />
      <div className="h-6 bg-neutral-200 dark:bg-neutral-700 rounded w-3/4" />
      <div className="flex gap-3 mt-6">
        <div className="h-8 w-24 bg-neutral-100 dark:bg-neutral-800 rounded-full" />
        <div className="h-8 w-20 bg-neutral-100 dark:bg-neutral-800 rounded-full" />
      </div>
    </div>
  );
}
