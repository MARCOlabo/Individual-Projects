export default function DualSport() {
  const dualSportBikes = [
    {
      name: "Honda CRF300L",
      picture_url:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRyf-rSeh0lVvfbHeyIpAFb9evrHNy0BLaqNw&s",
    },
    {
      name: "Kawasaki KLX300",
      picture_url:
        "https://kawasaki-global-admin.com/ContentStorage/CKM/Products/5329/a95b3ab9-4c7f-4046-b980-97a2ebc0621e.png?w=767",
    },
    {
      name: "Yamaha WR250R",
      picture_url:
        "https://yamahamotorsports.com/media/images/icons/products/2026_WR250FT1.png",
    },
    {
      name: "Suzuki DR-Z400S",
      picture_url:
        "https://fasterwheeler.com/product_images/webp/suzuki-dr-z400sm-2025.webp",
    },
    {
      name: "KTM 690 Enduro R",
      picture_url:
        "https://azwecdnepstoragewebsiteuploads.azureedge.net/PHO_BIKE_DET_KTM-dual-sport-690-enduro-r-2026-feature-3_%23SEN-US_%23AEPI_%23V1.png",
    },
    {
      name: "Husqvarna 701 Enduro",
      picture_url:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRAI6VnZ3D-27yxKn1D52N8a7LMw6L1PPXDEA&s",
    },
  ];

  return (
    <div className="category-card">
      <h2 className="category-title">Dual Sport</h2>

      <ul className="category-desc">
        <li>Lightweight and capable on both on-road and off-road</li>
        <li>Street-legal dirt-bike style</li>
        <li>Long-travel suspension for rough terrain</li>
      </ul>

      <h3 className="category-examples">Examples:</h3>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        {dualSportBikes.map((bike, index) => (
          <div
            key={index}
            className="category-bike-card"
          >
            <img
              src={bike.picture_url}
              alt={bike.name}
              className="w-full h-28 object-contain rounded"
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
