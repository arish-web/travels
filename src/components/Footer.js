export default function Footer() {
  return (
    <footer className="bg-black text-gray-300 mt-20">
      <div className="max-w-7xl mx-auto px-6 py-14 grid md:grid-cols-3 gap-10">
        
        {/* COMPANY */}
        <div>
          <h3 className="text-white font-bold mb-3">
            DEENA TRAVELS
          </h3>
          <p className="text-sm leading-6">
            A/C & Non A/C luxury vehicles available for
            local, outstation and airport travel.
            24/7 service with professional drivers.
          </p>
        </div>

        {/* ADDRESS */}
        <div>
          <h3 className="text-white font-bold mb-3">
            Office Address
          </h3>
          <p className="text-sm leading-6">
            No. 19/9, 1st Street,<br />
            Kannan Colony,<br />
            Alandur,<br />
            Chennai – 600016
          </p>
        </div>

        {/* CONTACT */}
        <div>
          <h3 className="text-white font-bold mb-3">
            Contact Info
          </h3>
          <p className="text-sm">📞 +91 98847 77032</p>
          <p className="text-sm">📞 +91 98847 77034</p>
          <p className="text-sm mt-2">
            📧 deenatravels4777@gmail.com
          </p>
        </div>
      </div>

      <div className="text-center text-xs border-t border-gray-700 py-4">
        © 2025 Deena Travels. All Rights Reserved.
      </div>
    </footer>
  );
}
