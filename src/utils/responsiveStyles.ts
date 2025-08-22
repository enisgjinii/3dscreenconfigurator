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
      mb: { xs: 1, sm: 1.25, md: 1.5 },
      borderRadius: { xs: 0.375, sm: 0.5, md: 0.75 },
      boxShadow: { xs: '0 1px 2px rgba(0,0,0,0.05)', sm: '0 1px 4px rgba(0,0,0,0.08)', md: '0 2px 6px rgba(0,0,0,0.1)' },
      transition: 'all 0.2s ease-in-out',
      border: '1px solid',
      borderColor: 'grey.200',
      '&:hover': {
        boxShadow: { xs: '0 2px 4px rgba(0,0,0,0.08)', sm: '0 3px 8px rgba(0,0,0,0.12)', md: '0 4px 12px rgba(0,0,0,0.15)' },
        transform: 'translateY(-1px)',
      },
    },
    cardContent: {
      pb: { xs: 1, sm: 1.25 },
      px: { xs: 1.25, sm: 1.5, md: 1.75 },
      pt: { xs: 1, sm: 1.25 },
    },
    button: {
      minHeight: { xs: 36, sm: 40, md: 44 },
      fontSize: { xs: '0.8125rem', sm: '0.875rem', md: '0.9375rem' },
      borderRadius: { xs: 0.375, sm: 0.5, md: 0.75 },
      textTransform: 'none',
      fontWeight: 500,
      padding: { xs: '8px 12px', sm: '10px 16px', md: '12px 20px' },
      transition: 'all 0.2s ease-in-out',
      border: '1px solid',
      borderColor: 'grey.200',
      '&:hover': {
        transform: 'translateY(-1px)',
        boxShadow: '0 2px 6px rgba(0,0,0,0.1)',
      },
      '&:active': {
        transform: 'translateY(0)',
      },
      '&:disabled': {
        transform: 'none',
        boxShadow: 'none',
        borderColor: 'grey.200',
      },
    },
    typography: {
      h1: { fontSize: { xs: '1.5rem', sm: '2rem', md: '2.5rem', lg: '2.75rem' }, fontWeight: 700 },
      h2: { fontSize: { xs: '1.25rem', sm: '1.5rem', md: '2rem', lg: '2.25rem' }, fontWeight: 600 },
      h3: { fontSize: { xs: '1.125rem', sm: '1.25rem', md: '1.5rem', lg: '1.75rem' }, fontWeight: 600 },
      h4: { fontSize: { xs: '1rem', sm: '1.125rem', md: '1.25rem', lg: '1.5rem' }, fontWeight: 500 },
      h5: { fontSize: { xs: '0.875rem', sm: '1rem', md: '1.125rem', lg: '1.25rem' }, fontWeight: 500 },
      h6: { fontSize: { xs: '0.8125rem', sm: '0.875rem', md: '1rem', lg: '1.125rem' }, fontWeight: 600 },
      body1: { fontSize: { xs: '0.875rem', sm: '0.9375rem', md: '1rem' }, lineHeight: 1.5 },
      body2: { fontSize: { xs: '0.75rem', sm: '0.8125rem', md: '0.875rem' }, lineHeight: 1.4 },
      caption: { fontSize: { xs: '0.625rem', sm: '0.6875rem', md: '0.75rem' }, lineHeight: 1.3 },
      subtitle1: { fontSize: { xs: '0.9375rem', sm: '1rem', md: '1.0625rem' }, fontWeight: 500 },
      subtitle2: { fontSize: { xs: '0.8125rem', sm: '0.875rem', md: '0.9375rem' }, fontWeight: 500 },
    },
    chip: {
      fontSize: { xs: '0.625rem', sm: '0.6875rem', md: '0.75rem' },
      height: { xs: 20, sm: 24, md: 28 },
      borderRadius: { xs: 0.25, sm: 0.375, md: 0.5 },
      padding: { xs: '2px 6px', sm: '4px 8px', md: '6px 12px' },
      fontWeight: 500,
      transition: 'all 0.2s ease-in-out',
      border: '1px solid',
      borderColor: 'grey.200',
      '&:hover': {
        transform: 'scale(1.02)',
      },
    },
    formControl: {
      fontSize: { xs: '0.8125rem', sm: '0.875rem', md: '0.9375rem' },
      '& .MuiInputLabel-root': {
        fontSize: { xs: '0.8125rem', sm: '0.875rem', md: '0.9375rem' },
        fontWeight: 500,
        color: 'grey.600',
      },
      '& .MuiSelect-select': {
        fontSize: { xs: '0.8125rem', sm: '0.875rem', md: '0.9375rem' },
        padding: { xs: '10px 12px', sm: '12px 14px', md: '14px 16px' },
        fontWeight: 500,
      },
      '& .MuiOutlinedInput-root': {
        borderRadius: { xs: 0.375, sm: 0.5, md: 0.75 },
        borderColor: 'grey.200',
        '&:hover': {
          borderColor: 'grey.300',
        },
        '&.Mui-focused': {
          borderColor: 'black',
        },
      },
    },
    alert: {
      fontSize: { xs: '0.75rem', sm: '0.8125rem', md: '0.875rem' },
      borderRadius: { xs: 0.375, sm: 0.5, md: 0.75 },
      padding: { xs: '8px 12px', sm: '12px 16px' },
      border: '1px solid',
      borderColor: 'grey.200',
      '& .MuiAlert-icon': {
        fontSize: { xs: '1rem', sm: '1.125rem', md: '1.25rem' },
      },
    },
    slider: {
      '& .MuiSlider-thumb': {
        width: { xs: 16, sm: 20, md: 24 },
        height: { xs: 16, sm: 20, md: 24 },
        marginTop: { xs: -8, sm: -10, md: -12 },
        border: '2px solid',
        borderColor: 'white',
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
      },
      '& .MuiSlider-track': {
        height: { xs: 3, sm: 4, md: 6 },
        bgcolor: 'black',
      },
      '& .MuiSlider-rail': {
        height: { xs: 3, sm: 4, md: 6 },
        bgcolor: 'grey.200',
      },
    },
  },

  // Spacing utilities
  spacing: {
    xs: { xs: 0.5, sm: 0.75, md: 1 },
    sm: { xs: 0.75, sm: 1, md: 1.25 },
    md: { xs: 1.25, sm: 1.5, md: 2 },
    lg: { xs: 2, sm: 2.5, md: 3 },
    xl: { xs: 2.5, sm: 3, md: 4 },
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
      minHeight: 48,
      minWidth: 48,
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
      WebkitTapHighlightColor: 'transparent',
      userSelect: 'none',
    },
    sidebar: {
      maxHeight: { xs: '45vh', sm: '50vh', md: '55vh', lg: '100vh' },
      overflowY: 'auto',
      scrollbarWidth: 'thin',
      '&::-webkit-scrollbar': {
        width: '6px',
      },
      '&::-webkit-scrollbar-track': {
        background: 'rgba(0,0,0,0.1)',
        borderRadius: '3px',
      },
      '&::-webkit-scrollbar-thumb': {
        background: 'rgba(0,0,0,0.3)',
        borderRadius: '3px',
        '&:hover': {
          background: 'rgba(0,0,0,0.5)',
        },
      },
    },
    // Enhanced mobile components
    button: {
      minHeight: 48,
      minWidth: 48,
      fontSize: '0.875rem',
      fontWeight: 500,
      borderRadius: 1,
      padding: '12px 16px',
      touchAction: 'manipulation',
      WebkitTapHighlightColor: 'transparent',
      '&:active': {
        transform: 'scale(0.98)',
      },
    },
    input: {
      minHeight: 48,
      fontSize: '0.875rem',
      padding: '12px 14px',
      borderRadius: 1,
      border: '1px solid',
      borderColor: 'var(--sidebar-border)',
      '&:focus': {
        borderColor: 'primary.main',
        outline: 'none',
      },
    },
    card: {
      borderRadius: 1,
      border: '1px solid',
      borderColor: 'var(--sidebar-border)',
      padding: { xs: 1.5, sm: 2 },
      marginBottom: 1,
    },
    // Mobile navigation
    navigation: {
      position: 'sticky',
      top: 0,
      zIndex: 10,
      backgroundColor: 'var(--sidebar)',
      borderBottom: '1px solid',
      borderColor: 'var(--sidebar-border)',
      padding: { xs: 1, sm: 1.5 },
    },
    // Mobile canvas
    canvas: {
      minHeight: { xs: '50vh', sm: '45vh' },
      borderRadius: { xs: 0, sm: 1 },
      overflow: 'hidden',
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
