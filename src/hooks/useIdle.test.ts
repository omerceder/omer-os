import { act, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { useIdle } from './useIdle';

describe('useIdle', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });
  afterEach(() => {
    vi.useRealTimers();
  });

  it('fires after the timeout with no activity', () => {
    const onIdle = vi.fn();
    renderHook(() => {
      useIdle(onIdle, 1000);
    });
    act(() => {
      vi.advanceTimersByTime(999);
    });
    expect(onIdle).not.toHaveBeenCalled();
    act(() => {
      vi.advanceTimersByTime(1);
    });
    expect(onIdle).toHaveBeenCalledOnce();
  });

  it('restarts the wait on activity', () => {
    const onIdle = vi.fn();
    renderHook(() => {
      useIdle(onIdle, 1000);
    });
    act(() => {
      vi.advanceTimersByTime(800);
      window.dispatchEvent(new Event('keydown'));
      vi.advanceTimersByTime(800);
    });
    expect(onIdle).not.toHaveBeenCalled();
    act(() => {
      vi.advanceTimersByTime(200);
    });
    expect(onIdle).toHaveBeenCalledOnce();
  });

  it('does nothing when turned off', () => {
    const onIdle = vi.fn();
    renderHook(() => {
      useIdle(onIdle, null);
    });
    act(() => {
      vi.advanceTimersByTime(60_000);
    });
    expect(onIdle).not.toHaveBeenCalled();
  });
});
