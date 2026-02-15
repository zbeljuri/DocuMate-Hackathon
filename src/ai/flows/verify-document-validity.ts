'use server';

/**
 * @fileOverview Verifies the validity of a document by extracting information using a vision model.
 *
 * - verifyDocumentValidity - A function that handles the document validity verification process.
 * - VerifyDocumentValidityInput - The input type for the verifyDocumentValidity function.
 * - VerifyDocumentValidityOutput - The return type for the verifyDocumentValidity function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const VerifyDocumentValidityInputSchema = z.object({
  documentImage: z
    .string()
    .describe(
      "A photo of a document, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type VerifyDocumentValidityInput = z.infer<typeof VerifyDocumentValidityInputSchema>;

const VerifyDocumentValidityOutputSchema = z.object({
  isValid: z.boolean().describe('Whether the document appears to be valid and readable.'),
  details: z.string().describe('A summary of the verification result.'),
  documentType: z.string().optional().describe('The type of document identified (e.g., Passport, ID Card).'),
  expirationDate: z.string().optional().describe('The expiration date found on the document.'),
});
export type VerifyDocumentValidityOutput = z.infer<typeof VerifyDocumentValidityOutputSchema>;

export async function verifyDocumentValidity(
  input: VerifyDocumentValidityInput
): Promise<VerifyDocumentValidityOutput> {
  return verifyDocumentValidityFlow(input);
}

const analysisResultSchema = z.object({
    isDocument: z.boolean().describe('True if the image is identified as a government-issued document.'),
    documentType: z.string().optional().describe('The specific type of document (e.g., "Passport", "ID Card").'),
    expirationDate: z.string().optional().describe('The expiration date in YYYY-MM-DD format.'),
    failReason: z.string().optional().describe('The reason for failure if the analysis is unsuccessful.'),
});

const verifyDocumentValidityFlow = ai.defineFlow(
  {
    name: 'verifyDocumentValidityFlow',
    inputSchema: VerifyDocumentValidityInputSchema,
    outputSchema: VerifyDocumentValidityOutputSchema,
  },
  async (input) => {
    const { output: analysisResult } = await ai.generate({
        prompt: `You are an expert document analyst. Analyze the provided image.

        1.  First, determine if the image is a government-issued identification document (e.g., Passport, ID Card, Driver's License). It is not a document if it's a picture of a landscape, an animal, a book cover, etc.
        2.  If it is a document, extract the following fields:
            - Document Type (e.g., "Passport", "Lična karta/ID Card")
            - Expiration Date (formatted as YYYY-MM-DD)
        3.  If the image is not a document, or if you cannot clearly read the required fields, state the reason.

        Respond with a JSON object.

        Image: {{media url="${input.documentImage}"}}`,
        output: {
            schema: analysisResultSchema
        },
    });

    if (!analysisResult) {
      return {
        isValid: false,
        details: "The AI model could not process the image.",
      }
    }

    if (!analysisResult.isDocument) {
        return {
            isValid: false,
            details: analysisResult.failReason || "The uploaded image does not appear to be a valid government-issued document.",
        };
    }

    if (!analysisResult.expirationDate) {
        return {
            isValid: false,
            details: "Could not read the expiration date from the document. Please ensure the image is clear and well-lit.",
            documentType: analysisResult.documentType || "Unknown",
        };
    }
    
    // Perform basic validation (e.g., check if expired)
    try {
      const expiration = new Date(analysisResult.expirationDate);
      const now = new Date();
      now.setHours(0,0,0,0); // Compare dates only

      if (isNaN(expiration.getTime())) {
        return {
          isValid: false,
          details: `Could not parse the expiration date: ${analysisResult.expirationDate}.`,
          documentType: analysisResult.documentType,
        };
      }

      if (expiration < now) {
          return {
              isValid: false,
              details: `This document appears to be expired. It expired on ${analysisResult.expirationDate}.`,
              documentType: analysisResult.documentType,
              expirationDate: analysisResult.expirationDate,
          };
      }

      // If we get here, the document seems valid for now.
      return {
          isValid: true,
          details: `Successfully identified a ${analysisResult.documentType || 'document'}. It is valid until ${analysisResult.expirationDate}.`,
          documentType: analysisResult.documentType,
          expirationDate: analysisResult.expirationDate,
      };

    } catch (e) {
        return {
            isValid: false,
            details: `An error occurred while checking the expiration date: ${analysisResult.expirationDate}.`,
            documentType: analysisResult.documentType,
        };
    }
  }
);
