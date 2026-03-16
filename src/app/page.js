"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export default function Home() {
  const testimonials = [
    {
      text: "Absolutely beautiful bouquets! The flowers were fresh and lasted over a week.",
      name: "Sarah L.",
    },
    {
      text: "Perfect flowers for our anniversary. Stunning arrangement!",
      name: "Michael R.",
    },
    {
      text: "Amazing service and gorgeous floral designs. Highly recommend!",
      name: "Emily T.",
    },
  ];

  const [index, setIndex] = useState(0);

  // Autoplay testimonials every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % testimonials.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [testimonials.length]);

  const next = () => {
    setIndex((prev) => (prev + 1) % testimonials.length);
  };
  const prev = () => {
    setIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="heroText">
          <h1>Beautiful Flower Bouquets</h1>
          <p>
            Fresh handcrafted floral arrangements from a local San Luis Obispo
            flower shop. Perfect for gifts, celebrations, and special occasions.
          </p>
          <a href="#bouquets" className="cta">
            Order a Bouquet
          </a>
        </div>
        <Image
          src="/images/bouquet3.webp"
          alt="Colorful handcrafted bouquet with roses and gerbera"
          width={500}
          height={500}
          priority
        />
      </section>

      {/* GALLERY */}
      <section id="bouquets" className="gallery">
        <h2>Our Bouquets</h2>

        <div className="grid">
          {[...Array(13)].map((_, i) => (
            <Image
              key={i}
              src={`/images/bouquet${i + 1}.webp`}
              alt={`Flower bouquet arrangement ${i + 1}`}
              width={400}
              height={400}
            />
          ))}
        </div>
      </section>

      {/* PRICING */}
      <section className="pricing">
        <h2>Our Arrangements</h2>

        <div className="pricingGrid">
          <div className="priceCard">
            <h3>Small Bouquet</h3>
            <p className="price">$40</p>
            <p>Includes mason jar, bouquet, and handwritten note.</p>
            <p>$5 shipping</p>
          </div>

          <div className="priceCard">
            <h3>Large Bouquet</h3>
            <p className="price">$60</p>
            <p>Includes vase and handwritten note.</p>
            <p>$55 without delivery</p>
          </div>

          <div className="priceCard">
            <h3>Premium Arrangements</h3>
            <p className="price">Custom Quote</p>
            <p>Specialty flowers such as ranunculus and peonies.</p>
          </div>
        </div>
      </section>

      {/* DELIVERY */}
      <section className="delivery">
        <h2>Delivery Information</h2>

        <div className="deliveryGrid">
          <div className="deliveryCard">
            <h3>Advance Orders</h3>
            <p>
              We prefer at least 1 day advance notice for bouquet orders to
              ensure the freshest flowers.
            </p>
          </div>

          <div className="deliveryCard">
            <h3>Same-Day Delivery</h3>
            <p>
              Same-day delivery is available for an additional $20 depending on
              availability.
            </p>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="testimonials">
        <h2>What Our Customers Say</h2>

        <div className="testimonialCard">
          <p>"{testimonials[index].text}"</p>

          <span>— {testimonials[index].name}</span>

          <div className="carouselControls">
            <button onClick={prev}>←</button>
            <button onClick={next}>→</button>
          </div>
        </div>
      </section>
    </>
  );
}
