import { onCall } from "firebase-functions/v2/https";

export const createRecoveryPlan = onCall(async (request) => {
  return {
    ok: true,
    message:
      "Use this callable function for Firebase-native AI orchestration, audit logging, and protected server-side plan generation."
  };
});
