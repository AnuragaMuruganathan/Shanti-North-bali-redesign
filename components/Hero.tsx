import { ResponsiveImage } from './ResponsiveImage';

export function Hero() {
  return (
    <section id="home" className="frame hero" aria-labelledby="hero-title">
      <div className="hero-media">
        <ResponsiveImage
          base="/images/hero-joglo"
          alt="Guest beside the Shanti pool surrounded by tropical flowers"
          sizes="(max-width: 767px) 100vw, 64vw"
          width={1440}
          height={960}
          eager
          position="52% center"
        />
      </div>
      <div className="hero-copy">
        <h1 id="hero-title">
          <span>Shanti Natural</span>
          <span>Panorama View</span>
        </h1>
        <p>Hotel, bar and restaurant in Sambangan, North Bali.</p>
        <div className="hero-actions">
          <a className="button button-gold" href="#contact">Reserve your stay</a>
          <a className="text-link" href="#villas">Explore the villas</a>
        </div>
        <ul className="hero-details" aria-label="Highlights">
          <li>Mountain and valley views</li>
          <li>Waterfalls within walking distance</li>
          <li>Personal service, day and night</li>
        </ul>
      </div>
    </section>
  );
}
