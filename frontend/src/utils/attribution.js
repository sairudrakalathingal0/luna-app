// Remembers which link someone arrived from (utm_* tags) until they sign up.
// Kept for this browser tab only. No cookies and no third-party tracking.
const KEY = 'luna_attribution';

export const captureAttribution = () => {
  const params = new URLSearchParams(window.location.search);
  const source = params.get('utm_source');
  if (!source) return;
  sessionStorage.setItem(KEY, JSON.stringify({
    source,
    medium: params.get('utm_medium') || '',
    campaign: params.get('utm_campaign') || '',
  }));
};

export const getAttribution = () => JSON.parse(sessionStorage.getItem(KEY) || 'null') || undefined;
