import styles from "../css/ServiceCard.module.css";

export default function ServiceCard({
  icon,
  title,
  description,
}) 

{
  return (
    <div className={styles.card}>
      <img className={styles.icon} src={icon} alt=""/>
      <h3 className={styles.title}>
        {title}
      </h3>
      <p className={styles.description}>
        {description}
      </p>
    </div>
  );
}