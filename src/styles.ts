import {Color} from '@motion-canvas/core';

export const Colors = {
  background: new Color('#0d1117'), // Dark GitHub-like background or deep space
  primary: new Color('#2f81f7'),    // Bright Blue
  secondary: new Color('#a371f7'),  // Purple
  accent: new Color('#3fb950'),     // Green
  error: new Color('#f85149'),      // Red
  text: new Color('#e6edf3'),       // White-ish
  textMuted: new Color('#8b949e'),  // Grey
  grid: new Color('#30363d'),       // Subtle grid lines
  surface: new Color('#161b22'),    // Card background
};

export const TextStyles = {
  fontFamily: 'JetBrains Mono, monospace',
  h1: {
    fontSize: 80,
    fontWeight: 700,
    fill: Colors.text,
  },
  h2: {
    fontSize: 60,
    fontWeight: 600,
    fill: Colors.text,
  },
  body: {
    fontSize: 32,
    fill: Colors.textMuted,
  },
};
