// Font configuration for react-pdf
import { Font } from '@react-pdf/renderer';

// Register Vazir font for Persian/Farsi text support
// Note: This needs to be called before rendering PDF documents
// In browser environment, react-pdf can use URLs from public folder

let fontsRegistered = false;

export function registerVazirFont() {
  if (fontsRegistered || typeof window === 'undefined') {
    return;
  }

  try {
    // Use absolute URLs to fonts in public folder
    // In Next.js, public folder is served from root
    const baseUrl = window.location.origin;
    
    Font.register({
      family: 'Vazir',
      fonts: [
        {
          src: `${baseUrl}/fonts/Vazir-Regular.ttf`,
          fontWeight: 400,
        },
        {
          src: `${baseUrl}/fonts/Vazir-Bold.ttf`,
          fontWeight: 700,
        },
      ],
    });

    fontsRegistered = true;
  } catch (error) {
    console.error('Failed to register Vazir font:', error);
    // Fallback to system font
  }
}

export const fontFamily = 'Vazir';
