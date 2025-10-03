'use server';

/**
 * @fileOverview An AI agent for generating patient progress summaries.
 *
 * - generateProgressSummary - A function that generates a summary of a patient's progress.
 * - GenerateProgressSummaryInput - The input type for the generateProgressSummary function.
 * - GenerateProgressSummaryOutput - The return type for the generateProgressSummary function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateProgressSummaryInputSchema = z.object({
  sessionNotes: z
    .string()
    .describe('The session notes for the patient, containing information of what happened during the session.'),
  treatmentPlan: z.string().describe('The current treatment plan for the patient.'),
});
export type GenerateProgressSummaryInput = z.infer<
  typeof GenerateProgressSummaryInputSchema
>;

const GenerateProgressSummaryOutputSchema = z.object({
  progressSummary: z
    .string()
    .describe('A summary of the patient progress based on the session notes and treatment plan.'),
});
export type GenerateProgressSummaryOutput = z.infer<
  typeof GenerateProgressSummaryOutputSchema
>;

export async function generateProgressSummary(
  input: GenerateProgressSummaryInput
): Promise<GenerateProgressSummaryOutput> {
  return generateProgressSummaryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateProgressSummaryPrompt',
  input: {schema: GenerateProgressSummaryInputSchema},
  output: {schema: GenerateProgressSummaryOutputSchema},
  prompt: `You are an expert medical summarizer specializing in creating summaries of patient progress based on session notes and treatment plans.\n\nCreate a concise summary of the patient\'s progress, referring to the treatment plan and session notes provided.\n\nTreatment Plan: {{{treatmentPlan}}}\nSession Notes: {{{sessionNotes}}}`,
});

const generateProgressSummaryFlow = ai.defineFlow(
  {
    name: 'generateProgressSummaryFlow',
    inputSchema: GenerateProgressSummaryInputSchema,
    outputSchema: GenerateProgressSummaryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
