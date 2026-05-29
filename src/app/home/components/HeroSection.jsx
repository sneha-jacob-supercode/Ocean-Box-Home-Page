import styles from "../css/HeroSection.module.css";
import LightButton from "../../components/light-button/LightButton";
import { getHomePage, getMediaById } from "@/lib/wordpress";
import { parseHighlight } from "@/lib/parseHighlight";

export default async function HeroSection() {
  const page = await getHomePage();
  const data = page.acf;

  const skyImage = await getMediaById(data["banner-background-1"]);
  const containerImage = await getMediaById(data["banner-background-2"]);

  return (

    <section className={styles.hero}>

      <img
        className={styles.heroSky}
        src={skyImage?.source_url}
        alt=""
      />
      <img
        className={styles.heroContainer}
        src={containerImage?.source_url}
        alt="Ocean Box Container"
      />
      <div className="container">
        <div className={styles.heroContent}>
          <h1>
            {parseHighlight(data["banner-title"])}
          </h1>
          <p>
            {data["banner-description"]}
          </p>
          <LightButton
            text={data["banner-button"]?.text}
            link="/about"
          />
        </div>
      </div>
    </section>
  );
}
