import styles from "./Badge.module.css";

export default function Badge({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <span className={`${styles.badge} ${className}`.trim()}>{children}</span>;
}
