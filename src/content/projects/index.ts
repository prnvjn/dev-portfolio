// Project order on the site. Add a project: create <slug>.ts here and add it to this list.
import type { Project } from "../types";
import { emailAgent } from "./email-agent";
import { lablaunch } from "./lablaunch";
import { contractReviewOrchestrator } from "./contract-review-orchestrator";
import { outboundIq } from "./outbound-iq";
import { signaldesk } from "./signaldesk";
import { ragApi } from "./rag-api";

export const projects: Project[] = [
  emailAgent,
  lablaunch,
  contractReviewOrchestrator,
  outboundIq,
  signaldesk,
  ragApi,
];

export const featuredProject: Project = projects.find((p) => p.featured) ?? projects[0];
