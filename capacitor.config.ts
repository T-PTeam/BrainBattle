import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.rabin.brainbattle.mobile',
  appName: 'BrainBattle',
  webDir: 'dist',
  server: {
    androidScheme: 'https',
    iosScheme: 'ionic',
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 1200,
      backgroundColor: '#0b0a1a',
      showSpinner: false,
    },
    StatusBar: {
      style: 'dark',
      backgroundColor: '#0b0a1a',
    },
  },
};

export default config;
