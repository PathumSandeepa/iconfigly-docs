import type { QuickStartStep } from "@/domain/quick-start";

export const quickStartSteps: readonly QuickStartStep[] = [
  {
    title: "Start the stack",
    command: "docker compose up -d",
  },
  {
    title: "Apply migrations",
    command: "docker compose --profile tools run --rm migrate",
  },
  {
    title: "Open the console or run your app",
    command: "iconfigly run --project core-banking --service payment-service --env uat -- npm start",
  },
];
