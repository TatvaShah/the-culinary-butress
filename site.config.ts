import type { SiteConfig } from "@/lib/types";

export const site: SiteConfig = {
  name: "The Culinary Butress",
  shortName: "Culinary Butress",
  tagline: "Customized healthy, flavourful meals and in home meal prep in the Toronto area.",
  category: "Private chef and meal prep",
  schemaType: "FoodEstablishment",
  area: "Toronto, ON",
  siteUrl: "https://the-culinary-butress-ca.vercel.app",

  theme: {
    preset: "warm-food",
    colors: { accent: "#9b846d" },
    wordmark: "display",
  },

  hero: {
    eyebrow: "Private chef in Toronto",
    headline: "Customized meals, cooked in your kitchen",
    subhead: "The Culinary Butress has been serving the Toronto area for 20+ years with customized healthy, flavourful meals. The weekly routine is list, shop, cook, store and clean. Message for details, or DM for holiday catering.",
    primaryCta: { label: "Message on Instagram", href: "https://ig.me/m/theculinarybutress" },
    images: [
      { src: "/images/post-2.jpg", alt: "Blueberry oat and yogurt muffins from The Culinary Butress", width: 1440, height: 1440 },
      { src: "/images/post-17.jpg", alt: "Honey garlic salmon from The Culinary Butress", width: 1080, height: 1080 },
      { src: "/images/post-15.jpg", alt: "Mushroom and goat cheese quiche from The Culinary Butress", width: 1080, height: 1080 },
    ],
    secondaryCta: { label: "See the work", href: "#gallery" },
  },

  highlights: [
    "Serving the Toronto area for 20+ years",
    "Customized healthy, flavourful meals",
    "In home meal prep: list, shop, cook, store and clean",
    "Holiday catering, by DM",
  ],

  about: {
    title: "Welcome to The Culinary Butress",
    body: [
      "The Culinary Butress has been serving the Toronto area for 20+ years with customized healthy, flavourful meals, as listed in the bio. A recent post described the weekly routine as list, shop, cook, store and clean, tailored to each client's needs.",
      "Recent menus have included blueberry oat and yogurt muffins, beef tacos with pico, turkey stroganoff, Szechuan chicken, chicken pot pies, honey garlic salmon and mushroom goat cheese quiche. Message for details. A November post invited DMs for holiday catering. The bio also lists teaching Vinyasa and Yin.",
    ],
    image: { src: "/images/post-2.jpg", alt: "Blueberry oat and yogurt muffins from The Culinary Butress", width: 1440, height: 1440 },
  },

  menu: {
    label: "Menus",
    title: "Meal prep and catering",
    variant: "list",
    showPrices: false,
    priceNote: "Message for details. Prices were not listed on recent posts. DM for holiday catering.",
    groups: [
      {
        title: "In home meal prep",
        items: [
          { name: "Weekly in home meal prep", description: "List, shop, cook, store and clean, as posted, tailored to each client's needs." },
        ],
      },
      {
        title: "Recent menus",
        items: [
          { name: "Blueberry, oat and yogurt muffins", description: "Posted with a week of customized meals." },
          { name: "Seasoned beef with fresh pico for tacos", description: "Posted with turkey stroganoff and Mediterranean baked Basa." },
          { name: "Szechuan chicken and chicken pot pies", description: "Posted with a fall kale salad and classic apple crisp." },
          { name: "Honey garlic salmon", description: "Described as sweet and buttery in an April post." },
          { name: "Mushroom and goat cheese quiche", description: "Posted as a light dinner idea, with a side salad." },
          { name: "Holiday catering", description: "A November post invited DMs for holiday catering." },
        ],
      },
    ],
    footnote: "Message for details, or DM for holiday catering. Serving the Toronto area.",
  },

  gallery: {
    title: "Recent menus",
    items: [
      { src: "/images/post-2.jpg", width: 1440, height: 1440, alt: "Blueberry oat and yogurt muffins from The Culinary Butress", caption: "Blueberry oat and yogurt muffins", href: "https://www.instagram.com/p/DgSWztvEaqN/" },
      { src: "/images/post-17.jpg", width: 1080, height: 1080, alt: "Honey garlic salmon from The Culinary Butress", caption: "Honey garlic salmon", href: "https://www.instagram.com/p/DXVWq_YgClz/" },
      { src: "/images/post-15.jpg", width: 1080, height: 1080, alt: "Mushroom and goat cheese quiche from The Culinary Butress", caption: "Mushroom and goat cheese quiche", href: "https://www.instagram.com/p/DXm68_4EdvC/" },
      { src: "/images/post-8.jpg", width: 1440, height: 1440, alt: "Buffalo chicken quesadillas from The Culinary Butress", caption: "Buffalo chicken quesadillas", href: "https://www.instagram.com/p/DfNXHVNlCmx/" },
      { src: "/images/post-9.jpg", width: 1440, height: 1440, alt: "Honey garlic meatballs from The Culinary Butress", caption: "Honey garlic meatballs", href: "https://www.instagram.com/p/DfNXHVNlCmx/" },
      { src: "/images/post-12.jpg", width: 1440, height: 1440, alt: "Southwest quinoa salad from The Culinary Butress", caption: "Southwest quinoa salad", href: "https://www.instagram.com/p/DfC6CsNEb5G/" },
      { src: "/images/post-14.jpg", width: 1440, height: 1440, alt: "Portuguese roasted chicken and garlic potatoes from The Culinary Butress", caption: "Portuguese roasted chicken", href: "https://www.instagram.com/p/DfC6CsNEb5G/" },
      { src: "/images/post-5.jpg", width: 1440, height: 1440, alt: "A colourful weekly menu dish from The Culinary Butress", caption: "A weekly menu", href: "https://www.instagram.com/p/Dfu6KwYn9rG/" },
    ],
  },

  reels: { items: [] },

  instagram: {
    handle: "theculinarybutress",
    embeds: ["https://www.instagram.com/p/DgSWztvEaqN/", "https://www.instagram.com/p/DXVWq_YgClz/", "https://www.instagram.com/p/DXm68_4EdvC/"],
  },

  order: {
    label: "How to enquire",
    title: "Enquire about meals",
    intro: "Message for details, as listed in the bio. A November post also invited DMs for holiday catering. Serving the Toronto area.",
    headerCtaLabel: "Message",
    dmMessage: "Hi The Culinary Butress! I would like to enquire about meal prep or catering.\nDate or weekly start:\nHousehold size:\nAny dietary notes:",
    links: [
      { label: "Message on Instagram", href: "https://ig.me/m/theculinarybutress" },
    ],
    note: "Serving the Toronto area.",
  },

  reviews: { items: [] },

  faq: [
    { q: "How do I enquire?", a: "Message on Instagram for details. A November post also invited DMs for holiday catering." },
    { q: "Where do you work?", a: "The Toronto area, as listed in the bio, for 20+ years." },
    { q: "What is included?", a: "Customized healthy, flavourful meals. A recent post described the weekly routine as list, shop, cook, store and clean." },
  ],

  contact: {
    title: "Contact",
    area: "Toronto, ON",
    socials: [
      { label: "Instagram", href: "https://www.instagram.com/theculinarybutress/" },
    ],
  },

  seo: {
    title: "The Culinary Butress | Private chef in Toronto",
    description: "Customized healthy, flavourful meals and in home meal prep in the Toronto area, for 20+ years. Message for details, or DM for holiday catering.",
    keywords: ["The Culinary Butress", "private chef Toronto", "in home meal prep Toronto", "holiday catering Toronto"],
    ogPhoto: "/images/og-photo.jpg",
  },
};
