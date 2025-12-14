export default function Adventure() {
  const adventureBikes = [
    {
      name: "Suzuki V-Strom 250SX",
      picture_url: "https://imgcdn.zigwheels.ph/medium/gallery/exterior/83/3031/suzuki-v-strom-250sx-32906.jpg"
    },
    {
      name: "MotorStar Xplorer 250R",
      picture_url: "https://imgcdn.zigwheels.ph/medium/gallery/exterior/78/1034/motorstar-xplorer-250r-marketing-image-295655.jpg"
    },
    {
      name: "Honda CB150X",
      picture_url: "https://imgcdn.zigwheels.ph/medium/gallery/exterior/73/2970/honda-cb150x-69513.jpg"
    },
    {
      name: "Benelli TRK502X",
      picture_url: "https://imgcdn.zigwheels.ph/medium/gallery/exterior/135/2156/benelli-trk502x-82306.jpg"
    },
    {
      name: "Honda NX500",
      picture_url: "https://imgcdn.zigwheels.ph/medium/gallery/exterior/73/3297/honda-nx500-48262.jpg"
    },
    {
      name: "Benelli TRK 502",
      picture_url: "https://imgcdn.zigwheels.ph/medium/gallery/exterior/135/2157/benelli-trk-502-23819.jpg"
    }
  ];

  return (
    <div className="category-card">
      <h2 className="category-title">Adventure / ADV</h2>

      <ul className="category-desc">
        <li>Built for both on-road and off-road</li>
        <li>High ground clearance</li>
        <li>Long suspension travel</li>
      </ul>

      <h3 className="category-examples">Examples:</h3>


      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        {adventureBikes.map((bike, index) => (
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
