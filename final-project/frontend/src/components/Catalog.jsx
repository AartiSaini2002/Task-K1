import { Link } from "react-router-dom";

function Catalog() {
  return (
    <main>

      {/* Catalog Intro */}
      <section className="catalog-intro">
        <h2>Rental Catalog</h2>
        <p>
          Explore our premium collection of bridal wear, gowns, and jewellery
          available for daily or weekly rental.
        </p>
      </section>

      {/* Gowns Section */}
      <section id="gowns" className="catalog-grid">
        <h2>Gowns</h2>
        <div className="cards">

          <article className="card">
            <a href="/images/Gown1.jpg" target="_blank">
              <img src="/images/Gown1.jpg" alt="Elegant pastel gown" loading="lazy" />
            </a>
            <div className="card-content">
              <h3>Gown 1</h3>
              <p>Elegant pastel gown for parties and receptions.</p>
              <p className="price">89 €/d</p>
              <Link to="/order?gown=gown1" className="btn-cta">Rent Now</Link>
            </div>
          </article>

          <article className="card">
            <a href="/images/Gown2.webp" target="_blank">
              <img src="/images/Gown2.webp" alt="Classic evening gown" loading="lazy" />
            </a>
            <div className="card-content">
              <h3>Gown 2</h3>
              <p>Classic evening gown with flowy skirt.</p>
              <p className="price">99 €/d</p>
              <Link to="/order?gown=gown2" className="btn-cta">Rent Now</Link>
            </div>
          </article>

          <article className="card">
            <a href="/images/Gown3.webp" target="_blank">
              <img src="/images/Gown3.webp" alt="Beautiful party gown" loading="lazy" />
            </a>
            <div className="card-content">
              <h3>Gown 3</h3>
              <p>Shimmering sequin gown perfect for parties.</p>
              <p className="price">109 €/d</p>
              <Link to="/order?gown=gown3" className="btn-cta">Rent Now</Link>
            </div>
          </article>

          <article className="card">
            <a href="/images/Gown4.avif" target="_blank">
              <img src="/images/Gown4.avif" alt="Luxury embroidered gown" loading="lazy" />
            </a>
            <div className="card-content">
              <h3>Gown 4</h3>
              <p>Luxury embroidered gown with fitted waist.</p>
              <p className="price">129 €/d</p>
              <Link to="/order?gown=gown4" className="btn-cta">Rent Now</Link>
            </div>
          </article>

          <article className="card">
            <a href="/images/Gown5.avif" target="_blank">
              <img src="/images/Gown5.avif" alt="Red ball gown" loading="lazy" />
            </a>
            <div className="card-content">
              <h3>Gown 5</h3>
              <p>Red ball gown for formal celebrations.</p>
              <p className="price">119 €/d</p>
              <Link to="/order?gown=gown5" className="btn-cta">Rent Now</Link>
            </div>
          </article>

          <article className="card">
            <a href="/images/Gown6.webp" target="_blank">
              <img src="/images/Gown6.webp" alt="Off-shoulder evening gown" loading="lazy" />
            </a>
            <div className="card-content">
              <h3>Gown 6</h3>
              <p>Off-shoulder evening gown with flowing silhouette.</p>
              <p className="price">99 €/d</p>
              <Link to="/order?gown=gown6" className="btn-cta">Rent Now</Link>
            </div>
          </article>

        </div>
      </section>

      {/* Lehengas Section */}
      <section id="lehenga" className="catalog-grid">
        <h2>Lehengas</h2>
        <div className="cards">

          <article className="card">
            <a href="/images/Lehenga1.webp" target="_blank">
              <img src="/images/Lehenga1.webp" alt="Red bridal lehenga" loading="lazy" />
            </a>
            <div className="card-content">
              <h3>Lehenga 1</h3>
              <p>Traditional red bridal lehenga with gold embroidery.</p>
              <p className="price">199 €/d</p>
              <Link to="/order?lehenga=lehenga1" className="btn-cta">Rent Now</Link>
            </div>
          </article>

          <article className="card">
            <a href="/images/Lehenga2.webp" target="_blank">
              <img src="/images/Lehenga2.webp" alt="Pink wedding lehenga" loading="lazy" />
            </a>
            <div className="card-content">
              <h3>Lehenga 2</h3>
              <p>Pink wedding lehenga with elegant zari work.</p>
              <p className="price">179 €/d</p>
              <Link to="/order?lehenga=lehenga2" className="btn-cta">Rent Now</Link>
            </div>
          </article>

          <article className="card">
            <a href="/images/Lehenga3.jpg" target="_blank">
              <img src="/images/Lehenga3.jpg" alt="Blue party lehenga" loading="lazy" />
            </a>
            <div className="card-content">
              <h3>Lehenga 3</h3>
              <p>Blue party lehenga with flowing skirt.</p>
              <p className="price">159 €/d</p>
              <Link to="/order?lehenga=lehenga3" className="btn-cta">Rent Now</Link>
            </div>
          </article>

          <article className="card">
            <a href="/images/Lehenga4.webp" target="_blank">
              <img src="/images/Lehenga4.webp" alt="Gold bridal lehenga" loading="lazy" />
            </a>
            <div className="card-content">
              <h3>Lehenga 4</h3>
              <p>Gold bridal lehenga with intricate embroidery.</p>
              <p className="price">209 €/d</p>
              <Link to="/order?lehenga=lehenga4" className="btn-cta">Rent Now</Link>
            </div>
          </article>

          <article className="card">
            <a href="/images/Lehenga5.webp" target="_blank">
              <img src="/images/Lehenga5.webp" alt="Green festive lehenga" loading="lazy" />
            </a>
            <div className="card-content">
              <h3>Lehenga 5</h3>
              <p>Green festive lehenga suitable for wedding ceremonies.</p>
              <p className="price">189 €/d</p>
              <Link to="/order?lehenga=lehenga5" className="btn-cta">Rent Now</Link>
            </div>
          </article>

          <article className="card">
            <a href="/images/Lehenga6.webp" target="_blank">
              <img src="/images/Lehenga6.webp" alt="Pastel pink lehenga" loading="lazy" />
            </a>
            <div className="card-content">
              <h3>Lehenga 6</h3>
              <p>Pastel pink lehenga with delicate embroidery.</p>
              <p className="price">169 €/d</p>
              <Link to="/order?lehenga=lehenga6" className="btn-cta">Rent Now</Link>
            </div>
          </article>

        </div>
      </section>

      {/* Jewellery Section */}
      <section id="jewellery" className="catalog-grid">
        <h2>Jewellery</h2>
        <div className="cards">

          <article className="card">
            <a href="/images/Jewellery1.jpg" target="_blank">
              <img src="/images/Jewellery1.jpg" alt="Gold necklace set" loading="lazy" />
            </a>
            <div className="card-content">
              <h3>Jewellery 1</h3>
              <p>Gold necklace set with matching earrings.</p>
              <p className="price">39 €/d</p>
              <Link to="/order?jewellery=jewellery1" className="btn-cta">Rent Now</Link>
            </div>
          </article>

          <article className="card">
            <a href="/images/Jewellery2.jpg" target="_blank">
              <img src="/images/Jewellery2.jpg" alt="Silver bracelet set" loading="lazy" />
            </a>
            <div className="card-content">
              <h3>Jewellery 2</h3>
              <p>Elegant silver bracelet set with stones.</p>
              <p className="price">29 €/d</p>
              <Link to="/order?jewellery=jewellery2" className="btn-cta">Rent Now</Link>
            </div>
          </article>

          <article className="card">
            <a href="/images/Jewellery3.jpg" target="_blank">
              <img src="/images/Jewellery3.jpg" alt="Traditional maang-tikka set" loading="lazy" />
            </a>
            <div className="card-content">
              <h3>Jewellery 3</h3>
              <p>Traditional maang-tikka set for bridal occasions.</p>
              <p className="price">35 €/d</p>
              <Link to="/order?jewellery=jewellery3" className="btn-cta">Rent Now</Link>
            </div>
          </article>

          <article className="card">
            <a href="/images/Jewellery4.jpg" target="_blank">
              <img src="/images/Jewellery4.jpg" alt="Chandelier earrings set" loading="lazy" />
            </a>
            <div className="card-content">
              <h3>Jewellery 4</h3>
              <p>Elegant chandelier earrings with matching bracelet.</p>
              <p className="price">32 €/d</p>
              <Link to="/order?jewellery=jewellery4" className="btn-cta">Rent Now</Link>
            </div>
          </article>

          <article className="card">
            <a href="/images/Jewellery5.jpg" target="_blank">
              <img src="/images/Jewellery5.jpg" alt="Pearl jewellery set" loading="lazy" />
            </a>
            <div className="card-content">
              <h3>Jewellery 5</h3>
              <p>Classic pearl jewellery set for festive occasions.</p>
              <p className="price">36 €/d</p>
              <Link to="/order?jewellery=jewellery5" className="btn-cta">Rent Now</Link>
            </div>
          </article>

          <article className="card">
            <a href="/images/Jewellery6.webp" target="_blank">
              <img src="/images/Jewellery6.webp" alt="Gold bangles set" loading="lazy" />
            </a>
            <div className="card-content">
              <h3>Jewellery 6</h3>
              <p>Traditional gold bangles set for weddings.</p>
              <p className="price">40 €/d</p>
              <Link to="/order?jewellery=jewellery6" className="btn-cta">Rent Now</Link>
            </div>
          </article>

        </div>
      </section>

      {/* Example Image Section */}
      <section className="catalog-intro">
        <h2>Scroll more to see Highlights</h2>
        <figure>
          <a href="/images/wedding1.jpg" target="_blank">
            <img
              src="/images/wedding1.jpg"
              alt="Elegant bride in a beautiful lehenga standing outdoors"
              width="350"
              height="280"
              loading="lazy"
            />
          </a>
          <figcaption>Perfect look for bridal shoot</figcaption>
        </figure>
      </section>

      {/* Video Section */}
      <section className="catalog-grid">
        <h2>Product Highlights</h2>

        <div className="cards">

          <article className="card">
            <video controls style={{ width: "100%", borderRadius: "8px" }}>
              <source src="/videos/video1.mp4" type="video/mp4" />
            </video>
            <div className="card-content">
              <h3>Perfect Look</h3>
              <p>Soul full of glitter, heart full of gold</p>
            </div>
          </article>

          <article className="card">
            <video controls style={{ width: "100%", borderRadius: "8px" }}>
              <source src="/videos/video2.mp4" type="video/mp4" />
            </video>
            <div className="card-content">
              <h3>Highlight</h3>
              <p>Confidence is the best outfit</p>
            </div>
          </article>

          <article className="card">
            <video controls style={{ width: "100%", borderRadius: "8px" }}>
              <source src="/videos/video3.mp4" type="video/mp4" />
            </video>
            <div className="card-content">
              <h3>Bridal Highlight</h3>
              <p>Elegance is the only beauty that never fades</p>
            </div>
          </article>

        </div>
      </section>

    </main>
  );
}

export default Catalog;
