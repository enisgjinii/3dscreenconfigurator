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
  onPinchStart?: () => void;
  onPinchEnd?: () => void;
  onRotate?: (angle: number) => void;
  onPan?: (deltaX: number, deltaY: number) => void;
  onPanStart?: () => void;
  onPanEnd?: () => void;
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
    onPinchStart,
    onPinchEnd,
    onRotate,
    onPan,
    onPanStart,
    onPanEnd,
  } = options;

  const [touchStart, setTouchStart] = useState<TouchPoint | null>(null);
  const [touchEnd, setTouchEnd] = useState<TouchPoint | null>(null);
  const [lastTap, setLastTap] = useState<number>(0);
  const [initialDistance, setInitialDistance] = useState<number>(0);
  const [initialAngle, setInitialAngle] = useState<number>(0);
  const [isPinching, setIsPinching] = useState<boolean>(false);
  const [isPanning, setIsPanning] = useState<boolean>(false);
  const [lastPanPoint, setLastPanPoint] = useState<TouchPoint | null>(null);

  const touchTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const getDistance = useCallback((touch1: TouchPoint, touch2: TouchPoint) => {
    return Math.sqrt(
      Math.pow(touch2.x - touch1.x, 2) + Math.pow(touch2.y - touch1.y, 2)
    );
  }, []);

  const getAngle = useCallback((touch1: TouchPoint, touch2: TouchPoint) => {
    return Math.atan2(touch2.y - touch1.y, touch2.x - touch1.x);
  }, []);

  const getCenter = useCallback((touch1: TouchPoint, touch2: TouchPoint): TouchPoint => {
    return {
      x: (touch1.x + touch2.x) / 2,
      y: (touch1.y + touch2.y) / 2
    };
  }, []);

  const getTouchPoint = useCallback((touch: React.Touch): TouchPoint => {
    return { x: touch.clientX, y: touch.clientY };
  }, []);

  const handleTouchStart = useCallback((event: React.TouchEvent) => {
    event.preventDefault();
    setTouchEnd(null);
    
    if (event.touches.length === 1) {
      // Single touch - potential pan or tap
      const touch = event.touches[0];
      setTouchStart(getTouchPoint(touch));
      setLastPanPoint(getTouchPoint(touch));
      setIsPanning(true);
      if (onPanStart) onPanStart();
    } else if (event.touches.length === 2) {
      // Two finger touch (pinch/rotate)
      const touch1 = getTouchPoint(event.touches[0]);
      const touch2 = getTouchPoint(event.touches[1]);
      setInitialDistance(getDistance(touch1, touch2));
      setInitialAngle(getAngle(touch1, touch2));
      setIsPinching(true);
      setIsPanning(false);
      if (onPinchStart) onPinchStart();
    }
  }, [getTouchPoint, getDistance, getAngle, onPanStart, onPinchStart]);

  const handleTouchMove = useCallback((event: React.TouchEvent) => {
    event.preventDefault();
    
    if (event.touches.length === 1 && touchStart && isPanning) {
      // Single touch move - pan
      const touch = event.touches[0];
      const currentPoint = getTouchPoint(touch);
      setTouchEnd(currentPoint);
      
      if (lastPanPoint && onPan) {
        const deltaX = currentPoint.x - lastPanPoint.x;
        const deltaY = currentPoint.y - lastPanPoint.y;
        onPan(deltaX, deltaY);
      }
      setLastPanPoint(currentPoint);
    } else if (event.touches.length === 2 && initialDistance > 0 && isPinching) {
      // Two finger move (pinch/rotate)
      const touch1 = getTouchPoint(event.touches[0]);
      const touch2 = getTouchPoint(event.touches[1]);
      const currentDistance = getDistance(touch1, touch2);
      const currentAngle = getAngle(touch1, touch2);
      
      // Handle pinch (scale)
      if (onPinch) {
        const scale = currentDistance / initialDistance;
        onPinch(scale);
      }
      
      // Handle rotation
      if (onRotate) {
        const angleDelta = currentAngle - initialAngle;
        onRotate(angleDelta);
      }
    }
  }, [
    touchStart, 
    initialDistance, 
    initialAngle, 
    isPinching, 
    isPanning, 
    lastPanPoint,
    getTouchPoint, 
    getDistance, 
    getAngle, 
    onPinch, 
    onRotate, 
    onPan
  ]);

  const handleTouchEnd = useCallback(() => {
    if (isPinching) {
      setIsPinching(false);
      if (onPinchEnd) onPinchEnd();
    }
    
    if (isPanning) {
      setIsPanning(false);
      if (onPanEnd) onPanEnd();
    }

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
    setInitialAngle(0);
    setLastPanPoint(null);
  }, [
    touchStart,
    touchEnd,
    lastTap,
    minSwipeDistance,
    isPinching,
    isPanning,
    onSwipeLeft,
    onSwipeRight,
    onSwipeUp,
    onSwipeDown,
    onTap,
    onDoubleTap,
    onPinchEnd,
    onPanEnd,
  ]);

  const handleTouchCancel = useCallback(() => {
    setTouchStart(null);
    setTouchEnd(null);
    setInitialDistance(0);
    setInitialAngle(0);
    setIsPinching(false);
    setIsPanning(false);
    setLastPanPoint(null);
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
    isPinching,
    isPanning,
    handleTouchStart,
    handleTouchMove,
    handleTouchEnd,
    handleTouchCancel,
    cleanup,
  };
};
