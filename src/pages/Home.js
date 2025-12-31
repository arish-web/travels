import FleetGrid from "../components/FleetGrid";
import Testimonials from "../components/Testimonials";

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="bg-sky-100 py-24">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-red-600 font-semibold mb-2">
            Car Rental Service
          </p>
          <h1 className="text-4xl md:text-5xl font-extrabold mb-6">
            YOUR PREMIER <br className="hidden md:block" />
            TRAVEL PARTNER
          </h1>

          <div className="mt-10 flex flex-col md:flex-row justify-center gap-6">
            <img
              src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80"
              className="w-full md:w-1/3 rounded shadow"
            />
            <img
              src="https://cdn-ilbbenj.nitrocdn.com/cCHgicaNdnDsILtxSrMoqiDGTgwRRhoo/assets/images/optimized/arvtravels.in/wp-content/uploads/2023/09/rolls-royce-boat-tail-luxury-cars-2021-5k-8k-2732x2732-6702-scaled.jpg"
              className="w-full md:w-1/3 rounded shadow"
            />
            <img
              src="https://images.unsplash.com/photo-1493238792000-8113da705763?auto=format&fit=crop&w=1200&q=80"
              className="w-full md:w-1/3 rounded shadow"
            />
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-3 gap-6">
        <div className="bg-white shadow p-6">
          <h3 className="font-bold mb-2">Corporate Car Rental</h3>
          <p className="text-sm text-gray-600">
            Reliable transport for business clients.
          </p>
        </div>

        <div className="bg-white shadow p-6">
          <h3 className="font-bold mb-2">Tourist Cab Services</h3>
          <p className="text-sm text-gray-600">
            Comfortable travel for tours and vacations.
          </p>
        </div>

        <div className="bg-red-600 text-white p-6">
          <h3 className="font-bold mb-2">Our Services</h3>
          <p className="text-sm">
            Local • Outstation • Airport • Corporate
          </p>
        </div>
      </section>

      {/* ABOUT */}
      <section className="bg-slate-100 py-20">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">
          <img
            src="https://images.unsplash.com/photo-1617814076367-b759c7d7e738"
            className="rounded shadow"
          />
          <div className="bg-red-600 text-white p-8">
            <h3 className="font-bold mb-4">ABOUT DEENA TRAVELS</h3>
            <p className="text-sm">
              Deena Travels provides A/C & Non A/C luxury vehicles
              for all kinds of travel with professional drivers.
            </p>
          </div>
        </div>
      </section>

      {/* FLEET */}
      <FleetGrid />

      {/* TESTIMONIALS */}
      <Testimonials />

      {/* CTA */}
      <section className="bg-red-600 text-white py-14">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center">
          <h3 className="text-2xl font-bold mb-4 md:mb-0">
            Call Now for Instant Booking
          </h3>
          <a
            href="tel:+919884777034"
            className="bg-white text-red-600 px-8 py-3 font-bold rounded"
          >
            📞 +91 98847 77034
          </a>
        </div>
      </section>
    </>
  );
}
