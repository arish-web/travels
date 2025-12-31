export default function Testimonials() {
  const reviews = [
    {
      name: "Ramesh Kumar",
      text: "Excellent service. Driver was punctual and vehicle was very clean.",
    },
    {
      name: "Priya S",
      text: "Best car rental service in Chennai. Highly recommended.",
    },
    {
      name: "Arun V",
      text: "Used for airport pickup. Smooth experience and fair pricing.",
    },
  ];

  return (
    <div className="bg-slate-100 py-16">
      <div className="max-w-7xl mx-auto px-6">
        <h1 className="text-3xl font-bold text-center mb-10">
          What Our Customers Say
        </h1>

        <div className="grid md:grid-cols-3 gap-6">
          {reviews.map((r, i) => (
            <div key={i} className="bg-white shadow p-6">
              <p className="text-gray-600 mb-4">“{r.text}”</p>
              <p className="font-semibold text-sm">— {r.name}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
