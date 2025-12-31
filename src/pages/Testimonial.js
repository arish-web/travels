export default function Age() {
  return (
    <section className="bg-slate-100 py-20">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl font-bold mb-10 text-center">
          WHAT PEOPLE SAY ABOUT US
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            "Very professional service and clean cars.",
            "Driver was polite and on time.",
            "Best travel service in Chennai.",
          ].map((text, i) => (
            <div key={i} className="bg-white p-6 shadow">
              <p className="text-sm text-gray-600 mb-4">
                “{text}”
              </p>
              <p className="font-semibold text-sm">— Customer</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
