export default function CafeRacer() {
  const cafeRacers = [
    {
      name: "Royal Enfield Continental GT 650",
      picture_url:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRTwhUmoXySA_yrsWOfEEucPrAQaNSgekRoCA&s",
    },
    {
      name: "Triumph Thruxton RS",
      picture_url:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTX5tw_rCjWMpqvTXz0-bvxd5mlhK2OwTDUvQ&s",
    },
    {
      name: "Honda CB350 RS Café",
      picture_url:
        "https://hondabigbike.com.my/wp-content/uploads/2025/09/Job_10065-3-scaled-1.png",
    },
      {
      name: "Kawasaki W800 Café",
      picture_url:
        "https://i.ytimg.com/vi/iujTSxepzLg/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLDgqHAqk_kHNO4ZDg3Rn7ypkrpTSw",
    },
  ];

  return (
    <div className="category-card">
      <h2 className="category-title">Café Racer</h2>

      <ul className="category-desc">
        <li>Retro styling</li>
        <li>Low clip-on handlebars</li>
        <li>Minimalist stripped-down design</li>
      </ul>

      <h3 className="category-examples">Examples:</h3>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        {cafeRacers.map((bike, index) => (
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
