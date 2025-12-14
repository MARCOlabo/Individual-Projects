export default function Bobber() {
  const bobbers = [
    {
      name: "Triumph Bonneville Bobber",
      picture_url:
        "https://motoress.com/wp-content/uploads/2017/03/triumphbobber-ARTBNR1motoress.com-MOTORESS-800x424.jpg",
    },
    {
      name: "Indian Scout Bobber",
      picture_url:
        "https://d29c80i09kxy2a.cloudfront.net/custom/motorcycle-model-photo/mobile/gallery/indian-scout-bobber-sixty-5f69bf9acf5da.jpg",
    },
    {
      name: "Harley-Davidson Forty-Eight",
      picture_url:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT5QO4XMOA0t-sRhKc_61BrVgbfHkDO06NMJA&s",
    },
  ];

  return (
    <div className="category-card">
      <h2 className="category-title">Bobber</h2>

      <ul className="category-desc">
        <li>Stripped-down minimalist look</li>
        <li>Solo seat setup</li>
        <li>Shortened/removed fenders</li>
      </ul>

      <h3 className="category-examples">Examples:</h3>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        {bobbers.map((bike, index) => (
          <div
            key={index}
            className="category-bike-card"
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
