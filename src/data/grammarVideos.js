const BASE = "https://chwnukigxuiggnhvzsuo.supabase.co/storage/v1/object/public/topik-assets/video-lessons";

const GRAMMAR_VIDEOS = {
  topic: {
    file: "grammar-topic-uz",
    seconds: 613,
    chapters: [
      ["Kirish", 0],
      ["은/는 nima?", 48],
      ["은 yoki 는?", 89],
      ["Talaffuz", 149],
      ["Mashq", 172],
      ["1-ma'no: mavzu", 206],
      ["2-ma'no: qiyoslash", 243],
      ["3-ma'no: boshqa qo'shimchalar bilan", 276],
      ["은/는 va 이/가", 304],
      ["Ko'p uchraydigan xatolar", 408],
      ["Test", 449],
      ["TOPIK'da", 525],
      ["Xulosa", 564],
    ],
  },
};

export function grammarVideo(pointId) {
  const entry = GRAMMAR_VIDEOS[pointId];
  if (!entry) return null;
  return {
    src: `${BASE}/${entry.file}.mp4`,
    poster: `${BASE}/${entry.file}.jpg`,
    subtitles: `${BASE}/${entry.file}.vtt`,
    seconds: entry.seconds,
    chapters: entry.chapters.map(([title, start]) => ({ title, start })),
  };
}
