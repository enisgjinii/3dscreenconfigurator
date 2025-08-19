import { useState, useCallback, useRef } from 'react';

interface TouchPoint {
  x: number;
  y: number;
}

interface TouchGestureOptions {
  minSwipeDistance?: number;
  onSwipeLeft?: () => void;
  onSwipeRight?: () => void;
  onSwipeUp?: () => void;
  onSwipeDown?: () => void;
  onTap?: () => void;
  onDoubleTap?: () => void;
  onPinch?: (scale: number) => void;
}

export const useTouchGestures = (options: TouchGestureOptions = {}) => {
  const {
    minSwipeDistance = 50,
    onSwipeLeft,
    onSwipeRight,
    onSwipeUp,
    onSwipeDown,
    onTap,
    onDoubleTap,
    onPinch,
  } = options;

  const [touchStart, setTouchStart] = useState<TouchPoint | null>(null);
  const [touchEnd, setTouchEnd] = useState<TouchPoint | null>(null);
  const [lastTap, setLastTap] = useState<number>(0);
  const [initialDistance, setInitialDistance] = useState<number>(0);

  const touchTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const getDistance = useCallback((touch1: TouchPoint, touch2: TouchPoint) => {
    return Math.sqrt(
      Math.pow(touch2.x - touch1.x, 2) + Math.pow(touch2.y - touch1.y, 2)
    );
  }, []);

  const getTouchPoint = useCallback((touch: Touch): TouchPoint => {
    return { x: touch.clientX, y: touch.clientY };
  }, []);

  const handleTouchStart = useCallback((event: React.TouchEvent) => {
    setTouchEnd(null);
    
    if (event.touches.length === 1) {
      // Single touch
      const touch = event.touches[0];
      setTouchStart(getTouchPoint(touch));
    } else if (event.touches.length === 2) {
      // Two finger touch (pinch)
      const touch1 = getTouchPoint(event.touches[0]);
      const touch2 = getTouchPoint(event.touches[1]);
      setInitialDistance(getDistance(touch1, touch2));
    }
  }, [getTouchPoint, getDistance]);

  const handleTouchMove = useCallback((event: React.TouchEvent) => {
    if (event.touches.length === 1 && touchStart) {
      // Single touch move
      const touch = event.touches[0];
      setTouchEnd(getTouchPoint(touch));
    } else if (event.touches.length === 2 && initialDistance > 0) {
      // Two finger move (pinch)
      const touch1 = getTouchPoint(event.touches[0]);
      const touch2 = getTouchPoint(event.touches[1]);
      const currentDistance = getDistance(touch1, touch2);
      const scale = currentDistance / initialDistance;
      
      if (onPinch) {
        onPinch(scale);
      }
    }
  }, [touchStart, initialDistance, getTouchPoint, getDistance, onPinch]);

  const handleTouchEnd = useCallback(() => {
    if (!touchStart || !touchEnd) {
      // Handle tap
      const now = Date.now();
      const DOUBLE_TAP_DELAY = 300;
      
      if (now - lastTap < DOUBLE_TAP_DELAY) {
        // Double tap
        if (onDoubleTap) {
          onDoubleTap();
        }
        setLastTap(0);
      } else {
        // Single tap
        setLastTap(now);
        if (onTap) {
          // Delay tap to allow for double tap
          if (touchTimeoutRef.current) {
            clearTimeout(touchTimeoutRef.current);
          }
          touchTimeoutRef.current = setTimeout(() => {
            if (Date.now() - lastTap >= DOUBLE_TAP_DELAY) {
              onTap();
            }
          }, DOUBLE_TAP_DELAY);
        }
      }
      return;
    }

    const distanceX = touchStart.x - touchEnd.x;
    const distanceY = touchStart.y - touchEnd.y;
    const isHorizontalSwipe = Math.abs(distanceX) > Math.abs(distanceY);

    if (isHorizontalSwipe && Math.abs(distanceX) > minSwipeDistance) {
      if (distanceX > 0) {
        // Swipe left
        if (onSwipeLeft) {
          onSwipeLeft();
        }
      } else {
        // Swipe right
        if (onSwipeRight) {
          onSwipeRight();
        }
      }
    } else if (!isHorizontalSwipe && Math.abs(distanceY) > minSwipeDistance) {
      if (distanceY > 0) {
        // Swipe up
        if (onSwipeUp) {
          onSwipeUp();
        }
      } else {
        // Swipe down
        if (onSwipeDown) {
          onSwipeDown();
        }
      }
    }

    // Reset touch states
    setTouchStart(null);
    setTouchEnd(null);
    setInitialDistance(0);
  }, [
    touchStart,
    touchEnd,
    lastTap,
    minSwipeDistance,
    onSwipeLeft,
    onSwipeRight,
    onSwipeUp,
    onSwipeDown,
    onTap,
    onDoubleTap,
  ]);

  const handleTouchCancel = useCallback(() => {
    setTouchStart(null);
    setTouchEnd(null);
    setInitialDistance(0);
  }, []);

  // Cleanup timeout on unmount
  const cleanup = useCallback(() => {
    if (touchTimeoutRef.current) {
      clearTimeout(touchTimeoutRef.current);
    }
  }, []);

  return {
    touchStart,
    touchEnd,
    handleTouchStart,
    handleTouchMove,
    handleTouchEnd,
    handleTouchCancel,
    cleanup,
  };
};
