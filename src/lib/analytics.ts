export const trackEvent = (event: string, params?: Record<string, unknown>) => {
  if (typeof window !== 'undefined' && typeof window.gtag !== 'undefined') {
    window.gtag('event', event, params);
  }
};
