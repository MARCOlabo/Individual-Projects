export default function Chopper() {
  const choppers = [
    {
      name: "Harley-Davidson Custom Chopper",
      picture_url:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSIo6XK-5cTUu-pdpTgeCEMDLV-bEbYO75gIQ&s",
    },
    {
      name: "West Coast Choppers CFL",
      picture_url:
        "https://cdn.dealeraccelerate.com/fastlane/1/3079/113834/1920x1440/2012-west-coast-chopper-cfl",
    },
    {
      name: "Big Dog K9 Chopper",
      picture_url:
        "https://ic4.maxabout.us/autos/tw_india//B/2016/11/big-dog-k9.jpg",
    },
    {
      name: "American Chopper 'Black Widow",
      picture_url:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSHpcbnorGborlQtZR7kYptn7UneJi3lbY9QQ&s",
    },
    {
      name: "Custom Hardtail Chopper",
      picture_url:
        "https://cdn.dealeraccelerate.com/vintage/1/70/3661/790x1024/1967-triumph-hardtail-old-school-chopper",
    },
    {
      name: "Orange County Choppers Fire Bike",
      picture_url:
        "https://i.pinimg.com/736x/d4/a1/9c/d4a19c4d86d1ba90478992d5070c7e0c.jpg",
    },
  ];

  return (
    <div className="category-card">
      <h2 className="category-title">Chopper</h2>

      <ul className="category-desc">
        <li>Extended front forks</li>
        <li>Highly customized frames</li>
        <li>Iconic artistic builds</li>
      </ul>

      <h3 className="category-examples">Examples:</h3>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        {choppers.map((bike, index) => (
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
