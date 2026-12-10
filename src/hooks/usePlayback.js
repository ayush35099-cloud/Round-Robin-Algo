import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  deriveProcessStates,
  getSegmentDelayMs,
} from '../utils/playbackHelpers.js';

/**
 * Manages interactive playback of an already-computed Round Robin timeline.
 * Automatically resets when the simulation result changes or becomes invalid.
 */
export function usePlayback(result) {
  const timeline = useMemo(
    () => (result && Array.isArray(result.timeline) ? result.timeline : []),
    [result],
  );
  const processResults = useMemo(
    () =>
      result && Array.isArray(result.processResults)
        ? result.processResults
        : [],
    [result],
  );
  const hasTimeline = timeline.length > 0;

  const [state, setState] = useState(() => ({
    boundResult: result,
    currentSegmentIndex: -1,
    playbackStatus: 'Ready',
  }));
  const [playbackSpeed, setPlaybackSpeed] = useState(1);

  const isStale = state.boundResult !== result;
  const currentSegmentIndex = isStale ? -1 : state.currentSegmentIndex;
  const playbackStatus = isStale ? 'Ready' : state.playbackStatus;
  const isPlaying = hasTimeline && playbackStatus === 'Playing';

  useEffect(() => {
    if (!isPlaying || !hasTimeline) {
      return undefined;
    }

    const activeIndex = currentSegmentIndex < 0 ? 0 : currentSegmentIndex;
    const segment = timeline[activeIndex];
    if (!segment) {
      return undefined;
    }

    const delay = getSegmentDelayMs(segment.duration, playbackSpeed);
    const timerId = window.setTimeout(() => {
      setState((prev) => {
        if (prev.boundResult !== result || prev.playbackStatus !== 'Playing') {
          return prev;
        }
        if (prev.currentSegmentIndex < timeline.length - 1) {
          return {
            ...prev,
            currentSegmentIndex: prev.currentSegmentIndex + 1,
          };
        }
        return {
          ...prev,
          playbackStatus: 'Completed',
        };
      });
    }, delay);

    return () => {
      window.clearTimeout(timerId);
    };
  }, [currentSegmentIndex, hasTimeline, isPlaying, playbackSpeed, result, timeline]);

  const play = useCallback(() => {
    if (!hasTimeline) {
      return;
    }
    setState((prev) => {
      const stale = prev.boundResult !== result;
      const idx = stale ? -1 : prev.currentSegmentIndex;
      const status = stale ? 'Ready' : prev.playbackStatus;

      if (status === 'Completed' || idx < 0) {
        return {
          boundResult: result,
          currentSegmentIndex: 0,
          playbackStatus: 'Playing',
        };
      }

      return {
        boundResult: result,
        currentSegmentIndex: idx,
        playbackStatus: 'Playing',
      };
    });
  }, [hasTimeline, result]);

  const pause = useCallback(() => {
    setState((prev) => {
      if (prev.boundResult !== result || prev.playbackStatus !== 'Playing') {
        return prev;
      }
      return {
        ...prev,
        playbackStatus: 'Paused',
      };
    });
  }, [result]);

  const reset = useCallback(() => {
    setState({
      boundResult: result,
      currentSegmentIndex: -1,
      playbackStatus: 'Ready',
    });
  }, [result]);

  const stepForward = useCallback(() => {
    if (!hasTimeline) {
      return;
    }
    setState((prev) => {
      const stale = prev.boundResult !== result;
      const idx = stale ? -1 : prev.currentSegmentIndex;
      if (idx >= timeline.length - 1) {
        return {
          boundResult: result,
          currentSegmentIndex: timeline.length - 1,
          playbackStatus:
            !stale && prev.playbackStatus === 'Completed'
              ? 'Completed'
              : 'Paused',
        };
      }
      return {
        boundResult: result,
        currentSegmentIndex: idx + 1,
        playbackStatus: 'Paused',
      };
    });
  }, [hasTimeline, result, timeline.length]);

  const stepBackward = useCallback(() => {
    if (!hasTimeline) {
      return;
    }
    setState((prev) => {
      const stale = prev.boundResult !== result;
      const idx = stale ? -1 : prev.currentSegmentIndex;
      if (idx <= 0) {
        return {
          boundResult: result,
          currentSegmentIndex: -1,
          playbackStatus: 'Ready',
        };
      }
      return {
        boundResult: result,
        currentSegmentIndex: idx - 1,
        playbackStatus: 'Paused',
      };
    });
  }, [hasTimeline, result]);

  const activeSegment =
    currentSegmentIndex >= 0 && timeline[currentSegmentIndex]
      ? timeline[currentSegmentIndex]
      : null;

  const currentTime = activeSegment ? activeSegment.endTime : 0;

  const processStates = useMemo(
    () =>
      deriveProcessStates(
        processResults,
        timeline,
        currentSegmentIndex,
        playbackStatus,
      ),
    [currentSegmentIndex, playbackStatus, processResults, timeline],
  );

  const canStepBackward = hasTimeline && currentSegmentIndex >= 0;
  const canStepForward =
    hasTimeline && currentSegmentIndex < timeline.length - 1;

  return {
    currentSegmentIndex,
    currentTime,
    isPlaying,
    playbackSpeed,
    playbackStatus,
    activeSegment,
    processStates,
    canStepBackward,
    canStepForward,
    play,
    pause,
    reset,
    stepForward,
    stepBackward,
    setPlaybackSpeed,
  };
}
