import { renderHook, act } from '@testing-library/react';
import { useDebounce } from '@/hooks/useDebounce';

jest.useFakeTimers();

describe('useDebounce', () => {
  it('returns the initial value immediately', () => {
    const { result } = renderHook(() => useDebounce('hello', 300));
    expect(result.current).toBe('hello');
  });

  it('does not update value before the delay has elapsed', () => {
    const { result, rerender } = renderHook(({ value }) => useDebounce(value, 300), {
      initialProps: { value: 'hello' },
    });

    rerender({ value: 'world' });
    act(() => { jest.advanceTimersByTime(200); });
    expect(result.current).toBe('hello');
  });

  it('updates value after the delay has elapsed', () => {
    const { result, rerender } = renderHook(({ value }) => useDebounce(value, 300), {
      initialProps: { value: 'hello' },
    });

    rerender({ value: 'world' });
    act(() => { jest.advanceTimersByTime(300); });
    expect(result.current).toBe('world');
  });

  it('resets the timer when value changes before delay', () => {
    const { result, rerender } = renderHook(({ value }) => useDebounce(value, 300), {
      initialProps: { value: 'hello' },
    });

    rerender({ value: 'wor' });
    act(() => { jest.advanceTimersByTime(200); });

    rerender({ value: 'world' });
    act(() => { jest.advanceTimersByTime(200); });
    // total 400ms passed but timer was reset — should still be 'hello'
    expect(result.current).toBe('hello');

    act(() => { jest.advanceTimersByTime(100); });
    expect(result.current).toBe('world');
  });
});
