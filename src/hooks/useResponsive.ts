import { useState, useEffect } from 'react';
import { useTheme } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';

export const useResponsive = () => {
  const theme = useTheme();
  const [isMobile, setIsMobile] = useState(false);
  const [isTablet, setIsTablet] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);
  const [screenSize, setScreenSize] = useState({
    width: typeof window !== 'undefined' ? window.innerWidth : 0,
    height: typeof window !== 'undefined' ? window.innerHeight : 0,
  });

  // Material-UI breakpoint hooks
  const isXs = useMediaQuery(theme.breakpoints.only('xs'));
  const isSm = useMediaQuery(theme.breakpoints.only('sm'));
  const isMd = useMediaQuery(theme.breakpoints.only('md'));
  const isLg = useMediaQuery(theme.breakpoints.only('lg'));
  const isXl = useMediaQuery(theme.breakpoints.only('xl'));

  // Custom breakpoint logic
  const isMobileBreakpoint = useMediaQuery(theme.breakpoints.down('md'));
  const isTabletBreakpoint = useMediaQuery(theme.breakpoints.between('md', 'lg'));
  const isDesktopBreakpoint = useMediaQuery(theme.breakpoints.up('lg'));

  useEffect(() => {
    const handleResize = () => {
      setScreenSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    if (typeof window !== 'undefined') {
      window.addEventListener('resize', handleResize);
      handleResize(); // Initial call

      return () => window.removeEventListener('resize', handleResize);
    }
  }, []);

  useEffect(() => {
    setIsMobile(isMobileBreakpoint);
    setIsTablet(isTabletBreakpoint);
    setIsDesktop(isDesktopBreakpoint);
  }, [isMobileBreakpoint, isTabletBreakpoint, isDesktopBreakpoint]);

  return {
    // Screen size
    screenSize,
    
    // Breakpoint flags
    isXs,
    isSm,
    isMd,
    isLg,
    isXl,
    
    // Device type flags
    isMobile,
    isTablet,
    isDesktop,
    
    // Responsive utilities
    isMobileOrTablet: isMobile || isTablet,
    isTabletOrDesktop: isTablet || isDesktop,
    
    // Responsive values
    getResponsiveValue: <T>(mobile: T, tablet: T, desktop: T): T => {
      if (isMobile) return mobile;
      if (isTablet) return tablet;
      return desktop;
    },
    
    // Responsive spacing
    getSpacing: (mobile: number, tablet: number, desktop: number) => 
      getResponsiveValue(mobile, tablet, desktop),
    
    // Responsive font sizes
    getFontSize: (mobile: string, tablet: string, desktop: string) => 
      getResponsiveValue(mobile, tablet, desktop),
    
    // Touch detection
    isTouchDevice: () => {
      if (typeof window === 'undefined') return false;
      return 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    },
    
    // Orientation detection
    isPortrait: screenSize.height > screenSize.width,
    isLandscape: screenSize.width > screenSize.height,
  };
};
