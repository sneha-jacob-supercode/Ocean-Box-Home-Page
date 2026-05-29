import styles from "./Nav.module.css";
import Link from "next/link";
import DarkButton from "../dark-button/DarkButton";

export default function Nav() {

  return (
    <header className={styles.navbar}>
      <div className="container">
        <div className={styles.wrapper}>
          {/* LOGO */}
          <Link
            href="/"
            className={styles.logoWrap}
          >
            <img
              className={styles.logo}
              src="/assets/logo.png"
              alt="Ocean Box"
            />
          </Link>
          {/* NAV LINKS */}
          <nav className={styles.navLinks}>
            <Link href="/">
              About us
            </Link>
            <Link href="/">
              Services
            </Link>
          </nav>

          {/* BUTTON */}

          <DarkButton
            text="Contact Us"
            link="/contact"
          />

        </div>
      </div>
    </header>
  );
}