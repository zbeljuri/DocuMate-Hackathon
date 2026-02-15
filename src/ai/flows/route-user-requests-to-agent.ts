'use server';
/**
 * @fileOverview An AI agent that routes user requests to the appropriate agent (Information Officer or Personal Assistant).
 *
 * - routeUserRequest - A function that routes user requests to the appropriate agent.
 * - RouteUserRequestInput - The input type for the routeUserRequest function.
 * - RouteUserRequestOutput - The return type for the routeUserRequest function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RouteUserRequestInputSchema = z.object({
  query: z.string().describe('The user query.'),
});
export type RouteUserRequestInput = z.infer<typeof RouteUserRequestInputSchema>;

const RouteUserRequestOutputSchema = z.object({
  agentType: z
    .enum(['Information Officer', 'Personal Assistant'])
    .describe('The type of agent to route the request to.'),
  reason: z.string().describe('The reason for routing the request to the selected agent.'),
});
export type RouteUserRequestOutput = z.infer<typeof RouteUserRequestOutputSchema>;

export async function routeUserRequest(input: RouteUserRequestInput): Promise<RouteUserRequestOutput> {
  return routeUserRequestFlow(input);
}

const prompt = ai.definePrompt({
  name: 'routeUserRequestPrompt',
  input: {schema: RouteUserRequestInputSchema},
  output: {schema: RouteUserRequestOutputSchema},
  prompt: `You are an AI agent responsible for routing user requests to the appropriate agent.

  The possible agent types are:
  - Information Officer: Responsible for providing information on required documents, location and process guidance, and document validity verification.
  - Personal Assistant: Responsible for providing personalized document tracking and reminders, and reminders for document expiration dates.

  Based on the user query, determine the most appropriate agent type and provide a reason for your decision.

  User Query: {{{query}}}`,
});

const routeUserRequestFlow = ai.defineFlow(
  {
    name: 'routeUserRequestFlow',
    inputSchema: RouteUserRequestInputSchema,
    outputSchema: RouteUserRequestOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
