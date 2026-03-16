import Image from "next/image";

export default function About() {
  return (
    <main>
      <section className="aboutSection">
        <div className="aboutText">
          <h1>About Our Flower Shop</h1>

          <p>
            Bloom Garden is a local flower shop based in San Luis Obispo,
            creating handcrafted bouquets for gifts, events, and special
            occasions.
          </p>

          <p>
            Our arrangements use seasonal flowers and thoughtful design to bring
            warmth and beauty to every moment. We focus on quality, freshness,
            and elegant floral compositions.
          </p>
        </div>

        <div className="aboutImage">
          <Image
            src="/images/bouquet6.webp"
            alt="Beautiful flower bouquet"
            width={500}
            height={400}
          />
        </div>
      </section>
    </main>
  );
}
