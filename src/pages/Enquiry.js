export default function Enquiry() {
  return (
    <div className="bg-slate-100 py-16">
      <div className="max-w-3xl mx-auto px-6 bg-white shadow p-8">
        <h1 className="text-3xl font-bold mb-6 text-center">
          Enquiry / Booking Request
        </h1>

        <form className="space-y-4">
          <input
            type="text"
            placeholder="Full Name"
            className="w-full border p-3"
          />

          <input
            type="tel"
            placeholder="Mobile Number"
            className="w-full border p-3"
          />

          <input
            type="email"
            placeholder="Email Address"
            className="w-full border p-3"
          />

          <select className="w-full border p-3">
            <option>Vehicle Type</option>
            <option>Sedan</option>
            <option>SUV</option>
            <option>Tempo Traveller</option>
            <option>Bus</option>
          </select>

          <input
            type="text"
            placeholder="Pickup Location"
            className="w-full border p-3"
          />

          <input
            type="text"
            placeholder="Drop Location"
            className="w-full border p-3"
          />

          <textarea
            placeholder="Additional Requirements"
            className="w-full border p-3 h-28"
          />

          <button
            type="submit"
            className="w-full bg-red-600 text-white py-3 font-bold"
          >
            Submit Enquiry
          </button>
        </form>
      </div>
    </div>
  );
}

