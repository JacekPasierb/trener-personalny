import styles from "./Card.module.css";

export default function Card({
  children,
  className = "",
  as: Tag = "div",
}: {
  children: React.ReactNode;
  className?: string;
  as?: "div" | "article";
}) {
  return <Tag className={`${styles.card} ${className}`.trim()}>{children}</Tag>;
}
