export const categories = [
  { label: "Development", slug: "development" },
  { label: "Design", slug: "design" },
  { label: "Data", slug: "data" },
  { label: "DevOps", slug: "devops" },
  { label: "Mobile", slug: "mobile" },
  { label: "AI", slug: "ai" },
];

export const paths = [
  {
    title: "I'm looking for a job",
    text: "Find a role that fits your skills, goals, and preferred way of working.",
    points: ["Search by keyword and category", "Compare location and work arrangements", "Apply directly from each listing"],
    cta: { label: "Browse jobs", href: "/jobs", variant: "primary" },
  },
  {
    title: "I'm hiring",
    text: "Share an opening and keep your candidate pipeline organized.",
    points: ["Create a company profile", "Post roles with clear requirements", "Review applications from your dashboard"],
    cta: { label: "Post a job", href: "/dashboard/recruiter/jobs/new", variant: "ghost" },
  },
];
