export default function SportTouring() {
  const sportTouringBikes = [
    {
      name: "Kawasaki Concours 14",
      picture_url:
        "https://ridermagazine.com/wp-content/uploads/2014/11/web-2015_Kawasaki_Councours-14-ABS_Black_5.high_.jpg"
    },
    {
      name: "Yamaha Tracer 9 GT",
      picture_url:
        "https://imgcdn.zigwheels.ph/medium/gallery/exterior/86/3067/yamaha-tracer-9-gt-65405.jpg"
    },
    {
      name: "Suzuki GSX-S1000GT",
      picture_url:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTLiATp_w6IqpVP149mSAVL0YJnQE65b0lcdg&s"
    },
    {
      name: "BMW R1250 RS",
      picture_url:
        "https://www.datocms-assets.com/119921/1714575228-2023-bmw-r1250rs-technical-review-price-spec_06.jpg?auto=format&w=740"
    },
    {
      name: "Honda NT1100",
      picture_url:
        "https://ridermagazine.com/wp-content/uploads/2025/05/2025-Honda-NT1100-DCT-review-15.jpg"
    },
    {
      name: "KTM 1290 Super Duke GT",
      picture_url:
        "https://azwecdnepstoragewebsiteuploads.azureedge.net/PHO_BIKE_PERS_REVO_1290-sdgt-22-revo_%23SALL_%23AEPI_%23V1.png"
    }
  ];

  return (
    <div className="category-card">
      <h2 className="category-title">Sport Touring</h2>

      <ul className="category-desc">
        <li>Blend of sportbike performance and touring comfort</li>
        <li>Designed for speed, distance, and rider comfort</li>
      </ul>

      <h3 className="category-examples">Examples:</h3>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        {sportTouringBikes.map((bike, index) => (
          <div
            key={index}
            className="category-bike-card"
          >
            <img
              src={bike.picture_url}
              alt={bike.name}
              className="w-full h-28 object-cover rounded"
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
