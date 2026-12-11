import { z } from 'zod';
import type { FieldSchema } from '../fields';

export type HeaderNavItem = {
  label: string;
  href: string;
  children: { label: string; href: string }[];
};

export type HeaderContent = {
  logo: { src: string; alt: string };
  contact: { phone: string; phoneHref: string; email: string; emailHref: string };
  navItems: HeaderNavItem[];
  ctaLabel: string;
  ctaHref: string;
};

export const HEADER_DEFAULTS: HeaderContent = {
  logo: { src: '/quality-images/logo.png', alt: 'G Industries logo' },
  contact: {
    phone: '+91 89776 50585',
    phoneHref: 'tel:+918977650585',
    email: 'mvskiran@gindustries.co.in',
    emailHref: 'mailto:mvskiran@gindustries.co.in',
  },
  navItems: [
    { label: 'About', href: '/about', children: [] },
    {
      label: 'Capabilities',
      href: '',
      children: [
        { label: 'Engineering & Design', href: '/engineering-design' },
        { label: 'Manufacturing & Fabrication', href: '/manufacturing-fabrication' },
        { label: 'Machinery & Equipment', href: '/machinery' },
      ],
    },
    {
      label: 'Industries',
      href: '',
      children: [
        { label: 'Industries We Serve', href: '/industries' },
        { label: 'BESS Solutions', href: '/bess-solutions' },
      ],
    },
    { label: 'Products', href: '/products', children: [] },
    { label: 'Facilities', href: '/facilities', children: [] },
    { label: 'Projects', href: '/projects', children: [] },
    { label: 'Quality', href: '/quality-certifications', children: [] },
    { label: 'Clients', href: '/clients', children: [] },
    { label: 'Blog', href: '/blog', children: [] },
    { label: 'Contact', href: '/contact', children: [] },
  ],
  ctaLabel: 'Talk to Us',
  ctaHref: '/contact',
};

const navChildSchema = z.object({ label: z.string().min(1), href: z.string().min(1) });
const navItemSchema = z.object({ label: z.string().min(1), href: z.string(), children: z.array(navChildSchema) });

export const HEADER_SCHEMA = z.object({
  logo: z.object({ src: z.string().min(1), alt: z.string() }),
  contact: z.object({
    phone: z.string(), phoneHref: z.string(), email: z.string(), emailHref: z.string(),
  }),
  navItems: z.array(navItemSchema),
  ctaLabel: z.string().min(1),
  ctaHref: z.string().min(1),
}) satisfies z.ZodType<HeaderContent>;

export const HEADER_FIELDS: FieldSchema[] = [
  { type: 'image', key: 'logo', label: 'Logo' },
  {
    type: 'object', key: 'contact', label: 'Header contact details (shown on desktop next to the menu)', fields: [
      { type: 'text', key: 'phone', label: 'Phone (displayed text)' },
      { type: 'url', key: 'phoneHref', label: 'Phone link', hint: 'e.g. tel:+918977650585' },
      { type: 'text', key: 'email', label: 'Email (displayed text)' },
      { type: 'url', key: 'emailHref', label: 'Email link', hint: 'e.g. mailto:you@company.com' },
    ],
  },
  {
    type: 'list',
    key: 'navItems',
    label: 'Navigation items',
    addLabel: 'Add nav item',
    itemFields: [
      { type: 'text', key: 'label', label: 'Label' },
      { type: 'url', key: 'href', label: 'Link', hint: 'Leave blank if this item only has dropdown sub-items below' },
      {
        type: 'list',
        key: 'children',
        label: 'Dropdown sub-items',
        addLabel: 'Add sub-item',
        itemFields: [
          { type: 'text', key: 'label', label: 'Label' },
          { type: 'url', key: 'href', label: 'Link' },
        ],
      },
    ],
  },
  { type: 'text', key: 'ctaLabel', label: 'Button text' },
  { type: 'url', key: 'ctaHref', label: 'Button link' },
];
