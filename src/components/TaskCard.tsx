'use client';

import React from 'react';
import Link from 'next/link';
import { AnyTask } from '@/types/task';
import { useAppDispatch } from '@/hooks/useRedux';
import { toggleApiTaskCompletion, toggleLocalTaskCompletion } from '@/store/tasksSlice';

interface TaskCardProps {
  task: AnyTask;
  completedOverride?: boolean;
}

export default function TaskCard({ task, completedOverride }: TaskCardProps) {
  const dispatch = useAppDispatch();
  const isLocal = 'isLocal' in task;
  const effectiveCompleted = completedOverride !== undefined ? completedOverride : task.completed;

  function handleToggle(e: React.MouseEvent) {
    e.preventDefault();
    if (isLocal) {
      dispatch(toggleLocalTaskCompletion(task.id as string));
    } else {
      dispatch(toggleApiTaskCompletion({ id: task.id as number, currentStatus: effectiveCompleted }));
    }
  }

  const taskId = task.id.toString();

  return (
    <Link href={`/tasks/${taskId}`} className="group block">
      <div className="flex items-start gap-4 p-4 bg-white dark:bg-neutral-900 border border-neutral-100 dark:border-neutral-800 rounded-xl hover:border-neutral-300 dark:hover:border-neutral-600 hover:shadow-sm transition-all">
        {/* Toggle button */}
        <button
          onClick={handleToggle}
          aria-label="Toggle completion"
          className={`mt-0.5 flex-shrink-0 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${
            effectiveCompleted
              ? 'bg-neutral-900 dark:bg-neutral-100 border-neutral-900 dark:border-neutral-100'
              : 'border-neutral-300 dark:border-neutral-600 hover:border-neutral-500'
          }`}
        >
          {effectiveCompleted && (
            <svg className="w-2.5 h-2.5 text-white dark:text-neutral-900" viewBox="0 0 10 10" fill="none">
              <path d="M2 5l2.5 2.5L8 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          )}
        </button>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <p className={`text-sm font-medium leading-snug text-neutral-800 dark:text-neutral-100 truncate ${effectiveCompleted ? 'line-through text-neutral-400 dark:text-neutral-500' : ''}`}>
            {task.title}
          </p>
          <div className="flex items-center gap-2 mt-1.5">
            <span className="text-xs text-neutral-400 dark:text-neutral-500">User {task.userId}</span>
            {isLocal && (
              <span className="text-xs px-1.5 py-0.5 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded font-medium">
                Local
              </span>
            )}
          </div>
        </div>

        {/* Status badge */}
        <span
          className={`flex-shrink-0 text-xs px-2.5 py-1 rounded-full font-medium ${
            effectiveCompleted
              ? 'bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400'
              : 'bg-amber-50 dark:bg-amber-900/20 text-amber-700 dark:text-amber-400'
          }`}
        >
          {effectiveCompleted ? 'Completed' : 'Pending'}
        </span>
      </div>
    </Link>
  );
}
