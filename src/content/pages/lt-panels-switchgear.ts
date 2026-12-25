import { z } from 'zod';
import type { FieldSchema } from '../fields';

const imgSchema = z.object({ src: z.string().min(1), alt: z.string() });
const faqSchema = z.object({ q: z.string().min(1), a: z.string() });
const faqFields: FieldSchema[] = [
  { type: 'text', key: 'q', label: 'Question' },
  { type: 'textarea', key: 'a', label: 'Answer' },
];

export type LtPanelsSwitchgearContent = {
  hero: { image: { src: string; alt: string }; eyebrow: string; title: string; subtitle: string };
  process: { eyebrow: string; heading: string; intro: string; items: { title: string; copy: string }[] };
  split: { image: { src: string; alt: string }; caption: string; eyebrow: string; heading: string; para1: string; para2: string };
  faqs: { q: string; a: string }[];
  ctaImage: { src: string; alt: string };
};

export const LT_PANELS_SWITCHGEAR_DEFAULTS: LtPanelsSwitchgearContent = {
  hero: {
    image: { src: '/quality-images/IMG_20261021_103942.jpg', alt: 'Stacked laser-cut and welded sheet metal enclosures ready for assembly' },
    eyebrow: 'Switchgear Systems',
    title: 'LT panels and switchgear, fabricated to spec.',
    subtitle: 'LT panel and switchgear fabrication is a core part of our Unit 1 production lines — enclosures cut, formed, and welded in-house, built to the same dimensional and quality standards applied across every G Industries project.',
  },
  process: {
    eyebrow: 'Our Process',
    heading: 'From sheet stock to a finished, inspected panel',
    intro: 'LT panel and electrical panel enclosures move through the same Unit 1 production line as every other G Industries fabrication job — laser-cut and CNC-formed sheet steel, welded and finished in-house, then checked against the drawing before dispatch. The same shop handles both one-off custom panel builds and repeat batch production for standard enclosures, without reconfiguring the supply chain between the two.',
    items: [
      { title: 'Enclosure Fabrication', copy: 'Sheet steel and stainless steel cut, CNC-formed, and welded into switchgear and electrical panel enclosures.' },
      { title: 'Finishing & Assembly', copy: 'Deburring, surface treatment, and finishing before the enclosure is handed off for electrical fit-out.' },
      { title: 'Dimensional QC', copy: 'Every enclosure checked against the drawing before dispatch, under the same ISO 9001:2015 Quality Management System as all other work.' },
    ],
  },
  split: {
    image: { src: '/quality-images/IMG_20261021_103942.jpg', alt: 'Stacked laser-cut and welded sheet metal enclosures ready for assembly' },
    caption: 'Switchgear and panel enclosures staged for assembly, Unit 1',
    eyebrow: 'One Partner. Every Capability.',
    heading: 'Custom builds and batch runs, from the same shop',
    para1: 'Batch runs — from switchgear enclosures to BESS container components — move through cutting, forming, and welding stations in Unit 1 before final QC sign-off, run on machinery and equipment continuously reinvested in since 2022.',
    para2: 'The same shop handles both one-off custom panel engagements and repeat batch production for standard enclosures, serving Railways, EV, Electronics, and general industrial customers across the 25+ organizations G Industries currently supports.',
  },
  faqs: [
    { q: 'Does G Industries manufacture LT panels and switchgear?', a: 'Yes — G Industries fabricates LT panels, switchgear, and electrical panels as a core part of its Unit 1 production lines, built to the same dimensional and quality standards applied across all industrial work.' },
    { q: 'What materials are LT panel and switchgear enclosures fabricated from?', a: 'Primarily steel and stainless steel sheet stock, laser-cut and CNC-formed to the enclosure drawing before welding and finishing.' },
    { q: 'Can G Industries handle both one-off custom panel builds and batch production?', a: 'Yes — the same Unit 1 shop runs tailored, one-off enclosure builds alongside repeat batch production for standard panel assemblies, without needing a different supply chain for either.' },
    { q: 'What quality checks happen before an LT panel enclosure is delivered?', a: 'Every enclosure undergoes dimensional inspection against the drawing, backed by a documented ISO 9001:2015 Quality Management System, before it leaves the shop floor.' },
    { q: 'Which industries use G Industries’ LT panel and switchgear enclosures?', a: 'Switchgear and electrical panel enclosures support Railways, EV, Electronics, and general industrial customers — part of the same single-source fabrication process used across all six sectors G Industries serves.' },
  ],
  ctaImage: { src: '/quality-images/Factory image.png', alt: '' },
};

export const LT_PANELS_SWITCHGEAR_SCHEMA = z.object({
  hero: z.object({ image: imgSchema, eyebrow: z.string(), title: z.string(), subtitle: z.string() }),
  process: z.object({ eyebrow: z.string(), heading: z.string(), intro: z.string(), items: z.array(z.object({ title: z.string(), copy: z.string() })) }),
  split: z.object({ image: imgSchema, caption: z.string(), eyebrow: z.string(), heading: z.string(), para1: z.string(), para2: z.string() }),
  faqs: z.array(faqSchema),
  ctaImage: imgSchema,
}) satisfies z.ZodType<LtPanelsSwitchgearContent>;

export const LT_PANELS_SWITCHGEAR_FIELDS: FieldSchema[] = [
  { type: 'object', key: 'hero', label: 'Hero', fields: [
    { type: 'image', key: 'image', label: 'Image' },
    { type: 'text', key: 'eyebrow', label: 'Eyebrow' },
    { type: 'text', key: 'title', label: 'Title' },
    { type: 'textarea', key: 'subtitle', label: 'Subtitle' },
  ] },
  { type: 'object', key: 'process', label: 'Process section', fields: [
    { type: 'text', key: 'eyebrow', label: 'Eyebrow' },
    { type: 'text', key: 'heading', label: 'Heading' },
    { type: 'textarea', key: 'intro', label: 'Intro' },
    { type: 'list', key: 'items', label: 'Cards (icons fixed — edit text only, do not add/remove)', itemFields: [
      { type: 'text', key: 'title', label: 'Title' },
      { type: 'textarea', key: 'copy', label: 'Description' },
    ] },
  ] },
  { type: 'object', key: 'split', label: 'Capability split section', fields: [
    { type: 'image', key: 'image', label: 'Image' },
    { type: 'text', key: 'caption', label: 'Image caption' },
    { type: 'text', key: 'eyebrow', label: 'Eyebrow' },
    { type: 'text', key: 'heading', label: 'Heading' },
    { type: 'textarea', key: 'para1', label: 'Paragraph 1' },
    { type: 'textarea', key: 'para2', label: 'Paragraph 2' },
  ] },
  { type: 'list', key: 'faqs', label: 'FAQs', addLabel: 'Add FAQ', itemFields: faqFields },
  { type: 'image', key: 'ctaImage', label: 'Bottom CTA background image' },
];
