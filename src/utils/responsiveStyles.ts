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
      maxHeight: { xs: '40vh', sm: '45vh', md: '50vh', lg: '100vh' },
      order: { xs: 2, lg: 1 },
      flexShrink: 0,
      zIndex: 10,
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
      p: { xs: 0.5, sm: 1, md: 2 },
      position: 'relative',
      minHeight: { xs: '60vh', sm: '55vh', md: 'auto' },
      display: 'flex',
      flexDirection: 'column',
    },
  },

  // Component styles
  components: {
    card: {
      mb: { xs: 1, sm: 2 },
      borderRadius: { xs: 8, sm: 12 },
    },
    cardContent: {
      pb: 1,
      px: { xs: 1, sm: 2 },
    },
    button: {
      minHeight: { xs: 36, sm: 40, md: 48 },
      fontSize: { xs: '0.75rem', sm: '0.875rem', md: '1rem' },
      borderRadius: 8,
      textTransform: 'none',
      fontWeight: 500,
    },
    typography: {
      h1: { fontSize: { xs: '1.5rem', sm: '2rem', md: '2.5rem' } },
      h2: { fontSize: { xs: '1.25rem', sm: '1.5rem', md: '2rem' } },
      h3: { fontSize: { xs: '1.125rem', sm: '1.25rem', md: '1.5rem' } },
      h4: { fontSize: { xs: '1rem', sm: '1.125rem', md: '1.25rem' } },
      h5: { fontSize: { xs: '0.875rem', sm: '1rem', md: '1.125rem' } },
      h6: { fontSize: { xs: '0.75rem', sm: '0.875rem', md: '1rem' } },
      body1: { fontSize: { xs: '0.875rem', sm: '1rem' } },
      body2: { fontSize: { xs: '0.75rem', sm: '0.875rem' } },
      caption: { fontSize: { xs: '0.625rem', sm: '0.75rem' } },
    },
    chip: {
      fontSize: { xs: '0.625rem', sm: '0.75rem' },
      height: { xs: 20, sm: 24 },
    },
    formControl: {
      fontSize: { xs: '0.75rem', sm: '0.875rem' },
    },
    alert: {
      fontSize: { xs: '0.75rem', sm: '0.875rem' },
    },
  },

  // Spacing utilities
  spacing: {
    xs: { xs: 0.5, sm: 1 },
    sm: { xs: 1, sm: 1.5 },
    md: { xs: 1.5, sm: 2 },
    lg: { xs: 2, sm: 3 },
    xl: { xs: 3, sm: 4 },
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
      animation: 'fadeIn 0.3s ease-in-out',
      '@keyframes fadeIn': {
        '0%': { opacity: 0 },
        '100%': { opacity: 1 },
      },
    },
    slideUp: {
      animation: 'slideUp 0.3s ease-out',
      '@keyframes slideUp': {
        '0%': { transform: 'translateY(20px)', opacity: 0 },
        '100%': { transform: 'translateY(0)', opacity: 1 },
      },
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
};
