export const GA_MEASUREMENT_ID = 'G-P1SPL5FS6F'; // replace with your ID


// log specific events
export const event = ({ action, params }) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', action, params);
  }
};
