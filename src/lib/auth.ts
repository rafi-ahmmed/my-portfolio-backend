import { betterAuth } from "better-auth";
import config from "../config/index.js";

export const betterAuthInstance = betterAuth({
   baseURL: config.betterAuth_url, 
    socialProviders: {
        google: { 
            prompt: "select_account", 
            clientId: config.google_client_id, 
            clientSecret: config.google_client_secret, 
        }, 
    },
});