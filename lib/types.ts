export type Category =
  | "marsiya"
  | "nauha"
  | "salaam"
  | "madeh"
  | "naat"
  | "qasida"
  | "dua"
  | "munajaat"
  | "tasbeeh";
export type Lyric = {
  original: string;
  transliteration?: string;
  translation?: string;
  time?: number;
};
export type Track = {
  id: string;
  title: string;
  titleLisanUdDawat: string;
  category: Category;
  occasion: string;
  reciter: string;
  source: "youtube" | "audio";
  youtubeId: string | null;
  audioUrl: string | null;
  sourceCredit: string;
  sourceLink: string;
  sourceChannelLink?: string;
  lyrics: Lyric[];
  duration: string;
  tags: string[];
  addedAt: string;
};
