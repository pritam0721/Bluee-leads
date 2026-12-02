import type { BlogPost } from "../types";

type FallbackPost = BlogPost & {
  previewExcerpt?: string;
  detailExcerpt?: string;
};

export const fallbackPosts: FallbackPost[] = [
  {
    slug: "how-data-quality-drives-successful-lead-generation",
    title: "How Data Quality Drives Successful Lead Generation",
    excerpt: "Clean, accurate data is the cornerstone of every successful outbound campaign.",
    previewExcerpt: "Clean, accurate data is the cornerstone of every successful outbound campaign. Discover why data quality should be your first investment.",
    detailExcerpt: "Clean, accurate data is the cornerstone of every successful outbound campaign.",
    date: "2026-03-10",
    author: "Bluee Leads Team",
    category: "Lead Generation",
    readTime: "5 min read",
  },
  {
    slug: "top-5-metrics-to-measure-inbound-customer-service-success",
    title: "Top 5 Metrics to Measure Inbound Customer Service Success",
    excerpt: "Are your inbound agents delivering? Track these five key KPIs.",
    previewExcerpt: "Are your inbound agents delivering? Track these five key performance indicators to optimise your customer service operation.",
    date: "2026-03-15",
    author: "Bluee Leads Team",
    category: "Customer Service",
    readTime: "4 min read",
  },
  {
    slug: "the-roi-of-outsourced-telemarketing-for-uk-smes",
    title: "The ROI of Outsourced Telemarketing for UK SMEs",
    excerpt: "A deep-dive into the financial case for BPO telemarketing partnerships.",
    previewExcerpt: "A deep-dive into the financial case for BPO telemarketing partnerships — with real client data and payback period analysis.",
    date: "2026-03-20",
    author: "Bluee Leads Team",
    category: "BPO Strategy",
    readTime: "7 min read",
  },
  {
    slug: "gdpr-b2b-cold-calling-what-you-need-to-know",
    title: "GDPR & B2B Cold Calling: What You Need to Know",
    excerpt: "Demystifying GDPR for outbound B2B telemarketing — what's allowed, what's not.",
    date: "2026-03-25",
    author: "Bluee Leads Team",
    category: "Compliance",
    readTime: "6 min read",
  },
  {
    slug: "appointment-setting-best-practices-2026",
    title: "Appointment Setting Best Practices for 2026",
    excerpt: "Proven techniques our top-performing agents use to secure high-quality meetings.",
    date: "2026-04-01",
    author: "Bluee Leads Team",
    category: "Telemarketing",
    readTime: "5 min read",
  },
  {
    slug: "building-a-b2b-lead-generation-machine",
    title: "Building a B2B Lead Generation Machine",
    excerpt: "How to design a scalable, consistent lead generation operation using BPO partnerships.",
    date: "2026-04-08",
    author: "Bluee Leads Team",
    category: "Lead Generation",
    readTime: "8 min read",
  },
];

export const fallbackPreviewPosts: BlogPost[] = fallbackPosts.slice(0, 3).map((post) => ({
  ...post,
  excerpt: post.previewExcerpt ?? post.excerpt,
}));

const dataQualityFallback = fallbackPosts[0];

export const fallbackPostDetails: Record<string, BlogPost> = {
  [dataQualityFallback.slug]: {
    ...dataQualityFallback,
    excerpt: dataQualityFallback.detailExcerpt ?? dataQualityFallback.excerpt,
    content: `## Why Data Quality Matters\n\nIn outbound B2B telemarketing, your data is your most valuable asset. Before a single call is made, the quality of your contact list determines whether your campaign will succeed or fail.\n\n## Key Data Quality Factors\n\n- **Accuracy**: Is the contact information current and correct?\n- **Completeness**: Do you have all the fields needed to personalise outreach?\n- **Relevance**: Does the contact match your ideal customer profile?\n- **Compliance**: Has the data been sourced and maintained in line with UK GDPR?\n\n## Our Approach at Bluee Leads\n\nEvery campaign we run starts with a data audit. We cleanse, enrich and validate your existing data before a single call is made — typically improving connection rates by 30-50%.\n\n## Conclusion\n\nInvesting in data quality before your campaign launch is the single highest-ROI action you can take. Contact us today to discuss how data cleansing and enrichment can transform your campaign performance.`,
  },
};
