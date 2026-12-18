// Content file. Edit the text here; components read it and never hard-code copy.
import type { HowIWorkStep } from "./types";

export const howIWork: HowIWorkStep[] = [
  {
    "title": "Start from the customer's report",
    "body": "At GitLab I investigated high-priority customer-reported Source Code issues in forks, mirroring and permissions, working directly with Support and Customer Success. FDE work starts the same way: with the problem as the customer describes it."
  },
  {
    "title": "Follow it to root cause, then to rollout",
    "body": "I coordinated those issues from root-cause analysis through patch rollout, and backported security fixes across stable release branches. Shipping means the fix reaches the people who reported it."
  },
  {
    "title": "Put a human where the model is unsure",
    "body": "My agents use confidence gates, deterministic guardrails and review queues, so uncertain or high-stakes cases go to a person instead of being answered anyway."
  },
  {
    "title": "Show how it was evaluated",
    "body": "Each project lists its eval setup and gates, so you can see how a system was checked before it was trusted."
  }
];
