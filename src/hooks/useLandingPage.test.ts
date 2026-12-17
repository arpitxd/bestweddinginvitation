import { act, renderHook } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { useLandingPage } from './useLandingPage';

describe('useLandingPage hook', () => {
  it('updates active demo URL when guest name or template changes', () => {
    const { result } = renderHook(() => useLandingPage());

    expect(result.current.activeDemoHref).toBe(
      '/demo/royal-heritage?to=Rahul%20Sharma'
    );

    act(() => {
      result.current.setGuestPreviewName('Ananya Rao');
      result.current.setActiveDemoTemplate('ivory-minimalist');
    });

    expect(result.current.activeDemoHref).toBe(
      '/demo/ivory-minimalist?to=Ananya%20Rao'
    );
  });
});
