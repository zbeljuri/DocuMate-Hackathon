'use server';
/**
 * @fileOverview A dispatcher agent that routes user requests to an external Cloud Run agent.
 *
 * - dispatcherAgent - A function that routes user requests to the appropriate agent.
 * - DispatcherAgentInput - The input type for the dispatcherAgent function.
 * - DispatcherAgentOutput - The return type for the dispatcherAgent function.
 */

import { z } from 'genkit';
import { ai } from '@/ai/genkit';

const DispatcherAgentInputSchema = z.object({
  query: z.string().describe('The user query.'),
  language: z.enum(['en', 'ba']).describe('The language to respond in.'),
});
export type DispatcherAgentInput = z.infer<typeof DispatcherAgentInputSchema>;

const DispatcherAgentOutputSchema = z.object({
    response: z.string().describe('The response to the user query.'),
    checklist: z.array(z.object({
        task: z.string(),
        optional: z.boolean(),
        location: z.string().optional(),
        process: z.string().optional(),
        validity: z.string().optional(),
    })).optional().describe('A checklist of documents.'),
    checklistTitle: z.string().optional().describe('A concise title for the checklist based on the user query.'),
});
export type DispatcherAgentOutput = z.infer<typeof DispatcherAgentOutputSchema>;


/**
 * Calls the external Cloud Run agent.
 * @param {string} userQuery - The user's query.
 * @returns {Promise<object>} An object with summary_text and a checklist.
*/
async function callCloudRunAgent(userQuery: string): Promise<{ summary_text: string; checklist: (string | {task: string, optional: boolean, location?: string, process?: string, validity?: string})[] }> {
    const API_URL = "https://documate-agent-api-6781034051.us-central1.run.app/ask";

    const requestBody = {
        query: userQuery
    };

    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json' 
            },
            body: JSON.stringify(requestBody)
        });

        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const data = await response.json();
        return data; 

    } catch (error: any) {
        console.error("Error communicating with the API:", error);
        return {
            summary_text: `We are sorry, an error occurred: ${error.message}`,
            checklist: [] 
        };
    }
}


const dispatcherAgentFlow = ai.defineFlow(
    {
        name: 'dispatcherAgentFlow',
        inputSchema: DispatcherAgentInputSchema,
        outputSchema: DispatcherAgentOutputSchema,
    },
    async (input) => {
        try {
            const agentResult = await callCloudRunAgent(input.query);

            const transformedChecklist = (agentResult.checklist || []).map(item => {
                if (typeof item === 'string') {
                    return { 
                        task: item, 
                        optional: false,
                        location: 'Not specified',
                        process: 'Not specified',
                        validity: 'Not specified',
                    };
                }
                return {
                    task: item.task,
                    optional: item.optional || false,
                    location: item.location || 'Not specified',
                    process: item.process || 'Not specified',
                    validity: item.validity || 'Not specified',
                };
            });
            
            return {
                response: agentResult.summary_text,
                checklist: transformedChecklist,
                checklistTitle: "Document Checklist"
            };

        } catch (error) {
            let errorMessage = 'I am sorry, but I could not process your request at the moment. Please try again.';
            if (input.language === 'ba') {
                errorMessage = 'Žao mi je, ali trenutno ne mogu obraditi vaš zahtjev. Molimo pokušajte ponovo.';
            }
            return {
                response: errorMessage,
            };
        }
    }
);

export async function dispatcherAgent(
    input: DispatcherAgentInput
): Promise<DispatcherAgentOutput> {
    return dispatcherAgentFlow(input);
}
