export const reviews = [
  { id: 1, title: "인터스텔라", content: "음악이 정말 좋았다", rating: 5 },
  { id: 2, title: "기생충", content: "마지막까지 긴장됐다", rating: 4 },
  { id: 3, title: "라라랜드", content: "색감이 예뻤다", rating: 3 },
];

export async function addReview(review) {
  await new Promise((resolve) => setTimeout(resolve, 1000));
  reviews.push({ id: Date.now(), ...review });
}