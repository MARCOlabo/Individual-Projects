export default function Underbone() {
  const underboneBikes = [
    {
      name: "Honda Wave 110",
      picture_url:
        "https://imgcdn.zigwheels.ph/medium/gallery/exterior/73/2705/honda-wave-110-45770.jpg",
    },
   {
      name: "Honda Wave 125",
      picture_url:
        "https://global.honda/en/Cub/models/2003_wave125/img/main.png",
    },
    {
      name: "Raider J 110",
      picture_url:
        "https://imgcdn.zigwheels.ph/large/gallery/exterior/83/1070/suzuki-raider-j-pro-slant-front-view-(full-image).jpg",
    },
    {
      name: "Raider 150 Carb",
      picture_url:
        "https://mc.suzuki.com.ph/wp-content/uploads/2023/11/9-2-1024x768.png",
    },
    {
      name: "Honda RS150R",
      picture_url:
        "https://media.topgear.com.ph/wp-content/uploads/2025/07/2019-honda-rs150r.jpg",
    },
    {
      name: "Yamaha Sniper 155",
      picture_url:
        "https://motortrade.com.ph/wp-content/uploads/2021/09/SNIPER155BAY6-MBL.jpg",
    },
    {
      name: "Suzuki Raider R150 FI",
      picture_url:
        "https://motortrade.com.ph/wp-content/uploads/2018/09/2-40.jpg",
    },
    {
      name: "Yamaha Sight",
      picture_url:
        "https://imgcdn.zigwheels.ph/medium/gallery/exterior/86/1491/yamaha-sight-slant-rear-view-full-image-434828.jpg",
    },
    {
      name: "Winner X 150",
      picture_url:
        "https://imgcdn.zigwheels.ph/large/gallery/exterior/73/3295/honda-winner-x-slant-rear-view-full-image-886876.jpg",
    },
  ];

  return (
    <div className="category-card">
      <h2 className="category-title">Underbone / Moped</h2>


      <ul className="category-desc">
        <li>Popular in Southeast Asia</li>
        <li>Lightweight & fuel-efficient</li>
        <li>Semi-automatic transmission</li>
      </ul>

      <h3 className="category-examples">Examples:</h3>

    
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        {underboneBikes.map((bike, index) => (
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
