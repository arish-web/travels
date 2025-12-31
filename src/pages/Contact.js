export default function Contact() {
  return (
    <div className="bg-slate-100 py-16">
      <div className="max-w-7xl mx-auto px-6 grid gap-10 md:grid-cols-2">

        {/* FORM */}
        <div className="bg-white shadow p-8">
          <h2 className="text-2xl font-bold mb-6">
            Have Questions?
          </h2>

          <form className="space-y-4">
            <input
              type="text"
              placeholder="Name"
              className="w-full border p-3"
            />
            <input
              type="email"
              placeholder="Email"
              className="w-full border p-3"
            />
            <textarea
              placeholder="Message"
              className="w-full border p-3 h-28"
            />

            <button className="bg-red-600 text-white px-6 py-3 font-bold">
              Send Message
            </button>
          </form>
        </div>

        {/* OFFICE DETAILS */}
        <div>
          <h2 className="text-2xl font-bold mb-6">
            Contact Information
          </h2>

          <div className="space-y-4 text-sm">
            <p>
              <strong>Office Address:</strong><br />
              No. 19/9, 1st Street,<br />
              Kannan Colony, Alandur,<br />
              Chennai – 600016
            </p>

            <p>
              <strong>Working Hours:</strong><br />
              9:00 AM – 6:00 PM
            </p>

            <p>
              <strong>Phone:</strong><br />
              +91 98847 77032<br />
              +91 98847 77034
            </p>

            <p>
              <strong>Email:</strong><br />
              deenatravels4777@gmail.com
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
