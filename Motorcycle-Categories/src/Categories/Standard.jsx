export default function Standard() {
  const standardBikes = [
    {
      name: "Honda CB650R",
      picture_url:
        "https://motortrade.com.ph/wp-content/uploads/2024/04/2-7-1200x675.jpg"
    },
    {
      name: "Yamaha MT-07",
      picture_url:
        "https://d1hv7ee95zft1i.cloudfront.net/custom/motorcycle-model-photo/original/yamaha-mt-07-6657eaa35e96b.jpg"
    },
    {
      name: "Kawasaki Z650",
      picture_url:
        "https://premiumbikes.ph/wp-content/uploads/2023/02/Kawasaki-Z650.png"
    },
    {
      name: "Suzuki SV650",
      picture_url:
        "https://motortrade.com.ph/wp-content/uploads/2024/05/1-6.jpg"
    },
    {
      name: "Triumph Trident 660",
      picture_url:
        "https://www.datocms-assets.com/119921/1719215333-2021-triumph-trident-660-review-details-used-price-spec_35.jpg?auto=format&w=800"
    },
    {
      name: "BMW F900R",
      picture_url:
        "https://d29c80i09kxy2a.cloudfront.net/custom/motorcycle-model-photo/mobile/gallery/bmw-f-900-r-5ef01e6d69598.jpg"
    }
  ];

  return (
    <div className="category-card">
      <h2 className="category-title">Standard / Naked Bikes</h2>

      <ul className="category-desc">
        <li>Versatile and beginner-friendly</li>
        <li>Upright and comfortable riding position</li>
        <li>Minimal fairings and clean, simple styling</li>
      </ul>

      <h3 className="category-examples">Examples:</h3>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        {standardBikes.map((bike, index) => (
          <div
            key={index}
            className=" category-bike-card"
          >
            <img
              src={bike.picture_url}
              alt={bike.name}
              className="w-full h-28 object-cover rounded"
            />
            <p className="category-bike-name">{bike.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
