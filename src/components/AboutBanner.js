export default function AboutBanner({ acf }) {
  
    return (
    <section
      className="about-banner"
      style={{
        backgroundImage:
          "url('http://localhost/headless-wp/wordpress/wp-content/uploads/2026/05/jeremy-hynes-LfPGfCZZWVY-unsplash-150x150.jpg')",
      }}
    >
      <div className="about-banner-overlay">
        <div className="about-banner-content">
          <h1>
            {acf.heading}
          </h1>
          <p>
            {acf.desp}
          </p>
          <a href="/blog"
            target="_self"
            >
            {acf.button_text_about_banner}
          </a>
        </div>
      </div>
    </section>
  );
}