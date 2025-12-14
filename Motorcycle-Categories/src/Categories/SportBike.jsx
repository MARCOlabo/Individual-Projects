export default function SportBike() {
  const sportBikes = [
    {
      name: "Yamaha YZF-R1",
      picture_url:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTwV0Q4nPYeh1x3bz4oBCr6yym_6rE0nrt_hw&s",
    },
    {
      name: "Kawasaki Ninja ZX-10R",
      picture_url:
        "https://imgcdn.zigwheels.ph/large/gallery/exterior/74/967/kawasaki-ninja-zx-10r-slant-rear-view-full-image-179471.jpg",
    },
    {
      name: "Honda CBR1000RR-R Fireblade",
      picture_url:
        "https://global.honda/content/dam/site/global-en/newsroom-new/cq_img/news/2019/11/2191105aeng_01.jpg",
    },
    {
      name: "Suzuki GSX-R1000",
      picture_url:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS5j0Axi7dS9Li6a1nEYu8kI-Ba0maNyKcPQw&s",
    },
    {
      name: "Kawasaki H2",
      picture_url:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR2Jtw29VNsqlFWZTx6SX0aOhfbK-D6iZ7HGg&s",
    },
      {
      name: "Ducati Panigale V4",
      picture_url:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ0j-UQrJCX2yeixCio2No-1-lZfU0f89eDcw&s",
    },
  ];

  return (
    <div className="category-card">
      <h2 className="category-title">Sport Bikes</h2>


      <ul className="category-desc">
        <li>Designed for speed, agility, and performance</li>
        <li>Aggressive riding posture</li>
        <li>Aerodynamic fairings</li>
      </ul>

      <h3 className="category-examples">Examples:</h3>


      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        {sportBikes.map((bike, index) => (
          <div
            key={index}
            className="category-bike-card"
          >
            <img
              src={bike.picture_url}
              alt={bike.name}
              className="w-full h-28 object-contain rounded"
            />
            <p className="category-bike-name">{bike.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
