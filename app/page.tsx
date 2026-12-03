import { Hero } from '@/components/Hero';
import { RoomExplorer } from '@/components/RoomExplorer';
import { ExperienceExplorer } from '@/components/ExperienceExplorer';
import { ContactForm } from '@/components/ContactForm';
import { ResponsiveImage } from '@/components/ResponsiveImage';
import { facilities, gallery, testimonials } from '@/lib/data';

export default function Home() {
  return (
    <main id="content">
      <Hero />

      <section id="about" className="frame about" aria-labelledby="about-title">
        <div className="shell about-layout">
          <div className="about-copy">
            <h2 id="about-title">Healing your soul with nature</h2>
            <p>Shanti means peace. Mountains, the Banyumala River and rice terraces surround our quiet corner of Sambangan.</p>
            <div className="about-facts">
              <article>
                <h3>A peaceful beginning</h3>
                <p>Ida Bagus Puja Erawan found this land in 2000 and preserved its natural energy.</p>
              </article>
              <article>
                <h3>Living heritage</h3>
                <p>Our 150-year-old Royal Joglo and Shanti Joglo were carefully moved from central Java.</p>
              </article>
              <article>
                <h3>Lighter on nature</h3>
                <p>Bamboo straws and glass bottles reduce plastic across the resort.</p>
              </article>
            </div>
          </div>
          <div className="about-images">
            <figure className="about-main-image">
              <ResponsiveImage
                base="/images/about-view"
                alt="Mountain panorama from Shanti North Bali"
                sizes="(max-width: 767px) 100vw, 34vw"
                width={1440}
                height={960}
              />
            </figure>
            <figure className="about-side-image">
              <ResponsiveImage
                base="/images/pavilion"
                alt="Shanti nature pavilion surrounded by tropical gardens"
                sizes="(max-width: 767px) 50vw, 18vw"
                width={1440}
                height={808}
              />
              <figcaption>Aling-Aling, Kroya, Kembar, Pucuk and Blue Lagoon are nearby.</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section id="villas" className="frame villas" aria-labelledby="villas-title">
        <div className="shell">
          <RoomExplorer />
        </div>
      </section>

      <section id="facilities" className="frame facilities" aria-labelledby="facilities-title">
        <div className="shell facilities-shell">
          <div className="section-heading">
            <h2 id="facilities-title">Facilities in nature</h2>
            <p>Everything you need for an unhurried North Bali stay.</p>
          </div>
          <div className="facility-grid">
            {facilities.map((facility) => (
              <article className="facility-card" key={facility.name}>
                <div className="facility-image">
                  <ResponsiveImage
                    base={`/images/${facility.image}`}
                    alt={facility.name}
                    sizes="(max-width: 767px) 50vw, 20vw"
                    width={facility.width}
                    height={facility.height}
                    large={facility.large}
                  />
                </div>
                <div className="facility-copy">
                  <h3>{facility.name}</h3>
                  <p>{facility.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="experiences" className="frame experiences" aria-labelledby="experiences-title">
        <div className="shell experiences-shell">
          <div className="section-heading">
            <h2 id="experiences-title">Explore North Bali</h2>
            <p>Guided activities arranged with Shanti’s local team.</p>
          </div>
          <ExperienceExplorer />
        </div>
      </section>

      <section id="gallery" className="frame gallery" aria-labelledby="gallery-title">
        <div className="shell gallery-shell">
          <div className="section-heading">
            <h2 id="gallery-title">Captured at Shanti</h2>
            <p>Carved interiors, garden corners, local flavours and time by the pool.</p>
          </div>
          <div className="gallery-grid">
            {gallery.map((image) => (
              <figure className={image.className} key={image.image}>
                <ResponsiveImage
                  base={`/images/${image.image}`}
                  alt={image.alt}
                  sizes="(max-width: 767px) 50vw, 34vw"
                  width={image.width}
                  height={image.height}
                  large={false}
                />
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section id="reviews" className="frame reviews" aria-labelledby="reviews-title">
        <div className="shell reviews-shell">
          <div className="section-heading">
            <h2 id="reviews-title">Guest stories</h2>
            <p>Kind words from travellers who stayed at Shanti.</p>
          </div>
          <div className="review-grid">
            {testimonials.map((testimonial) => (
              <figure key={testimonial.name}>
                <blockquote>“{testimonial.quote}”</blockquote>
                <figcaption>
                  <strong>{testimonial.name}</strong>
                  <span>Guest</span>
                </figcaption>
              </figure>
            ))}
          </div>
          <a className="button button-gold reviews-cta" href="#contact">Plan your stay</a>
        </div>
      </section>

      <section id="contact" className="contact" aria-labelledby="contact-title">
        <div className="shell contact-layout">
          <div className="contact-copy">
            <h2 id="contact-title">Book your stay at Shanti</h2>
            <p>Our team is available around the clock for rooms, dining and local experiences.</p>
            <address>
              <a href="tel:+628123824800">+62 812 382 4800</a>
              <a href="mailto:info@shantinorthbali.com">info@shantinorthbali.com</a>
              <span>Jl. Raya Desa Sambangan, Sukasada, Buleleng, Bali 81161</span>
            </address>
          </div>
          <figure className="contact-image">
            <ResponsiveImage
              base="/images/dining"
              alt="Balinese dishes and drinks at Shanti restaurant"
              sizes="(max-width: 767px) 100vw, 18vw"
              width={720}
              height={960}
              large={false}
            />
          </figure>
          <ContactForm />
        </div>
      </section>
    </main>
  );
}
