export default function FleetGrid() {
  const cars = [
    {
      name: "Innova Crysta",
      img: "https://cdn-ilbbenj.nitrocdn.com/cCHgicaNdnDsILtxSrMoqiDGTgwRRhoo/assets/images/optimized/arvtravels.in/wp-content/uploads/2023/10/Etios-300x150.png",
    },
    {
      name: "Swift Dzire",
      img: "https://cdn-ilbbenj.nitrocdn.com/cCHgicaNdnDsILtxSrMoqiDGTgwRRhoo/assets/images/optimized/arvtravels.in/wp-content/uploads/2023/10/desizer-300x210.jpg",
    },
    {
      name: "Kia Seltos",
      img: "https://cdn-ilbbenj.nitrocdn.com/cCHgicaNdnDsILtxSrMoqiDGTgwRRhoo/assets/images/optimized/arvtravels.in/wp-content/uploads/2023/10/tiago.jpg",
    },
    {
      name: "Tempo Traveller",
      img: "https://cdn-ilbbenj.nitrocdn.com/cCHgicaNdnDsILtxSrMoqiDGTgwRRhoo/assets/images/optimized/arvtravels.in/wp-content/uploads/2023/09/Rectangle-104.jpg",
    },
  ];

  return (
    <section className="bg-slate-100 py-20">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-10">
          Our Fleet
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {cars.map((car) => (
            <div
              key={car.name}
              className="bg-white shadow rounded overflow-hidden"
            >
              <img
                src={car.img}
                alt={car.name}
                className="h-40 w-full object-cover"
              />
              <p className="font-semibold text-center py-3">
                {car.name}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
