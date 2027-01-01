/** Single source of truth for plan copy. Limits are enforced in usePlanLimits. */
export const PLANS = [
  {
    id: "free",
    name: "Free",
    price: "₹0",
    period: "forever",
    highlight: false,
    blurb: "Try it with your first clients.",
    features: ["10 testimonials", "5 AI rewrites", "1 widget", "Collection form and approval link"],
  },
  {
    id: "starter",
    name: "Starter",
    price: "₹499",
    period: "/month",
    highlight: true,
    blurb: "For freelancers and coaches with steady work.",
    features: ["Unlimited testimonials", "Unlimited AI rewrites", "5 widgets", "3 case studies", "Social post generator"],
  },
  {
    id: "pro",
    name: "Pro",
    price: "₹1,299",
    period: "/month",
    highlight: false,
    blurb: "For agencies showing proof across many projects.",
    features: ["Everything in Starter", "Unlimited widgets", "Unlimited case studies", "PNG social graphics", "Priority support"],
  },
];
