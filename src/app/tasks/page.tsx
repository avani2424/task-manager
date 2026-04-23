'use client';

import React, { useMemo, useState } from 'react';
import { useTasks } from '@/hooks/useTasks';
import { useDebounce } from '@/hooks/useDebounce';
import { useAppSelector } from '@/hooks/useRedux';
import { AnyTask, FilterStatus } from '@/types/task';
import TaskCard from '@/components/TaskCard';
import TaskCardSkeleton from '@/components/TaskCardSkeleton';
import SearchBar from '@/components/SearchBar';
import FilterBar from '@/components/FilterBar';
import TaskForm from '@/components/TaskForm';
import DarkModeToggle from '@/components/DarkModeToggle';

const PAGE_SIZE = 20;

export default function TasksPage() {
  const { data: apiTasks, isLoading, isError, isFetching } = useTasks();
  const { localTasks, toggledTasks } = useAppSelector((state) => state.tasks);

  const [searchRaw, setSearchRaw] = useState('');
  const [filter, setFilter] = useState<FilterStatus>('all');
  const [showForm, setShowForm] = useState(false);
  const [page, setPage] = useState(1);

  const search = useDebounce(searchRaw, 300);

  const mergedTasks = useMemo<AnyTask[]>(() => {
    const api = apiTasks ?? [];
    return [...localTasks, ...api];
  }, [apiTasks, localTasks]);

  const filteredTasks = useMemo(() => {
    return mergedTasks.filter((task) => {
      const effectiveCompleted =
        'isLocal' in task
          ? task.completed
          : toggledTasks[task.id as number] !== undefined
          ? toggledTasks[task.id as number]
          : task.completed;

      const matchesFilter =
        filter === 'all' ||
        (filter === 'completed' && effectiveCompleted) ||
        (filter === 'pending' && !effectiveCompleted);

      const matchesSearch = task.title.toLowerCase().includes(search.toLowerCase());

      return matchesFilter && matchesSearch;
    });
  }, [mergedTasks, filter, search, toggledTasks]);

  const paginatedTasks = useMemo(() => {
    return filteredTasks.slice(0, page * PAGE_SIZE);
  }, [filteredTasks, page]);

  const hasMore = paginatedTasks.length < filteredTasks.length;

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-950">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-white/80 dark:bg-neutral-900/80 backdrop-blur-md border-b border-neutral-100 dark:border-neutral-800">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
          <h1 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100 tracking-tight">
            Task Manager
          </h1>
          <div className="flex items-center gap-2">
            {isFetching && !isLoading && (
              <span className="text-xs text-neutral-400 dark:text-neutral-500">Syncing...</span>
            )}
            <DarkModeToggle />
            <button
              onClick={() => setShowForm(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-white bg-neutral-900 dark:bg-neutral-100 dark:text-neutral-900 rounded-lg hover:bg-neutral-700 dark:hover:bg-neutral-300 transition"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
              </svg>
              New Task
            </button>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-6">
        {/* Controls */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="flex-1">
            <SearchBar value={searchRaw} onChange={(v) => { setSearchRaw(v); setPage(1); }} />
          </div>
          <FilterBar active={filter} onChange={(f) => { setFilter(f); setPage(1); }} />
        </div>

        {/* Task count */}
        {!isLoading && (
          <p className="text-xs text-neutral-400 dark:text-neutral-500 mb-3">
            {filteredTasks.length} {filteredTasks.length === 1 ? 'task' : 'tasks'}
            {search && ` matching "${search}"`}
          </p>
        )}

        {/* Error state */}
        {isError && (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="w-10 h-10 rounded-full bg-red-50 dark:bg-red-900/20 flex items-center justify-center mb-3">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z" />
              </svg>
            </div>
            <p className="text-sm font-medium text-neutral-800 dark:text-neutral-200">Failed to load tasks</p>
            <p className="text-xs text-neutral-400 dark:text-neutral-500 mt-1">Check your connection and try again.</p>
          </div>
        )}

        {/* Loading skeletons */}
        {isLoading && (
          <div className="space-y-2">
            {Array.from({ length: 8 }).map((_, i) => (
              <TaskCardSkeleton key={i} />
            ))}
          </div>
        )}

        {/* Task list */}
        {!isLoading && !isError && (
          <>
            {paginatedTasks.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <p className="text-sm font-medium text-neutral-500 dark:text-neutral-400">No tasks found</p>
                <p className="text-xs text-neutral-400 dark:text-neutral-500 mt-1">
                  {search ? 'Try a different search term.' : 'Create a new task to get started.'}
                </p>
              </div>
            ) : (
              <div className="space-y-2">
                {paginatedTasks.map((task) => {
                  const isLocal = 'isLocal' in task;
                  const completedOverride = isLocal
                    ? undefined
                    : toggledTasks[task.id as number];
                  return (
                    <TaskCard
                      key={task.id}
                      task={task}
                      completedOverride={completedOverride}
                    />
                  );
                })}
              </div>
            )}

            {hasMore && (
              <div className="mt-6 flex justify-center">
                <button
                  onClick={() => setPage((p) => p + 1)}
                  className="px-5 py-2 text-sm font-medium text-neutral-700 dark:text-neutral-300 border border-neutral-200 dark:border-neutral-700 rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-800 transition"
                >
                  Load more
                </button>
              </div>
            )}
          </>
        )}
      </main>

      {/* Task form modal */}
      {showForm && <TaskForm onClose={() => setShowForm(false)} />}
    </div>
  );
}
