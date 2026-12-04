export interface LeadGenContact {
  linkedin: string;
  email: string;
  phone: string;
  phoneHref: string;
}

export interface LeadGenFaq {
  q: string;
  a: string;
}

export const CONTACT: LeadGenContact = {
  linkedin: "https://www.linkedin.com/company/uvoka/",
  email: "srihita@uvoka.co.in",
  phone: "+91 7702141838",
  phoneHref: "tel:+917702141838",
};

export const FAQS: LeadGenFaq[] = [
  {
    q: "Does this involve automated bot spam?",
    a: "Never. We use human-written, personalized relationship outreach that stays 100% compliant with LinkedIn limits and terms of service, protecting your reputation and account safety.",
  },
  {
    q: "What constitutes a qualified meeting?",
    a: "A decision-maker matching your agreed ICP parameters who has shown genuine interest and booked a discovery conversation relevant to your offer.",
  },
  {
    q: "How do outreach and personal branding work together?",
    a: "Prospects check your profile before replying. By optimizing your profile as a landing page and publishing authority content alongside outreach, connection acceptance and reply rates increase significantly.",
  },
  {
    q: "How often will I see performance updates?",
    a: "We track connection acceptance, replies, and booked meetings weekly, and conduct a comprehensive monthly deep-dive to refine messaging and double down on what converts.",
  },
  {
    q: "How much of my time is needed each week?",
    a: "After kickoff and ICP alignment, our team handles prospect research, personalized messaging, follow-ups, and inbox nurturing—requiring minimal time from you beyond taking qualified calls.",
  },
];
