export type Project = {
  title: string;
  description?: string;
  image?: string;
  imageHeight?: number;
  thumbnail?: string;
  video?: string;
  preview?: string;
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
      {
        title: "Explanation 1",
        video: "/videos/explanation-1.mp4",
        preview: "/videos/previews/explanation-1.mp4",
        image: "/videos/explanation-1.jpg",
      },
      {
        title: "Explanation 2",
        video: "/videos/explanation-2.mp4",
        preview: "/videos/previews/explanation-2.mp4",
        image: "/videos/explanation-2.jpg",
      },
      {
        title: "Bilal creative edit",
        video: "/videos/bilal-creative.mp4",
        preview: "/videos/previews/bilal-creative.mp4",
        image: "/videos/bilal-creative.jpg",
      },
      {
        title: "Explanation 3",
        video: "/videos/explanation-3.mp4",
        preview: "/videos/previews/explanation-3.mp4",
        image: "/videos/explanation-3.jpg",
      },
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
      {
        title: "Motion V3",
        video: "/videos/motion-1.mp4",
        preview: "/videos/previews/motion-1.mp4",
        image: "/videos/motion-1.jpg",
      },
      {
        title: "Comp 1",
        video: "/videos/motion-comp.mp4",
        preview: "/videos/previews/motion-comp.mp4",
        image: "/videos/motion-comp.jpg",
      },
      {
        title: "Motion V4",
        video: "/videos/motion-2.mp4",
        preview: "/videos/previews/motion-2.mp4",
        image: "/videos/motion-2.jpg",
      },
      {
        title: "Final",
        video: "/videos/motion-final.mp4",
        preview: "/videos/previews/motion-final.mp4",
        image: "/videos/motion-final.jpg",
      },
    ],
  },
  {
    id: "graphics",
    label: "Graphics",
    heading: "Oh yes, I do graphics and social media as well",
    layout: "square",
    slots: 4,
    projects: [
      {
        title: "Dog food carousel — Prioritise Protein",
        image: "/graphics/optimized/dog-food-1.webp",
        thumbnail: "/graphics/optimized/dog-food-1-thumb.webp",
      },
      {
        title: "Dog food carousel — Support Joint Health",
        image: "/graphics/optimized/dog-food-2.webp",
        thumbnail: "/graphics/optimized/dog-food-2-thumb.webp",
      },
      {
        title: "Dog food carousel — Watch Calories, Not Nutrition",
        image: "/graphics/optimized/dog-food-3.webp",
        thumbnail: "/graphics/optimized/dog-food-3-thumb.webp",
      },
      {
        title: "Dog food carousel — Ageing Is Inevitable",
        image: "/graphics/optimized/dog-food-4.webp",
        thumbnail: "/graphics/optimized/dog-food-4-thumb.webp",
      },
      {
        title: "SMOOR — Valentine's Range",
        image: "/graphics/optimized/smoor-1.webp",
        thumbnail: "/graphics/optimized/smoor-1-thumb.webp",
      },
      {
        title: "SMOOR — Hello February",
        image: "/graphics/optimized/smoor-2.webp",
        thumbnail: "/graphics/optimized/smoor-2-thumb.webp",
      },
      {
        title: "SMOOR — Custom Branding",
        image: "/graphics/optimized/smoor-3.webp",
        thumbnail: "/graphics/optimized/smoor-3-thumb.webp",
      },
      {
        title: "SMOOR — Something Special",
        image: "/graphics/optimized/smoor-4.webp",
        thumbnail: "/graphics/optimized/smoor-4-thumb.webp",
      },
      {
        title: "SMOOR — Women's Day Hampers",
        image: "/graphics/optimized/smoor-5.webp",
        thumbnail: "/graphics/optimized/smoor-5-thumb.webp",
      },
      {
        title: "SMOOR — Baileys-inspired Desserts",
        image: "/graphics/optimized/smoor-6.webp",
        thumbnail: "/graphics/optimized/smoor-6-thumb.webp",
      },
      {
        title: "SMOOR — Leave a Love Note",
        image: "/graphics/optimized/smoor-7.webp",
        thumbnail: "/graphics/optimized/smoor-7-thumb.webp",
      },
      {
        title: "SMOOR — Say More",
        image: "/graphics/optimized/smoor-8.webp",
        thumbnail: "/graphics/optimized/smoor-8-thumb.webp",
      },
      {
        title: "Diamond Soiree — One Ring",
        image: "/graphics/optimized/jewellery-1.webp",
        thumbnail: "/graphics/optimized/jewellery-1-thumb.webp",
      },
      {
        title: "Diamond Soiree — She's Done Waiting",
        image: "/graphics/optimized/jewellery-2.webp",
        thumbnail: "/graphics/optimized/jewellery-2-thumb.webp",
      },
      {
        title: "Diamond Soiree — The Big Question",
        image: "/graphics/optimized/jewellery-3.webp",
        thumbnail: "/graphics/optimized/jewellery-3-thumb.webp",
      },
      {
        title: "Website loading — social media post",
        image: "/graphics/optimized/social-1.webp",
        thumbnail: "/graphics/optimized/social-1-thumb.webp",
      },
      {
        title: "Crypto slang — social media post",
        image: "/graphics/optimized/social-2.webp",
        thumbnail: "/graphics/optimized/social-2-thumb.webp",
      },
      {
        title: "Project timeline — social media post",
        image: "/graphics/optimized/social-3.webp",
        thumbnail: "/graphics/optimized/social-3-thumb.webp",
      },
      {
        title: "Startup microservices — social media post",
        image: "/graphics/optimized/social-4.webp",
        thumbnail: "/graphics/optimized/social-4-thumb.webp",
      },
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
        title: "UI Design for WrathCode ? Crypto Exchange",
        image: "/ui/wrathcode-crypto.webp",
        imageHeight: 10062,
        description:
          "WrathCode crypto exchange website UI with purple gradients, trading features, and service sections.",
        href: "https://wrathcode.com/",
      },
      {
        title: "UI Design for WrathCode ? Web & App Development",
        image: "/ui/wrathcode-web.webp",
        imageHeight: 8556,
        description:
          "WrathCode web and mobile app development website UI with service cards, a process timeline, and industry showcases.",
        href: "https://wrathcode.in/",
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
