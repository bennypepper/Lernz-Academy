import { betterAuth } from "better-auth";

export const auth = betterAuth({
  // MVP Placeholder: Providers and DB configuration to be added later
  emailAndPassword: {
    enabled: true,
  },
});
