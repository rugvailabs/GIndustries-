import { z } from 'zod';
import type { FieldSchema } from '../fields';

const imgSchema = z.object({ src: z.string().min(1), alt: z.string() });
const faqSchema = z.object({ q: z.string().min(1), a: z.string() });
const faqFields: FieldSchema[] = [
  { type: 'text', key: 'q', label: 'Question' },
  { type: 'textarea', key: 'a', label: 'Answer' },
];

export type EvChargerManufacturingContent = {
  hero: { image: { src: string; alt: string }; eyebrow: string; title: string; subtitle: string };
  process: { eyebrow: string; heading: string; intro: string; items: { title: string; copy: string }[] };
  split: { image: { src: string; alt: string }; caption: string; eyebrow: string; heading: string; para1: string; para2: string };
  specs: { tag: string; title: string; copy: string }[];
  faqs: { q: string; a: string }[];
  ctaImage: { src: string; alt: string };
};

export const EV_CHARGER_MANUFACTURING_DEFAULTS: EvChargerManufacturingContent = {
  hero: {
    image: { src: '/quality-images/IMG_20261021_103942.jpg', alt: 'Stacked laser-cut and welded sheet metal enclosures ready for assembly' },
    eyebrow: 'Electric Vehicles',
    title: 'EV charger manufacturing, built to the same standard.',
    subtitle: 'G Industries manufactures the 15 AMP EV Electric Bike Charger — precision CNC machining and EV enclosures engineered through the same CAD-to-QC process used across every project.',
  },
  process: {
    eyebrow: 'Our Process',
    heading: 'From CAD model to a finished, tested charger',
    intro: 'EV charger manufacturing runs through the same single-source Design → Simulate → Fabricate → Finish process as every other G Industries project — precision CNC machining and enclosure fabrication at the Unit 1 Hyderabad facility, inspected under the same ISO 9001:2015 Quality Management System applied across all industrial work.',
    items: [
      { title: 'Precision CNC Machining', copy: 'EV enclosures and structural components CNC-machined and formed to the CAD model.' },
      { title: 'Enclosure Fabrication', copy: 'Steel and stainless steel enclosures cut, formed, and welded in-house at Unit 1.' },
      { title: 'Quality & Compliance', copy: 'Every unit inspected against the drawing before dispatch, under the same ISO 9001:2015 Quality Management System as all other work.' },
    ],
  },
  split: {
    image: { src: '/quality-images/IMG_20261021_103942.jpg', alt: 'Stacked laser-cut and welded sheet metal enclosures ready for assembly' },
    caption: 'Enclosure fabrication for EV components, Unit 1',
    eyebrow: 'One Partner. Every Capability.',
    heading: 'EV manufacturing, part of a single-source process',
    para1: 'G Industries manufactured custom BESS containers for Medha Servo Drives, a project spanning Railways, EV, and energy-storage work — the same single-source design, simulation, fabrication, and finishing process that underpins EV charger and enclosure manufacturing.',
    para2: 'EV work sits alongside Railways, Electronics, Agri-Tech, Laboratory Equipment, and Switchgear Systems as part of the 25+ organizations G Industries currently supports across six sectors, all through the same Design → Simulate → Fabricate → Finish process regardless of industry.',
  },
  specs: [
    { tag: '15 A', title: 'EV Electric Bike Charger', copy: 'Manufactured in-house as part of the G Industries EV product line.' },
  ],
  faqs: [
    { q: 'Does G Industries manufacture EV chargers?', a: 'Yes — G Industries manufactures the 15 AMP EV Electric Bike Charger, built through the same CAD-to-QC process used across every project.' },
    { q: 'Does G Industries provide precision CNC machining for EV components?', a: 'Yes — G Industries fabricates precision CNC-machined and formed EV enclosures and structural components, engineered through the same CAD-to-QC process — design, simulation, fabrication, and finishing — used across every project.' },
    { q: 'Has G Industries delivered EV-related work for a real project?', a: 'Yes — G Industries manufactured custom BESS containers for Medha Servo Drives, a project spanning Railways, EV, and energy-storage applications.' },
    { q: 'What quality checks happen before an EV charger or enclosure is delivered?', a: 'Every unit undergoes dimensional inspection against the drawing, backed by a documented ISO 9001:2015 Quality Management System, before it leaves the shop floor.' },
    { q: 'Can G Industries take on a custom EV component project outside the standard charger line?', a: 'Yes — the same CAD design, CNC machining, and fabrication capability behind the EV charger applies to most EV enclosure and structural component needs. Share your project details through the Contact page and the team will confirm fit.' },
  ],
  ctaImage: { src: '/quality-images/Factory image.png', alt: '' },
};

export const EV_CHARGER_MANUFACTURING_SCHEMA = z.object({
  hero: z.object({ image: imgSchema, eyebrow: z.string(), title: z.string(), subtitle: z.string() }),
  process: z.object({ eyebrow: z.string(), heading: z.string(), intro: z.string(), items: z.array(z.object({ title: z.string(), copy: z.string() })) }),
  split: z.object({ image: imgSchema, caption: z.string(), eyebrow: z.string(), heading: z.string(), para1: z.string(), para2: z.string() }),
  specs: z.array(z.object({ tag: z.string(), title: z.string(), copy: z.string() })),
  faqs: z.array(faqSchema),
  ctaImage: imgSchema,
}) satisfies z.ZodType<EvChargerManufacturingContent>;

export const EV_CHARGER_MANUFACTURING_FIELDS: FieldSchema[] = [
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
  { type: 'list', key: 'specs', label: 'Product spec cards', addLabel: 'Add spec', itemFields: [
    { type: 'text', key: 'tag', label: 'Tag' },
    { type: 'text', key: 'title', label: 'Title' },
    { type: 'textarea', key: 'copy', label: 'Description' },
  ] },
  { type: 'list', key: 'faqs', label: 'FAQs', addLabel: 'Add FAQ', itemFields: faqFields },
  { type: 'image', key: 'ctaImage', label: 'Bottom CTA background image' },
];
