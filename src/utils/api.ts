import { analyzeMessage, type MessageAnalysis } from '@/utils/message-analysis';
import Constants from 'expo-constants';
import { Platform } from 'react-native';

// Put your laptop's IP here when testing on a phone, e.g. http://192.168.1.5:8000
// - Expo web on the same laptop: http://localhost:8000
// - Android emulator:            http://10.0.2.2:8000
// Or create a .env file with: EXPO_PUBLIC_API_URL=http://192.168.1.5:8000
export function getApiBaseUrl(): string {
  const configuredUrl = process.env.EXPO_PUBLIC_API_URL;
  if (configuredUrl && !configuredUrl.includes('localhost') && !configuredUrl.includes('127.0.0.1')) {
    return configuredUrl;
  }

  if (Platform.OS !== 'web') {
    const host = Constants.expoConfig?.hostUri?.split(':')[0];
    if (host) {
      return `http://${host}:8000`;
    }
  }

  return 'http://localhost:8000';
}

export type CheckResult = {
  analysis: MessageAnalysis;
  source: 'server' | 'offline';
};

export type PdfAnalysis = MessageAnalysis & {
  links_found: number;
  pages: number;
};

type NativePdfFile = { uri: string; name: string; type: string };

function isValid(data: any): data is MessageAnalysis {
  return (
    data &&
    typeof data.score === 'number' &&
    typeof data.risk === 'string' &&
    Array.isArray(data.reasons) &&
    typeof data.advice === 'string'
  );
}

function isValidPdf(data: any): data is PdfAnalysis {
  return (
    data &&
    typeof data.score === 'number' &&
    ['High risk', 'Be cautious', 'Low signals'].includes(data.risk) &&
    Array.isArray(data.reasons) &&
    typeof data.advice === 'string' &&
    typeof data.links_found === 'number' &&
    typeof data.pages === 'number'
  );
}

// Sends the message to the PhishGuard backend.
// If the server cannot be reached, it falls back to the basic on-device check so the app never breaks.
export async function checkMessageWithServer(message: string): Promise<CheckResult> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 4000);
  try {
    const response = await fetch(`${getApiBaseUrl()}/analyze`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message }),
      signal: controller.signal,
    });
    if (!response.ok) throw new Error('Server error');
    const data = await response.json();
    if (!isValid(data)) throw new Error('Bad response');
    return { analysis: data, source: 'server' };
  } catch {
    return { analysis: analyzeMessage(message), source: 'offline' };
  } finally {
    clearTimeout(timer);
  }
}

// PDFs always go to the server for checking.
export async function checkPdfWithServer(
  file: File | NativePdfFile,
): Promise<{ analysis: PdfAnalysis } | { error: string }> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 15000);
  const formData = new FormData();

  if ('uri' in file) {
    const nativeFormData = formData as FormData & {
      append(name: string, value: NativePdfFile): void;
    };
    nativeFormData.append('file', file);
  } else {
    formData.append('file', file, file.name);
  }

  try {
    const response = await fetch(`${getApiBaseUrl()}/analyze-pdf`, {
      method: 'POST',
      body: formData,
      signal: controller.signal,
    });
    const data = await response.json();
    if (!response.ok) {
      return { error: typeof data.error === 'string' ? data.error : 'PDF check failed.' };
    }
    if (!isValidPdf(data)) {
      return { error: 'The server returned an invalid PDF result.' };
    }
    return { analysis: data };
  } catch (error) {
    return {
      error:
        error instanceof Error && error.name === 'AbortError'
          ? 'PDF check timed out. Please try again.'
          : 'Could not reach the PhishGuard server to check this PDF.',
    };
  } finally {
    clearTimeout(timer);
  }
}
