import styles from "../css/LogisticsSection.module.css";
import LightButton from "../../components/light-button/LightButton";
import { getHomePage, getMediaById } from "@/lib/wordpress";
import { parseHighlight } from "@/lib/parseHighlight";

export default async function LogisticsSection() {
  const page = await getHomePage();
  const data = page.acf;

  const backgroundImage = await getMediaById(
    data["logistics-background-1"]
  );
  return (
    <section className={styles.logistics}>
      <img
        className={styles.warehouseOutline}
        src={backgroundImage?.source_url}
        alt=""
      />
      <div className="container">
        <div className={styles.wrapper}>
          <div className={styles.heading}>
            <h2>
              {parseHighlight(data["logistics-title"])}
            </h2>
          </div>
          <div className={styles.content}>
            <p>
              {data["logistics-description"]}
            </p>
            <LightButton
              text={data["logistics-button"]?.text}
              link="/services"
            />
          </div>
        </div>
      </div>
    </section>
  );
}