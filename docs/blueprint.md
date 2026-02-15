# **App Name**: eGrađanin Assistant

## Core Features:

- Document Information Retrieval: Provides information on required documents for administrative processes by retrieving relevant details from government websites.
- Reminder Tool: Enables users to set and receive reminders for document expiration dates.
- Document Validity Verification: Allows users to scan and verify the validity of documents using OCR and data validation against government databases. Requires the user to submit an image of the document and leverage OCR to find the required information on it. A tool should be incorporated to reason whether the image is sufficient to extract the relevant information.
- Location and Process Guidance: Offers precise details on where and how to obtain each required document.
- User Authentication: Securely authenticates users to provide personalized document tracking and reminders, backed by Firestore.
- Agent Dispatcher: Intelligently routes user requests to the appropriate agent (Information Officer or Personal Assistant) based on the query's nature.
- Reminder for expiration date of passport: Reminder for expiration date of passport

## Style Guidelines:

- Primary color: Light teal (#A7DBD8) to convey trustworthiness and efficiency.
- Background color: Very light teal (#F0F8F7), a desaturated shade of the primary, for a clean and unobtrusive backdrop.
- Accent color: Pale yellow (#FAF2D7), an analogous hue to light teal but contrasting in saturation, for important interactive elements.
- Body and headline font: 'PT Sans' for a balance of modern and friendly appeal.
- Use simple, government-approved, easily recognizable icons for document types and processes.
- Clean, tabbed layout to separate different functionalities (document requirements, reminders, etc.).
- Subtle transitions and animations to guide users through the app and provide feedback on actions.