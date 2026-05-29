import styles from "../css/ServicesSection.module.css";
import DarkButton from "../../components/dark-button/DarkButton";
import ServiceCard from "./ServiceCard";
import { getHomePage, getMediaById } from "@/lib/wordpress";

export default async function ServicesSection() {
  const page = await getHomePage();
  const data = page.acf;

  const topImage = await getMediaById(data["services-background-1"]);
  const bottomImage = await getMediaById(data["services-background-2"]);
  const gradient1 = await getMediaById(data["services-gradient-1"]);
  const gradient2 = await getMediaById(data["services-gradient-2"]);

  const cards = await Promise.all(
    (data["services-card"] || []).map(async (card) => {
      const iconMedia = await getMediaById(card.icon);

      return {
        ...card,
        iconUrl: iconMedia?.source_url || null,
      };
    })
  );

  return (

    <section className={styles.services}>

      {/* TOP IMAGE */}
      <img
        className={styles.topImage}
        src={topImage?.source_url}
        alt=""
      />

      {/* GRADIENTS */}
      <div className={styles.gradientWrap}>
        <img
          className={styles.gradient1}
          src={gradient1?.source_url}
          alt=""
        />
        <img
          className={styles.gradient2}
          src={gradient2?.source_url}
          alt=""
        />
      </div>

      {/* BOTTOM IMAGE */}
      <div className={styles.bottomWrap}>
        <img
          className={styles.bottomImage}
          src={bottomImage?.source_url}
          alt=""
        />
      </div>

      {/* OVERLAY */}
      <div className={styles.overlay}>
        {/* HEADING */}
        <div className={styles.heading}>
          <h2>
            {data["services-title"]}
          </h2>

          <DarkButton
            text={data["services-button"]?.text}
            link="/services"
          />
        </div>

        {/* GRID */}

        <div className={styles.grid}>
          {cards.map((card, index) => (
            <ServiceCard
              key={index}
              icon={card.iconUrl}
              title={card.title}
              description={card.description}
            />
          ))}
        </div>

      </div>

    </section>
  );
}