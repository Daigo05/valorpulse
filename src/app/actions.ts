"use server";

import { z } from "zod";
import { suggestAgentsBasedOnPlayHistory, SuggestAgentsInput } from "@/ai/flows/suggest-agents-based-on-play-history";

const schema = z.object({
  playHistory: z.string().min(10, "Please provide more details about your play history."),
  preferredRole: z.string().optional(),
});

export async function getAgentSuggestions(prevState: any, formData: FormData) {
  const validatedFields = schema.safeParse({
    playHistory: formData.get('playHistory'),
    preferredRole: formData.get('preferredRole'),
  });

  if (!validatedFields.success) {
    return {
      message: 'Invalid form data.',
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  try {
    const result = await suggestAgentsBasedOnPlayHistory(validatedFields.data as SuggestAgentsInput);
    return {
      message: 'success',
      data: result,
      errors: null
    };
  } catch (error) {
    console.error(error);
    return {
      message: 'An error occurred while getting suggestions. Please try again.',
      data: null,
      errors: null
    };
  }
}
