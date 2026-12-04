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
    q: "What does a LinkedIn lead generation agency do?",
    a: "It identifies your ideal customers, improves your profile and content so you look credible, and runs personalised outreach to start conversations. UVOKA also manages replies and reports on the results.",
  },
  {
    q: "Will my LinkedIn account be restricted?",
    a: "We follow LinkedIn's rules: no scraping bots, no mass-blast tools and sensible daily limits. Outreach is written and sent by people, which protects both your account and your reputation."
  },
  {
    q: "How many leads can I expect?",
    a: "It depends on your ICP size, offer and market, so we do not promise a fixed number. We agree on targets at kickoff and report acceptance rates, replies and meetings booked each week."
  },
  {
    q: "How much do LinkedIn lead generation services cost?",
    a: "Pricing depends on the volume of outreach and whether you also want content and profile work. Book a call and we will share a quote based on your target market."
  },
  {
    q: "Do I need personal branding before lead generation?",
    a: "It helps a lot. Prospects check your profile before replying, so we optimize it and publish authority content alongside outreach to raise your reply rates."
  },
  {
    q: "How much time do I need to invest?",
    a: "A kickoff call and 15–20 minutes a week for approvals and handovers. We manage the messaging and conversations."
  },
  {
    q: "Which industries do you work with?",
    a: "We work with B2B founders and executives in sectors such as fintech, SaaS, real estate and consulting."
  }
];
