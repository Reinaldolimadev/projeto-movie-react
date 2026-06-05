export interface Props {
  rating: number;
}

export default function StarRating(props: Props) {
  const numStars = Math.round(props.rating / 2);

  return (
    <div style={{ fontSize: "20px" }}>
      {"⭐".repeat(numStars)}
      {"☆".repeat(5 - numStars)}
    </div>
  );
}