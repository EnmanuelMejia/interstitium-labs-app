import type { CapacitorConfig } from '@capacitor/cli';

// Interstitium Labs — iOS shell (Capacitor 7)
// Canonical facts: 673 programs · 32 courses · pricing $249 / $549 / $999 ·
// the Undocumented Lab is the only free offer.
const config: CapacitorConfig = {
  appId: 'dev.interstitiumlabs.app',
  appName: 'Interstitium Labs',
  webDir: 'www',
  // Live-URL shell mode: the app loads the estate app from its canonical host.
  // The bundled www/ shell is the offline/boot fallback (Guideline 4.2 work —
  // native features in APP-STORE-CONNECT-CHECKLIST.md §10 — builds on this).
  server: {
    url: 'https://interstitiumlabs.dev',
    cleartext: false,
    androidScheme: 'https',
  },
  ios: {
    // 'always' keeps the WebView sized for the notch/home-indicator insets.
    contentInset: 'always',
    // Navigation stays inside estate domains; anything else opens the browser.
    // (Domain allow-listing is also the age-rating position — checklist §5.)
    limitsNavigationsToAppBoundDomains: true,
  },
};

export default config;
