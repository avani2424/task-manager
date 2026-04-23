'use client';

import React from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useTask } from '@/hooks/useTasks';
import { useAppSelector, useAppDispatch } from '@/hooks/useRedux';
import { toggleApiTaskCompletion, toggleLocalTaskCompletion } from '@/store/tasksSlice';
import TaskDetailSkeleton from '@/components/TaskDetailSkeleton';
import DarkModeToggle from '@/components/DarkModeToggle';

export default function TaskDetailPage() {
  const params = useParams();
  const id = params.id as string;
  const isLocal = id.startsWith('local-');

  const { localTasks, toggledTasks } = useAppSelector((state) => state.tasks);
  const dispatch = useAppDispatch();

  // For local tasks, pull from Redux store; for API tasks use Tanstack Query
  const localTask = isLocal ? localTasks.find((t) => t.id === id) : null;
  const { data: apiTask, isLoading, isError } = useTask(isLocal ? '' : id);

  const task = isLocal ? localTask : apiTask;

  const effectiveCompleted = task
    ? isLocal
      ? task.completed
      : toggledTasks[task.id as number] !== undefined
      ? toggledTasks[task.id as number]
      : task.completed
    : false;

  function handleToggle() {
    if (!task) return;
    if (isLocal) {
      dispatch(toggleLocalTaskCompletion(task.id as string));
    } else {
      dispatch(toggleApiTaskCompletion({ id: task.id as number, currentStatus: effectiveCompleted }));
    }
  }

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-950">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-white/80 dark:bg-neutral-900/80 backdrop-blur-md border-b border-neutral-100 dark:border-neutral-800">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
          <Link
            href="/tasks"
            className="flex items-center gap-1.5 text-sm text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 transition"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
            Back
          </Link>
          <DarkModeToggle />
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
        {/* Loading state */}
        {isLoading && !isLocal && <TaskDetailSkeleton />}

        {/* Error state */}
        {isError && !isLocal && (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="w-10 h-10 rounded-full bg-red-50 dark:bg-red-900/20 flex items-center justify-center mb-3">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z" />
              </svg>
            </div>
            <p className="text-sm font-medium text-neutral-800 dark:text-neutral-200">Failed to load task</p>
            <p className="text-xs text-neutral-400 dark:text-neutral-500 mt-1">The task could not be retrieved. Please try again.</p>
            <Link href="/tasks" className="mt-4 text-sm font-medium text-neutral-900 dark:text-neutral-100 underline underline-offset-4">
              Return to tasks
            </Link>
          </div>
        )}

        {/* Local task not found */}
        {isLocal && !localTask && (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <p className="text-sm font-medium text-neutral-800 dark:text-neutral-200">Task not found</p>
            <Link href="/tasks" className="mt-4 text-sm font-medium text-neutral-900 dark:text-neutral-100 underline underline-offset-4">
              Return to tasks
            </Link>
          </div>
        )}

        {/* Task detail */}
        {task && (
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="text-xs text-neutral-400 dark:text-neutral-500 font-mono">#{task.id}</span>
              {isLocal && (
                <span className="text-xs px-1.5 py-0.5 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded font-medium">
                  Local
                </span>
              )}
            </div>

            <h1 className="text-xl sm:text-2xl font-semibold text-neutral-900 dark:text-neutral-100 leading-snug mb-6">
              {task.title}
            </h1>

            <div className="flex flex-wrap items-center gap-3 mb-8">
              <span
                className={`text-sm px-3 py-1 rounded-full font-medium ${
                  effectiveCompleted
                    ? 'bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400'
                    : 'bg-amber-50 dark:bg-amber-900/20 text-amber-700 dark:text-amber-400'
                }`}
              >
                {effectiveCompleted ? 'Completed' : 'Pending'}
              </span>
              <span className="text-sm text-neutral-400 dark:text-neutral-500">
                User {task.userId}
              </span>
            </div>

            <button
              onClick={handleToggle}
              className="flex items-center gap-2 px-4 py-2.5 text-sm font-medium border border-neutral-200 dark:border-neutral-700 rounded-lg text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition"
            >
              <span className={`w-4 h-4 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-colors ${
                effectiveCompleted
                  ? 'bg-neutral-900 dark:bg-neutral-100 border-neutral-900 dark:border-neutral-100'
                  : 'border-neutral-300 dark:border-neutral-600'
              }`}>
                {effectiveCompleted && (
                  <svg className="w-2 h-2 text-white dark:text-neutral-900" viewBox="0 0 10 10" fill="none">
                    <path d="M2 5l2.5 2.5L8 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </span>
              {effectiveCompleted ? 'Mark as Pending' : 'Mark as Completed'}
            </button>
          </div>
        )}
      </main>
    </div>
  );
}
