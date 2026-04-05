const tokens = {
  colors: {
    primary: {
      DEFAULT: '#4A7C59',
      light: '#7BA892',
      dark: '#2D5C3E',
      subtle: '#EAF2EC',
    },
    success: '#4A7C59',
    warning: '#B07D3A',
    error: '#A63D2F',
    info: '#4A6FA5',
    neutral: {
      50: '#FAFAF7',
      100: '#F2F1EC',
      200: '#E5E3DB',
      300: '#CCC9BC',
      400: '#B0AC9E',
      500: '#8C8779',
      600: '#6B6659',
      700: '#4A4640',
      800: '#2E2B26',
      900: '#1A1814',
    },
    surface: {
      page: '#FAFAF7',
      card: '#FFFFFF',
      secondary: '#F2F1EC',
      overlay: 'rgba(26, 24, 20, 0.4)',
    },
  },

  typography: {
    fontFamily: {
      primary: "'DM Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
      mono: "'DM Mono', 'Courier New', Courier, monospace",
    },
    fontSize: {
      display: '2.986rem',
      h1: '2.389rem',
      h2: '1.953rem',
      h3: '1.563rem',
      h4: '1.25rem',
      body: '1rem',
      small: '0.875rem',
      caption: '0.75rem',
    },
    fontWeight: {
      light: '300',
      normal: '400',
      medium: '500',
    },
    lineHeight: {
      display: '1.1',
      h1: '1.15',
      h2: '1.2',
      h3: '1.25',
      h4: '1.3',
      body: '1.6',
      small: '1.5',
      caption: '1.4',
    },
    letterSpacing: {
      display: '-0.02em',
      h1: '-0.02em',
      h2: '-0.01em',
      h3: '-0.01em',
      h4: '-0.01em',
      body: '0',
      small: '0',
      caption: '0',
      caps: '0.08em',
    },
  },

  spacing: {
    1: '4px',
    2: '8px',
    3: '12px',
    4: '16px',
    6: '24px',
    8: '32px',
    10: '40px',
    12: '48px',
    16: '64px',
  },

  layout: {
    contentMaxWidth: '1200px',
    pageMarginDesktop: '48px',
    pageMarginMobile: '16px',
    sectionSpacing: '64px',
  },

  borderRadius: {
    sm: '6px',
    md: '10px',
    lg: '16px',
    full: '9999px',
  },

  boxShadow: {
    sm: '0 1px 3px rgba(26, 24, 20, 0.06), 0 1px 2px rgba(26, 24, 20, 0.04)',
    md: '0 4px 12px rgba(26, 24, 20, 0.08), 0 2px 4px rgba(26, 24, 20, 0.04)',
    lg: '0 12px 32px rgba(26, 24, 20, 0.12), 0 4px 8px rgba(26, 24, 20, 0.06)',
  },

  motion: {
    duration: {
      fast: '120ms',
      normal: '200ms',
      slow: '320ms',
    },
    easing: {
      default: 'cubic-bezier(0.4, 0, 0.2, 1)',
      in: 'cubic-bezier(0.4, 0, 1, 1)',
      out: 'cubic-bezier(0, 0, 0.2, 1)',
    },
  },

  breakpoints: {
    sm: '640px',
    md: '768px',
    lg: '1024px',
    xl: '1280px',
  },
}

export default tokens
