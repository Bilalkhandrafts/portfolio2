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
    projects: [
      { title: "Explanation 1", video: "/videos/explanation-1.mp4", image: "/videos/explanation-1.jpg" },
      { title: "Explanation 2", video: "/videos/explanation-2.mp4", image: "/videos/explanation-2.jpg" },
      { title: "Bilal creative edit", video: "/videos/bilal-creative.mp4", image: "/videos/bilal-creative.jpg" },
      { title: "Explanation 3", video: "/videos/explanation-3.mp4", image: "/videos/explanation-3.jpg" },
    ],
  },
  {
    id: "motion",
    label: "Motion and animation",
    heading: "Wait, there’s motion and animation too",
    layout: "portrait",
    slots: 4,
    decoration: { name: "motion-mark", width: 43, height: 22 },
    projects: [
      { title: "Motion V3", video: "/videos/motion-1.mp4", image: "/videos/motion-1.jpg" },
      { title: "Comp 1", video: "/videos/motion-comp.mp4", image: "/videos/motion-comp.jpg" },
      { title: "Motion V4", video: "/videos/motion-2.mp4", image: "/videos/motion-2.jpg" },
      { title: "Final", video: "/videos/motion-final.mp4", image: "/videos/motion-final.jpg" },
    ],
  },
  {
    id: "graphics",
    label: "Graphics",
    heading: "Oh yes, I do graphics and social media as well",
    layout: "square",
    slots: 4,
    projects: [
      { title: "Website loading — social media post", image: "/graphics/social-1.jpg" },
      { title: "Crypto slang — social media post", image: "/graphics/social-2.jpg" },
      { title: "Project timeline — social media post", image: "/graphics/social-3.jpg" },
      { title: "Startup microservices — social media post", image: "/graphics/social-4.jpg" },
      { title: "Dog food carousel — Prioritise Protein", image: "/graphics/dog-food-1.jpg" },
      { title: "Dog food carousel — Support Joint Health", image: "/graphics/dog-food-2.jpg" },
      { title: "Dog food carousel — Watch Calories, Not Nutrition", image: "/graphics/dog-food-3.jpg" },
      { title: "Dog food carousel — Ageing Is Inevitable", image: "/graphics/dog-food-4.jpg" },
      { title: "SMOOR — Valentine's Range", image: "/graphics/smoor-1.jpg" },
      { title: "SMOOR — Hello February", image: "/graphics/smoor-2.jpg" },
      { title: "SMOOR — Custom Branding", image: "/graphics/smoor-3.jpg" },
      { title: "SMOOR — Something Special", image: "/graphics/smoor-4.jpg" },
      { title: "SMOOR — Women's Day Hampers", image: "/graphics/smoor-5.jpg" },
      { title: "SMOOR — Baileys-inspired Desserts", image: "/graphics/smoor-6.jpg" },
      { title: "SMOOR — Leave a Love Note", image: "/graphics/smoor-7.jpg" },
      { title: "SMOOR — Say More", image: "/graphics/smoor-8.jpg" },
      { title: "Diamond Soiree — One Ring", image: "/graphics/jewellery-1.png" },
      { title: "Diamond Soiree — She's Done Waiting", image: "/graphics/jewellery-2.png" },
      { title: "Diamond Soiree — The Big Question", image: "/graphics/jewellery-3.jpg" },
    ],
  },
  {
    id: "ui",
    label: "Web design",
    heading: "Recently playing with UI too",
    layout: "wide",
    slots: 1,
    projects: [
      {
        title: "Bilal Khan — Portfolio UI concept",
        image: "/ui/portfolio-showcase.png",
        description: "A desktop and mobile portfolio concept bringing together video edits, motion, graphics, and social media design.",
      },
    ],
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
