// Before/after pairs for the homepage's comparison section. Each "before" holds every fact its "after" uses.
export type Pair = {
  id: string;
  label: string;
  skill: string;
  ask: string;
  before: string[];
  after: string[];
  why: string;
};

export const pairs: Pair[] = [
  {
    id: "headline",
    label: "Headline",
    skill: "write-headlines",
    ask: "Write a hero line for our invoicing tool",
    before: ["Streamline Your Invoicing With Our Powerful, Intuitive Platform"],
    after: ["How to get paid on time without writing a single chase-up email"],
    why: "Names the reader's pain and promises a method. A designer who chases invoices recognises themselves.",
  },
  {
    id: "benefits",
    label: "Selling points",
    skill: "find-benefits",
    ask: "What should we sell this tool on?",
    before: ["Easy to use", "Saves time", "Powerful automation", "Great for freelancers"],
    after: [
      "You get paid without awkward chase-up emails",
      "Clients pay in one click, so money lands sooner",
      "Tax season takes an afternoon, not a weekend",
    ],
    why: "Each point is a gain the buyer would recognise, backed by a feature, and ranked. The first one leads.",
  },
  {
    id: "email",
    label: "Email opener",
    skill: "edit-copy",
    ask: "Tighten the opening of this announcement email",
    before: ["I hope this email finds you well. We are excited to announce that, as of this month, our platform now offers the ability for your clients to settle invoices using a credit or debit card."],
    after: ["Your clients can now pay your invoices by card. It's live this month."],
    why: "The throat-clearing is gone, the reader is the subject, and both facts stay. 35 words became 13.",
  },
];
