import { createClient } from '@base44/sdk';
// import { getAccessToken } from '@base44/sdk/utils/auth-utils';

// Create a client with authentication required
export const base44 = createClient({
  appId: "695ea705abe6168820bc1dd0", 
  requiresAuth: true // Ensure authentication is required for all operations
});
