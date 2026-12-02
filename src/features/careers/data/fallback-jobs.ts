import type { Job } from "../types";

export const fallbackJobListings: Job[] = [
  { slug: "b2b-telemarketer", title: "B2B Telemarketer", department: "Sales", location: "London / Remote", type: "Full-time", salary: "£22,000 – £28,000 + commission", posted: "2026-04-01", description: "Join our high-performing B2B outbound team targeting UK decision-makers." },
  { slug: "lead-generation-specialist", title: "Lead Generation Specialist", department: "Sales", location: "London", type: "Full-time", salary: "£24,000 – £30,000 + OTE", posted: "2026-04-05", description: "Drive qualified pipeline for our UK clients across multiple verticals." },
  { slug: "account-manager", title: "Client Account Manager", department: "Client Success", location: "London / Hybrid", type: "Full-time", salary: "£28,000 – £35,000", posted: "2026-04-08", description: "Manage and grow relationships with our portfolio of UK business clients." },
  { slug: "market-research-analyst", title: "Market Research Analyst", department: "Research", location: "Remote", type: "Full-time", salary: "£22,000 – £26,000", posted: "2026-04-10", description: "Conduct CATI surveys and analyze data to deliver actionable market intelligence." },
];

export const fallbackJobsBySlug: Record<string, Omit<Job, "slug">> = {
  "Voice-Processing-Associate": {
    title: "Voice-Processing-Associate",
    department: "Agent",
    location: "Remote",
    type: "Full-time",
    salary: "₹9,000 – ₹20,000 + commission",
    posted: "2026-04-10",
    description: "Conduct CATI surveys and analyse data to deliver actionable market intelligence.",
  },
};
