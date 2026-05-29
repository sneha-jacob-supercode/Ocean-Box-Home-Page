import Link from "next/link";
import styles from "./DarkButton.module.css";
import Image from "next/image";

export default function DarkButton({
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
            src="/assets/button-arrow-light-blue.png"
            alt="Arrow"
            width={14}
            height={14}
        />
     </div>
    </Link>
  );
}