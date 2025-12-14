export default function Cruiser() {
  const cruisers = [
    {
      name: "Harley-Davidson Softail Standard",
      picture_url:
        "https://d1hv7ee95zft1i.cloudfront.net/custom/motorcycle-model-photo/original/2023-harley-davidson-softail-standard-6461ea31b792f.jpeg",
    },
    {
      name: "Honda Rebel 500",
      picture_url:
        "https://d29c80i09kxy2a.cloudfront.net/custom/motorcycle-model-photo/mobile/gallery/honda-rebel-686377b94aedc.jpg",
    },
    {
      name: "Yamaha Bolt R-Spec",
      picture_url:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSBd3M4IXucNvRMoIOZ769Jsbl10lyOzAFKCQ&s",
    },
    {
      name: "Indian Scout",
      picture_url:
        "https://www.indianmotorcycle.com.ph/fileadmin/templates/model_23/swap/intl/scout/scout-black-metallic.jpg",
    },
    {
      name: "Kawasaki Vulcan S",
      picture_url:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQUrshtsjnhFVW48fH8CD-JnIxc2utzrYI1Mw&s",
    },
  ];

  return (
    <div className="category-card">
      <h2 className="category-title">Cruiser</h2>

      <ul className="category-desc">
        <li>Low seat height & relaxed riding position</li>
        <li>Comfort-focused with strong torque</li>
        <li>Classic American styling</li>
      </ul>

      <h3 className="category-examples">Examples:</h3>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        {cruisers.map((bike, index) => (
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
