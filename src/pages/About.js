export default function About() {
  return (
    <div className="bg-slate-100">

      {/* PAGE HEADER */}
      <section className="py-16 text-center">
        <h1 className="text-4xl font-extrabold">ABOUT US</h1>
        <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
          Reliable travel partner for safe, comfortable, and on-time journeys
        </p>
      </section>

      {/* ABOUT CONTENT */}
      <section className="max-w-7xl mx-auto px-6 py-16 grid gap-10 md:grid-cols-2 items-center">

        {/* LEFT CONTENT */}
        <div>
          <h2 className="text-3xl font-bold mb-6">
            About Deena Travels
          </h2>

          <p className="text-gray-700 leading-7 mb-4">
            Deena Travels is a trusted car rental service provider based in
            Chennai, offering A/C and Non A/C luxury vehicles for local,
            outstation, airport, and corporate travel needs.
          </p>

          <p className="text-gray-700 leading-7 mb-4">
            With a strong focus on punctuality, safety, and customer satisfaction,
            we ensure every journey is smooth and hassle-free. Our professional
            drivers and well-maintained vehicles make us a preferred travel partner.
          </p>

          <p className="text-gray-700 leading-7">
            Whether it’s a business trip, family vacation, or airport transfer,
            Deena Travels is committed to delivering dependable travel solutions
            across Tamil Nadu.
          </p>
        </div>

        {/* RIGHT HIGHLIGHT BOX */}
        <div className="bg-red-600 text-white p-10">
          <h3 className="text-2xl font-bold mb-6">
            Why Choose Us
          </h3>

          <ul className="space-y-3 text-sm">
            <li>✔ 24/7 travel service</li>
            <li>✔ A/C & Non A/C vehicles</li>
            <li>✔ Experienced & polite drivers</li>
            <li>✔ On-time pickup & drop</li>
            <li>✔ Transparent pricing</li>
          </ul>
        </div>
      </section>

      {/* STATS / TRUST SECTION */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          
          <Stat number="10+" label="Years Experience" />
          <Stat number="5000+" label="Happy Customers" />
          <Stat number="100+" label="Vehicles" />
          <Stat number="24/7" label="Support" />

        </div>
      </section>

      {/* CTA */}
      <section className="bg-red-600 text-white py-14">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center">
          <h3 className="text-2xl font-bold mb-4 md:mb-0">
            Ready to Travel with Comfort?
          </h3>

          <a
            href="tel:+919884777034"
            className="bg-white text-red-600 px-8 py-3 font-bold rounded"
          >
            📞 Call Now
          </a>
        </div>
      </section>

    </div>
  );
}

/* ---------- SMALL HELPER ---------- */
function Stat({ number, label }) {
  return (
    <div>
      <p className="text-3xl font-extrabold text-red-600">{number}</p>
      <p className="text-sm text-gray-600 mt-2">{label}</p>
    </div>
  );
}
