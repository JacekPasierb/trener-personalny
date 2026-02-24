import styles from "./Container.module.css";

export default function Container({
  children,
  className = "",
  size = "default",
}: {
  children: React.ReactNode;
  className?: string;
  size?: "narrow" | "default" | "wide";
}) {
  return (
    <div className={`${styles.container} ${styles[size]} ${className}`.trim()}>
      {children}
    </div>
  );
}
