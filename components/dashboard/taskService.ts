export async function simulateTaskRequest() {
  await new Promise<void>((resolve) => setTimeout(resolve, 1000));

  // Keep the assessment's mock API failure behavior isolated from the UI.
  if (Math.random() < 0.2) {
    throw new Error("Something went wrong. Your changes were not saved.");
  }
}
