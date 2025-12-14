export default function Touring() {
  const touringBikes = [
    {
      name: "Honda Gold Wing",
      picture_url:
        "https://powersports.honda.com/motorcycle/touring/-/media/products/family/gold-wing/panel-features/desktop/2025/2025-gold-wing-dct-engine-1190x736.png"
    },
    {
      name: "BMW K1600 GTL",
      picture_url:
        "https://www.datocms-assets.com/119921/1714044773-bmw-k1600-gt-gtl-bagger-grand-america-review-price-spec_01.jpg?auto=format&w=740"
    },
    {
      name: "Harley-Davidson Ultra Limited",
      picture_url:
        "https://imgcdn.zigwheels.ph/medium/gallery/color/72/935/harley-davidson-ultra-limited-color-821047.jpg"
    },
    {
      name: "Indian Roadmaster",
      picture_url:
        "https://ridermagazine.com/wp-content/uploads/2018/04/static-KWP_4236.jpg"
    },
    {
      name: "Kawasaki Vulcan 1700 Voyager",
      picture_url:
        "https://cdn.dealerspike.com/imglib/v1/800x600/imglib/Assets/Inventory/C1/A2/C1A2FBF3-ADC3-45AA-B659-674805D25ACF.jpg"
    },
    {
      name: "Yamaha Star Venture",
      picture_url:
        "https://global.yamaha-motor.com/news/2017/0607/img/main_pic.jpg"
    }
  ];

  return (
    <div className="category-card">
      <h2 className="category-title">Touring</h2>

      <ul className="category-desc">
        <li>Built for long-distance travel</li>
        <li>Large windshields and full luggage systems</li>
        <li>Maximum rider comfort for hours of riding</li>
      </ul>

      <h3 className="category-examples">Examples:</h3>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        {touringBikes.map((bike, index) => (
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
