export type StoryPage = {
  id: string;
  type: "cover" | "story" | "quote" | "ending" | "full";
  title: string;
  body: string;
  image: string;
};

/** Real production samples — full pages already designed in the artwork. */
export const sampleStorybookPages: StoryPage[] = [
  {
    id: "cover",
    type: "full",
    title: "너와 함께한 일상이 더 특별해졌어",
    body: "지우와 하민의 이야기",
    image: "/demo/sample-cover.jpeg",
  },
  {
    id: "chapter",
    type: "full",
    title: "우리의 일상에 스며든 행복",
    body: "CHAPTER 07 — 함께하는 모든 순간이 소중하다",
    image: "/demo/sample-chapter.jpeg",
  },
];
