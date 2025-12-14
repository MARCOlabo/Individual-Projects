export default function DirtBike() {
  const dirtBikes = [
    {
      name: "Yamaha YZ250F",
      picture_url:
        "https://d29c80i09kxy2a.cloudfront.net/custom/blog-post-photo/mobile/gallery/yamaha-yz250f-5f0bb72c04b7f.jpg",
    },
    {
      name: "Honda CRF250R",
      picture_url:
        "https://cms.hondaph.com/images/products/6893feb84ade6.png",
    },
    {
      name: "KTM 250 SX-F",
      picture_url:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRmwRWNKKAjqVtnHMwTgtRnaA4lnRM8ICztng&s",
    },
    {
      name: "Kawasaki KX250",
      picture_url:
        "https://motortrade.com.ph/wp-content/uploads/2022/12/KX250-1200x900.jpg",
    },
    {
      name: "Suzuki RM-Z250",
      picture_url:
        "https://mc.suzuki.com.ph/wp-content/uploads/2024/02/image-7-27.png",
    },
    {
      name: "Husqvarna FC 250",
      picture_url:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS37thyguCv0KZQZRrAMxmfsfOuRYSksYQmPQ&s",
    },
  ];

  return (
    <div className="category-card">
      <h2 className="category-title">Dirt Bike / Motocross</h2>

      <ul className="category-desc">
        <li>Off-road focused performance</li>
        <li>High-travel suspension for jumps</li>
        <li>Knobby tires for traction on dirt</li>
      </ul>

      <h3 className="category-examples">Examples:</h3>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        {dirtBikes.map((bike, index) => (
          <div
            key={index}
            className="category-bike-card"
          >
            <img
              src={bike.picture_url}
              alt={bike.name}
              className="w-full h-28 object-contain rounded"
            />
            <p className="category-bike-name">
              {bike.name}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
