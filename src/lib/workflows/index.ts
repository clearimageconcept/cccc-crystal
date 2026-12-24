import { defineSchedule, registerWorkflows, weekly } from "@lovable.dev/workflows-sdk";
import { weeklyWaitlist } from "./weekly-waitlist";

const schedule = defineSchedule({
  id: "weekly-waitlist-monday",
  workflow: weeklyWaitlist,
  cadence: weekly({ on: ["mon"], at: [9] }),
  timeZone: "UTC",
  input: {},
  overlapPolicy: "skip",
});

export default registerWorkflows({ workflows: [weeklyWaitlist], triggers: [schedule] });