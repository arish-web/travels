export default function Services() {
  return (
    <div className="bg-slate-100">

      {/* PAGE HEADER */}
      <section className="py-16 text-center">
        <h1 className="text-4xl font-extrabold">SERVICES</h1>
      </section>

      {/* SERVICES GRID */}
      <section className="max-w-7xl mx-auto px-6 grid gap-6 md:grid-cols-3">
        
        <ServiceCard
          title="Car Rentals"
          text="Reliable car rental services across Tamil Nadu with A/C & Non A/C vehicles."
        />
        <ServiceCard
          title="Corporate Car Rental Services"
          text="Professional and punctual transport solutions for corporate clients."
        />
        <ServiceCard
          title="Airport Pickup & Drop"
          text="On-time airport transfers with clean vehicles and trained drivers."
        />
        <ServiceCard
          title="Outstation Trips"
          text="Comfortable long-distance travel with experienced drivers."
        />
        <ServiceCard
          title="Package Tours"
          text="Customized tour packages for families, couples, and groups."
        />

        {/* Highlight Card */}
        <div className="bg-red-600 text-white p-8 flex flex-col justify-center">
          <p className="uppercase text-sm mb-2">Special Services</p>
          <h3 className="text-2xl font-bold mb-4">Corporate Rentals</h3>
          <p className="text-sm">
            Dedicated vehicles and drivers for corporate travel requirements.
          </p>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <p className="text-red-600 font-semibold mb-2">Car Rental</p>
        <h2 className="text-3xl font-bold mb-10">HOW IT WORKS?</h2>

        <div className="grid md:grid-cols-2 gap-10">
          <Step
            title="Booking"
            text="Choose the vehicle that suits your travel needs and budget."
          />
          <Step
            title="Specify Your Requirements"
            text="Tell us pickup location, destination, and timing."
          />
          <Step
            title="Vehicle Delivery"
            text="Vehicle with driver reaches your location on time."
          />
          <Step
            title="Travel With Ease"
            text="Relax and enjoy your journey with professional drivers."
          />
          <Step
            title="Return"
            text="Trip ends smoothly with no hidden charges."
          />
        </div>
      </section>

      {/* BOTTOM SPLIT SECTION */}
      <section className="max-w-7xl mx-auto px-6 pb-20 grid md:grid-cols-2 gap-8">
        
        {/* LEFT */}
        <div className="bg-red-600 text-white p-10">
          <p className="uppercase text-sm mb-2">Best Services</p>
          <h3 className="text-3xl font-bold mb-4">
            CAR RENTALS IN ALL OVER TAMIL NADU
          </h3>
          <ul className="text-sm space-y-2">
            <li>• A/C & Non A/C vehicles</li>
            <li>• Local & outstation services</li>
            <li>• Airport transfers</li>
            <li>• Professional drivers</li>
            <li>• 24/7 availability</li>
          </ul>
        </div>

        {/* RIGHT */}
        <div className="bg-white shadow p-8">
          <h3 className="text-2xl font-bold mb-4">Package Tours</h3>
          <p className="text-sm text-gray-600 leading-7">
            Explore beautiful destinations across Tamil Nadu with our
            customized tour packages. We handle transportation, comfort,
            and safety so you can enjoy a stress-free journey.
          </p>
        </div>
      </section>
    </div>
  );
}

/* ---------- SMALL REUSABLE COMPONENTS ---------- */

function ServiceCard({ title, text }) {
  return (
    <div className="bg-white shadow p-8">
      <h3 className="font-bold mb-3">{title}</h3>
      <p className="text-sm text-gray-600">{text}</p>
    </div>
  );
}

function Step({ title, text }) {
  return (
    <div>
      <h4 className="font-bold mb-2">{title}</h4>
      <p className="text-sm text-gray-600">{text}</p>
    </div>
  );
}
