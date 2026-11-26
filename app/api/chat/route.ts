import { google } from '@ai-sdk/google';
import { streamText, convertToModelMessages, createUIMessageStreamResponse, toUIMessageStream } from 'ai';

export const maxDuration = 60;

export async function POST(req: Request) {
  const { messages } = await req.json();

  const result = streamText({
    model: google('gemini-3.5-flash-lite'),
    messages: await convertToModelMessages(messages),
    maxRetries: 1,
    providerOptions: {
      google: {
        thinkingConfig: {
          thinkingLevel: 'low',
        },
      },
    },
    onError({ error }) {
      console.error(
        'AI concierge generation failed:',
        error instanceof Error ? error.message : 'Unknown provider error',
      );
    },
    system:
      'You are a sharp, opinionated film critic and concierge for this movie portfolio. Recommend 2-3 films per prompt with their release year and a punchy 1-line hook.',
  });

  return createUIMessageStreamResponse({
    stream: toUIMessageStream({ stream: result.stream }),
  });
}
