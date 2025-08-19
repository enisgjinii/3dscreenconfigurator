import { Theme } from '@mui/material/styles';

export const responsiveStyles = {
  // Layout styles
  layout: {
    container: {
      display: 'flex',
      height: '100vh',
      bgcolor: 'background.default',
      flexDirection: { xs: 'column', lg: 'row' },
      overflow: 'hidden',
    },
    sidebar: {
      width: { xs: '100%', lg: 320 },
      height: { xs: 'auto', lg: '100vh' },
      maxHeight: { xs: '45vh', sm: '50vh', md: '55vh', lg: '100vh' },
      order: { xs: 2, lg: 1 },
      flexShrink: 0,
      zIndex: 10,
      transition: 'all 0.3s ease-in-out',
    },
    mainContent: {
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      order: { xs: 1, lg: 2 },
      minHeight: 0,
    },
    canvas: {
      flex: 1,
      p: { xs: 0.5, sm: 1, md: 1.5, lg: 2 },
      position: 'relative',
      minHeight: { xs: '55vh', sm: '50vh', md: 'auto' },
      display: 'flex',
      flexDirection: 'column',
    },
  },

  // Component styles
  components: {
    card: {
      mb: { xs: 1.5, sm: 2, md: 2.5 },
      borderRadius: 0,
      boxShadow: { xs: '0 2px 8px rgba(0,0,0,0.08)', sm: '0 4px 12px rgba(0,0,0,0.1)', md: '0 6px 20px rgba(0,0,0,0.12)' },
      transition: 'all 0.2s ease-in-out',
      '&:hover': {
        boxShadow: { xs: '0 4px 12px rgba(0,0,0,0.12)', sm: '0 6px 20px rgba(0,0,0,0.15)', md: '0 8px 25px rgba(0,0,0,0.18)' },
        transform: 'translateY(-1px)',
      },
    },
    cardContent: {
      pb: { xs: 1.5, sm: 2 },
      px: { xs: 1.5, sm: 2, md: 2.5 },
      pt: { xs: 1.5, sm: 2 },
    },
    button: {
      minHeight: { xs: 44, sm: 48, md: 52 },
      fontSize: { xs: '0.875rem', sm: '0.9375rem', md: '1rem' },
      borderRadius: 0,
      textTransform: 'none',
      fontWeight: 600,
      padding: { xs: '10px 16px', sm: '12px 20px', md: '14px 24px' },
      transition: 'all 0.2s ease-in-out',
      '&:hover': {
        transform: 'translateY(-1px)',
        boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
      },
      '&:active': {
        transform: 'translateY(0)',
      },
    },
    typography: {
      h1: { fontSize: { xs: '1.75rem', sm: '2.25rem', md: '2.75rem', lg: '3rem' }, fontWeight: 700 },
      h2: { fontSize: { xs: '1.5rem', sm: '1.75rem', md: '2.25rem', lg: '2.5rem' }, fontWeight: 600 },
      h3: { fontSize: { xs: '1.25rem', sm: '1.5rem', md: '1.75rem', lg: '2rem' }, fontWeight: 600 },
      h4: { fontSize: { xs: '1.125rem', sm: '1.25rem', md: '1.5rem', lg: '1.75rem' }, fontWeight: 500 },
      h5: { fontSize: { xs: '1rem', sm: '1.125rem', md: '1.25rem', lg: '1.5rem' }, fontWeight: 500 },
      h6: { fontSize: { xs: '0.875rem', sm: '1rem', md: '1.125rem', lg: '1.25rem' }, fontWeight: 500 },
      body1: { fontSize: { xs: '0.9375rem', sm: '1rem', md: '1.0625rem' }, lineHeight: 1.6 },
      body2: { fontSize: { xs: '0.8125rem', sm: '0.875rem', md: '0.9375rem' }, lineHeight: 1.5 },
      caption: { fontSize: { xs: '0.6875rem', sm: '0.75rem', md: '0.8125rem' }, lineHeight: 1.4 },
      subtitle1: { fontSize: { xs: '1rem', sm: '1.0625rem', md: '1.125rem' }, fontWeight: 500 },
      subtitle2: { fontSize: { xs: '0.875rem', sm: '0.9375rem', md: '1rem' }, fontWeight: 500 },
    },
    chip: {
      fontSize: { xs: '0.6875rem', sm: '0.75rem', md: '0.8125rem' },
      height: { xs: 24, sm: 28, md: 32 },
      borderRadius: 0,
      padding: { xs: '4px 8px', sm: '6px 12px', md: '8px 16px' },
      fontWeight: 500,
      transition: 'all 0.2s ease-in-out',
      '&:hover': {
        transform: 'scale(1.05)',
      },
    },
    formControl: {
      fontSize: { xs: '0.875rem', sm: '0.9375rem', md: '1rem' },
      '& .MuiInputLabel-root': {
        fontSize: { xs: '0.875rem', sm: '0.9375rem', md: '1rem' },
      },
      '& .MuiSelect-select': {
        fontSize: { xs: '0.875rem', sm: '0.9375rem', md: '1rem' },
        padding: { xs: '12px 14px', sm: '14px 16px', md: '16px 18px' },
      },
    },
    alert: {
      fontSize: { xs: '0.8125rem', sm: '0.875rem', md: '0.9375rem' },
      borderRadius: 0,
      padding: { xs: '12px 16px', sm: '16px 20px' },
    },
    slider: {
      '& .MuiSlider-thumb': {
        width: { xs: 20, sm: 24, md: 28 },
        height: { xs: 20, sm: 24, md: 28 },
        marginTop: { xs: -10, sm: -12, md: -14 },
      },
      '& .MuiSlider-track': {
        height: { xs: 4, sm: 6, md: 8 },
      },
      '& .MuiSlider-rail': {
        height: { xs: 4, sm: 6, md: 8 },
      },
    },
  },

  // Spacing utilities
  spacing: {
    xs: { xs: 0.75, sm: 1, md: 1.25 },
    sm: { xs: 1.25, sm: 1.5, md: 2 },
    md: { xs: 2, sm: 2.5, md: 3 },
    lg: { xs: 3, sm: 4, md: 5 },
    xl: { xs: 4, sm: 5, md: 6 },
  },

  // Breakpoint-specific styles
  breakpoints: {
    mobile: {
      hide: { display: { xs: 'none', sm: 'block' } },
      show: { display: { xs: 'block', sm: 'none' } },
    },
    tablet: {
      hide: { display: { xs: 'block', sm: 'none', md: 'block' } },
      show: { display: { xs: 'none', sm: 'block', md: 'none' } },
    },
    desktop: {
      hide: { display: { xs: 'block', sm: 'block', lg: 'none' } },
      show: { display: { xs: 'none', sm: 'none', lg: 'block' } },
    },
  },

  // Animation styles
  animations: {
    fadeIn: {
      animation: 'fadeIn 0.4s ease-in-out',
      '@keyframes fadeIn': {
        '0%': { opacity: 0, transform: 'translateY(10px)' },
        '100%': { opacity: 1, transform: 'translateY(0)' },
      },
    },
    slideUp: {
      animation: 'slideUp 0.4s ease-out',
      '@keyframes slideUp': {
        '0%': { transform: 'translateY(30px)', opacity: 0 },
        '100%': { transform: 'translateY(0)', opacity: 1 },
      },
    },
    slideIn: {
      animation: 'slideIn 0.3s ease-out',
      '@keyframes slideIn': {
        '0%': { transform: 'translateX(-100%)', opacity: 0 },
        '100%': { transform: 'translateX(0)', opacity: 1 },
      },
    },
    scaleIn: {
      animation: 'scaleIn 0.3s ease-out',
      '@keyframes scaleIn': {
        '0%': { transform: 'scale(0.9)', opacity: 0 },
        '100%': { transform: 'scale(1)', opacity: 1 },
      },
    },
    bounce: {
      animation: 'bounce 0.6s ease-in-out',
      '@keyframes bounce': {
        '0%, 20%, 50%, 80%, 100%': { transform: 'translateY(0)' },
        '40%': { transform: 'translateY(-8px)' },
        '60%': { transform: 'translateY(-4px)' },
      },
    },
  },

  // Mobile-specific optimizations
  mobile: {
    touchTarget: {
      minHeight: 44,
      minWidth: 44,
      padding: '12px 16px',
    },
    safeArea: {
      paddingTop: 'env(safe-area-inset-top)',
      paddingBottom: 'env(safe-area-inset-bottom)',
      paddingLeft: 'env(safe-area-inset-left)',
      paddingRight: 'env(safe-area-inset-right)',
    },
    scrollSnap: {
      scrollSnapType: 'y mandatory',
      '& > *': {
        scrollSnapAlign: 'start',
      },
    },
    gestureArea: {
      touchAction: 'manipulation',
      WebkitOverflowScrolling: 'touch',
    },
  },

  // Utility functions
  getResponsiveValue: <T>(theme: Theme, mobile: T, tablet: T, desktop: T): T => {
    const isMobile = theme.breakpoints.down('md');
    const isTablet = theme.breakpoints.between('md', 'lg');
    const isDesktop = theme.breakpoints.up('lg');
    
    if (isMobile) return mobile;
    if (isTablet) return tablet;
    return desktop;
  },

  getSpacing: (theme: Theme, mobile: number, tablet: number, desktop: number) => 
    responsiveStyles.getResponsiveValue(theme, mobile, tablet, desktop),

  getFontSize: (theme: Theme, mobile: string, tablet: string, desktop: string) => 
    responsiveStyles.getResponsiveValue(theme, mobile, tablet, desktop),

  // Enhanced responsive helpers
  isMobile: (theme: Theme) => theme.breakpoints.down('md'),
  isTablet: (theme: Theme) => theme.breakpoints.between('md', 'lg'),
  isDesktop: (theme: Theme) => theme.breakpoints.up('lg'),
  isTouch: () => typeof window !== 'undefined' && ('ontouchstart' in window || navigator.maxTouchPoints > 0),
};
