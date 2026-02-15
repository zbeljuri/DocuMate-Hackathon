import { config } from 'dotenv';
config();

import '@/ai/flows/route-user-requests-to-agent.ts';
import '@/ai/flows/verify-document-validity.ts';
import '@/ai/flows/dispatcher-agent.ts';
