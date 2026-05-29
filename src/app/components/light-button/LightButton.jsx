import Link from "next/link";
import styles from "./LightButton.module.css";
import Image from "next/image";

export default function LightButton({
  text,
  link = "/",
}) {

  return (
    <Link
      href={link}
      className={styles.button}
    >
      {text}
    <div className={styles.arrowCircle}>
        <Image
            src="/assets/button-arrow-dark-blue-2.png"
            alt="Arrow"
            width={14}
            height={14}
        />
     </div>
    </Link>
  );
}