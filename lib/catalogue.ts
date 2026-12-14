import type { Category } from "./types";
export const categories: {
  slug: Category;
  name: string;
  arabic: string;
  description: string;
  color: string;
}[] = [
  {
    slug: "marsiya",
    name: "Marsiya",
    arabic: "مرثية",
    description: "In remembrance of Imam Husain AS",
    color: "green",
  },
  {
    slug: "nauha",
    name: "Nauha",
    arabic: "نوحة",
    description: "Voices of love and lament",
    color: "maroon",
  },
  {
    slug: "salaam",
    name: "Salaam",
    arabic: "سلام",
    description: "Salutations from the heart",
    color: "ochre",
  },
  {
    slug: "madeh",
    name: "Madeh",
    arabic: "مدح",
    description: "Verses of praise and devotion",
    color: "green",
  },
  {
    slug: "naat",
    name: "Naat",
    arabic: "نعت",
    description: "In praise of Rasulullah SAW",
    color: "ochre",
  },
  {
    slug: "qasida",
    name: "Qasida",
    arabic: "قصيدة",
    description: "A tradition of sacred poetry",
    color: "maroon",
  },
  {
    slug: "dua",
    name: "Dua",
    arabic: "دعاء",
    description: "Prayers for every day",
    color: "green",
  },
  {
    slug: "munajaat",
    name: "Munajaat",
    arabic: "مناجاة",
    description: "Quiet moments of supplication",
    color: "maroon",
  },
  {
    slug: "tasbeeh",
    name: "Tasbeeh",
    arabic: "تسبيح",
    description: "Find stillness in remembrance",
    color: "ochre",
  },
];
export const occasions: Record<string, string> = {
  "ashara-mubaraka": "Ashara Mubaraka",
  chehlum: "Chehlum",
  "urs-mubarak": "Urs Mubarak",
  milad: "Milad",
  ramadan: "Ramadan",
  "daily-duas": "Daily Duas",
  misc: "Miscellaneous",
};
