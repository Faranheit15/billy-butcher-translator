export type Intensity = 'mild' | 'savage';

export interface TranslateResponse {
  output?: string;
  error?: string;
}

export async function translateText(text: string, intensity: Intensity = 'mild'): Promise<TranslateResponse> {
  try {
    const response = await fetch('/api/translate', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ text, intensity }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || 'Something went wrong');
    }

    return data;
  } catch (error) {
    return { error: error instanceof Error ? error.message : 'Unknown error' };
  }
}
