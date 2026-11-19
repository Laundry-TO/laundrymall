import Medusa from "@medusajs/js-sdk";

// Initialize the Medusa client
// We use the live Railway URL that you just deployed!
export const medusaClient = new Medusa({
  baseUrl: process.env.NEXT_PUBLIC_MEDUSA_BACKEND_URL || "https://api.laundrymall.in",
  publishableKey: process.env.NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY || "pk_bc3432542b3168216839bbb59a558c5b4077cc11fda3ba1c285fd73c4a797c54",
});
