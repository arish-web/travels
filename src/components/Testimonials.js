export default function Testimonials() {
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-10">
          What People Say About Us
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white shadow p-6">
            <p className="text-gray-600 mb-4">
              “Very professional service and clean cars.”
            </p>
            <p className="font-semibold text-sm">— Customer</p>
          </div>

          <div className="bg-white shadow p-6">
            <p className="text-gray-600 mb-4">
              “Driver was punctual and polite.”
            </p>
            <p className="font-semibold text-sm">— Customer</p>
          </div>

          <div className="bg-white shadow p-6">
            <p className="text-gray-600 mb-4">
              “Best travel service in Chennai.”
            </p>
            <p className="font-semibold text-sm">— Customer</p>
          </div>
        </div>
      </div>
    </section>
  );
}
