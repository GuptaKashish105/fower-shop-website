export default function Contact() {
  return (
    <main>
      <section className="contactSection">
        <h1>Contact Us</h1>

        <div className="contactGrid">
          <div className="contactCard">
            <h3>Location</h3>
            <p>San Luis Obispo, California</p>
          </div>

          <div className="contactCard">
            <h3>Email</h3>
            <p>hello@bloomgarden.com</p>
          </div>

          <div className="contactCard">
            <h3>Delivery</h3>
            <p>Same-day delivery available for an additional $20</p>
          </div>
        </div>
      </section>
    </main>
  );
}
