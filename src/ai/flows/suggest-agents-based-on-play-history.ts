'use server';
/**
 * @fileOverview Agent suggestion flow based on play history.
 *
 * - suggestAgentsBasedOnPlayHistory - A function that suggests agents based on user's play history.
 * - SuggestAgentsInput - The input type for the suggestAgentsBasedOnPlayHistory function.
 * - SuggestAgentsOutput - The return type for the suggestAgentsBasedOnPlayHistory function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestAgentsInputSchema = z.object({
  playHistory: z
    .string()
    .describe(
      'A string containing the recent play history of the user, including agents played, match outcomes, and game modes.'
    ),
  preferredRole: z
    .string()
    .optional()
    .describe('The user’s preferred agent role, e.g., Controller, Duelist, Initiator, Sentinel.'),
});
export type SuggestAgentsInput = z.infer<typeof SuggestAgentsInputSchema>;

const SuggestAgentsOutputSchema = z.object({
  suggestedAgents: z
    .array(z.string())
    .describe(
      'A list of suggested Valorant agents based on the provided play history and preferred role.'
    ),
  reasoning: z
    .string()
    .describe(
      'A brief explanation of why these agents are recommended, considering the play history and preferred role.'
    ),
});
export type SuggestAgentsOutput = z.infer<typeof SuggestAgentsOutputSchema>;

export async function suggestAgentsBasedOnPlayHistory(
  input: SuggestAgentsInput
): Promise<SuggestAgentsOutput> {
  return suggestAgentsBasedOnPlayHistoryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestAgentsPrompt',
  input: {schema: SuggestAgentsInputSchema},
  output: {schema: SuggestAgentsOutputSchema},
  prompt: `You are an expert Valorant coach. You will provide a list of agents
that are more appropriate for a specific user, given the user's recent play
history.

Consider the user's play history and preferred role when making your
recommendations. Explain why you are recommending these agents and how they
can help the user improve their gameplay and team composition.

Play History: {{{playHistory}}}
Preferred Role: {{{preferredRole}}}

Format the output as a JSON object with 'suggestedAgents' (a list of agent
names) and 'reasoning' (your explanation).
`,
});

const suggestAgentsBasedOnPlayHistoryFlow = ai.defineFlow(
  {
    name: 'suggestAgentsBasedOnPlayHistoryFlow',
    inputSchema: SuggestAgentsInputSchema,
    outputSchema: SuggestAgentsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
