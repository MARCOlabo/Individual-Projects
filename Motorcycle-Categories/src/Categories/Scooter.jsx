export default function Scooter() {
  const scooters = [
 {
    "name": "Yamaha Xmax",
    picture_url: "https://imgcdn.zigwheels.my/large/gallery/exterior/73/1372/yamaha-xmax-250-slant-front-view-full-image-477640.jpg"
  },
  {
    "name": "Bristol ADX 160",
    picture_url: "https://www.motopinas.com/image.php?src=/images/posts/2023/03/post14300_1.jpg&w=860"
  },
  {
    "name": "Yamaha Mio Fazzio",
    picture_url: "https://motortrade.com.ph/wp-content/uploads/2022/08/1-2.jpg"
  },
  {
    "name": "Suzuki Burgman Street 125 EX",
    picture_url: "https://motortrade.com.ph/wp-content/uploads/2023/05/1.jpg"
  },
  {
    "name": "Honda Beat",
    picture_url: "https://d29c80i09kxy2a.cloudfront.net/custom/motorcycle-model-photo/mobile/gallery/honda-beat-69116c080aef1.png"
  },
  {
    "name": "Mio Sporty",
    picture_url: "https://premiumbikes.ph/wp-content/uploads/2023/12/Yamaha-Mio-Sporty-2-300x300.png"
  },
  {
    "name": "Mio i125",
    picture_url: "https://d29c80i09kxy2a.cloudfront.net/custom/motorcycle-model-photo/original/2021-yamaha-mio-i125-6049e666691ab.webp"
  },
  {
    "name": "PCX 160",
    picture_url: "https://d29c80i09kxy2a.cloudfront.net/custom/motorcycle-model-photo/original/honda-pcx-160-6863871a00e9d.webp"
  },
  {
    "name": "Mio Gravis",
    picture_url: "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcSmUxYEa5hdcK7vIxrE8jSNQX0aspiB8F_2FzWqfu3zKfdi_1i4C4cRYo3lYVP_R6XfszyCPupr"
  },
 {
    "name": "Mio Gear",
    picture_url: "https://motortrade.com.ph/wp-content/uploads/2021/01/2-3.jpg"
  },
  ];

  return (
    <div className="category-card">
      <h2 className="category-title">Scooter</h2>

      <ul className="category-desc">
        <li>Automatic transmission</li>
        <li>Step-through frame</li>
        <li>Great for city riding</li>
      </ul>

      <h3 className="category-examples">Examples:</h3>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        {scooters.map((bike, index) => (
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
