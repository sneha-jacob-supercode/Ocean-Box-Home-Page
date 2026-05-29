import styles from "./Footer.module.css";

import Link from "next/link";

export default function Footer() {

  return (

    <footer className={styles.footer}>

      {/* BACKGROUND SHAPE */}

      <img
        className={styles.backgroundShape}
        src="/assets/footer-background.png"
        alt=""
      />
      <div className="container">
        {/* TOP */}
        <div className={styles.top}>
          {/* LEFT */}
          <div className={styles.left}>
            <img
              className={styles.logo}
              src="/assets/logo.png"
              alt="Ocean Box"
            />
            <div className={styles.companyInfo}>
              <h4>
                About the company
              </h4>
              <p>
                At Ocean Box, our expert team is committed to delivering excellence and reliable service.
              </p>
            </div>
          </div>
          {/* RIGHT */}
          <div className={styles.right}>
            {/* NAV */}
            <div className={styles.nav}>
              <Link href="/">
                About us
              </Link>
              <Link href="/">
                Services
              </Link>
              <Link href="/">
                Contact
              </Link>
            </div>
            {/* CONTACT */}
            <div className={styles.contactSection}>
              {/* CONTACT LEFT */}
              <div className={styles.contactLeft}>

                <div className={styles.contactBlock}>

                  <span>
                    Give us a call
                  </span>

                  <div className={styles.contactRow}>

                    <img
                      src="/assets/footer-phone-icon.png"
                      alt=""
                    />

                    <a href="tel:442080928200">
                      44 208 092 8200
                    </a>

                  </div>

                </div>

                <div className={styles.contactBlock}>

                  <span>
                    Send us a mail
                  </span>

                  <div className={styles.contactRow}>

                    <img
                      src="/assets/footer-mail-icon.png"
                      alt=""
                    />

                    <a href="mailto:info@oceanbox.in">
                      info@oceanbox.in
                    </a>

                  </div>

                </div>

              </div>

              {/* CONTACT RIGHT */}

              <div className={styles.contactRight}>

                <h5>
                  Ocean Box Services India Pvt Ltd
                </h5>

                <p>
                  54 State Highway, Jasai,
                  opposite Flamingo Restaurant,
                  near Bharat Petrol Pump,
                  Uran, Navi Mumbai,
                  Maharashtra 410206
                </p>

              </div>

            </div>

          </div>

        </div>

        {/* BOTTOM */}

        <div className={styles.bottom}>

          <p>
            ©2026 OceanBox. All rights reserved
          </p>

          <div className={styles.bottomLinks}>

            <Link href="/">
              Legal notice
            </Link>

            <Link href="/">
              Privacy policy
            </Link>

          </div>

        </div>

      </div>

    </footer>
  );
}