export type Project = {
  title: string;
  description?: string;
  image?: string;
  video?: string;
  href?: string;
};

export type Collection = {
  id: string;
  label: string;
  heading: string;
  layout: "portrait" | "square" | "wide";
  slots: number;
  decoration?: { name: string; width: number; height: number };
  projects: readonly Project[];
};

export const contact = {
  phone: "+91 8829998233",
  telephone: "+918829998233",
  email: "bilalkhandesign@gmail.com",
};

export const collections: readonly Collection[] = [
  {
    id: "video-edits",
    label: "Video edits",
    heading: "Welcome to my creative world, Video edits",
    layout: "portrait",
    slots: 4,
    decoration: { name: "edit-mark", width: 39, height: 23 },
    projects: [],
  },
  {
    id: "motion",
    label: "Motion and animation",
    heading: "Wait, there’s motion and animation too",
    layout: "portrait",
    slots: 4,
    decoration: { name: "motion-mark", width: 43, height: 22 },
    projects: [],
  },
  {
    id: "graphics",
    label: "Graphics",
    heading: "Oh yes, I do graphics and social media as well",
    layout: "square",
    slots: 4,
    projects: [],
  },
  {
    id: "ui",
    label: "Web design",
    heading: "Recently playing with UI too",
    layout: "wide",
    slots: 1,
    projects: [],
  },
];

export const brands = [
  { name: "Signature brand mark", width: 81, height: 43 },
  { name: "Chalo Bus", width: 91, height: 28 },
  { name: "misa", width: 66, height: 37 },
  { name: "WeSchool – Welingkar Education", width: 94, height: 35 },
  { name: "Complimento", width: 91, height: 27 },
  { name: "SMOOR", width: 78, height: 30 },
];
