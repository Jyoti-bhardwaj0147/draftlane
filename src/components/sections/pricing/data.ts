import {
  Briefcase,
  CalendarDays,
  CalendarRange,
  ClipboardList,
  Contact,
  Copy,
  Eye,
  FileOutput,
  FileText,
  Folders,
  Layers,
  Library,
  Lightbulb,
  Mail,
  Megaphone,
  MessageSquare,
  SlidersHorizontal,
  SquarePen,
  Users,
  Workflow,
} from 'lucide-react';

export const BILLING_PERIODS = [
  {
    label: 'Monthly',
    key: 'monthly',
    saving: null,
  },
  {
    label: 'Annually',
    key: 'yearly',
    saving: '20%',
  },
] as const;

const AMOUNTS = {
  free: {
    monthly: 0,
    yearly: 0,
  },
  plus: {
    monthly: 15,
    yearly: 144,
  },
  pro: {
    monthly: 40,
    yearly: 384,
  },
  enterprise: {
    monthly: null,
    yearly: null,
  },
};

export type TBILLING_PLAN = (typeof BILLING_PLANS)[number];
export const BILLING_PLANS = [
  {
    name: 'Free',
    description:
      'A simple starting point for occasional posts and personal projects.',
    pricing: {
      monthly: {
        amount: AMOUNTS['free']['monthly'],
        formattedPrice: '$' + AMOUNTS['free']['monthly'],
        stripeId: null,
      },
      yearly: {
        amount: AMOUNTS['free']['yearly'],
        formattedPrice: '$' + AMOUNTS['free']['yearly'],
        stripeId: null,
      },
    },
    features: [
      { label: 'Social post drafts', Icon: SquarePen },
      { label: 'Live text previews', Icon: Eye },
      { label: 'Local Library and Overview', Icon: Library },
      { label: 'Copy your captions', Icon: Copy },
      { label: 'Calendar and planned dates', Icon: CalendarDays },
    ],
    cta: 'Try it for free',
    popular: false,
  },
  {
    name: 'Creator',
    description:
      'For independent creators building a regular content routine.',
    pricing: {
      monthly: {
        amount: AMOUNTS['plus']['monthly'],
        formattedPrice: '$' + AMOUNTS['plus']['monthly'],
        stripeId: process.env.NEXT_PUBLIC_PLUS_MONTHLY_PRICE_ID!,
      },
      yearly: {
        amount: AMOUNTS['plus']['yearly'],
        formattedPrice: '$' + AMOUNTS['plus']['yearly'],
        stripeId: process.env.NEXT_PUBLIC_PLUS_YEARLY_PRICE_ID!,
      },
    },
    features: [
      { label: 'Everything in Free', Icon: Layers },
      { label: 'More room for content ideas', Icon: Lightbulb },
      { label: 'Reusable content briefs', Icon: ClipboardList },
      { label: 'Brand voice preferences', Icon: SlidersHorizontal },
      { label: 'Multiple writing formats', Icon: FileText },
      { label: 'Email draft prompts', Icon: Mail },
    ],
    cta: 'Ask about this plan',
    popular: true,
  },
  {
    name: 'Studio',
    description:
      'For growing brands planning content across several channels.',
    pricing: {
      monthly: {
        amount: AMOUNTS['pro']['monthly'],
        formattedPrice: '$' + AMOUNTS['pro']['monthly'],
        stripeId: process.env.NEXT_PUBLIC_PRO_MONTHLY_PRICE_ID!,
      },
      yearly: {
        amount: AMOUNTS['pro']['yearly'],
        formattedPrice: '$' + AMOUNTS['pro']['yearly'],
        stripeId: process.env.NEXT_PUBLIC_PRO_YEARLY_PRICE_ID!,
      },
    },
    features: [
      { label: 'Everything in Creator', Icon: Layers },
      { label: 'Campaign planning concepts', Icon: Megaphone },
      { label: 'Multiple brand profiles', Icon: Contact },
      { label: 'Shared draft reviews', Icon: MessageSquare },
      { label: 'Content calendar concepts', Icon: CalendarRange },
      { label: 'Content export concepts', Icon: FileOutput },
    ],
    cta: 'Ask about this plan',
    popular: false,
  },
  {
    name: 'Agency',
    description:
      'A plan concept for agencies managing content across several brands.',
    pricing: {
      monthly: {
        amount: AMOUNTS['enterprise']['monthly'],
        formattedPrice: "Let's talk",
        stripeId: null,
      },
      yearly: {
        amount: AMOUNTS['enterprise']['yearly'],
        formattedPrice: "Let's talk",
        stripeId: null,
      },
    },
    features: [
      { label: 'Everything in Studio', Icon: Layers },
      { label: 'Client workspace concepts', Icon: Briefcase },
      { label: 'Custom content workflows', Icon: Workflow },
      { label: 'Team review concepts', Icon: Users },
      { label: 'Flexible brand organization', Icon: Folders },
    ],
    cta: 'Contact sales',
    popular: false,
  },
];
