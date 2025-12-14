export default function Scrambler() {
  const scramblerBikes = [
    {
      name: "Benelli Leoncino 800 Trail",
      picture_url:
        "https://d29c80i09kxy2a.cloudfront.net/custom/motorcycle-model-variant-photo/original/benelli-leoncino-800-trail-692fb306920cb.webp"
    },
    {
      name: "BSA Scrambler 650",
      picture_url:
        "https://www.datocms-assets.com/119921/1734426129-2025-bsa-b65-scrambler-review-details-price-spec_10.jpg?auto=format&w=800"
    },
    {
      name: "Husqvarna Svartpilen 801",
      picture_url:
        "https://azwecdnepstoragewebsiteuploads.azureedge.net/PHO_BIKE_PERS_REVO_Svartpilen-801-My25-front-right_%23SALL_%23AEPI_%23V1.png"
    },
    {
      name: "Fantic Caballero 700",
      picture_url:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSuooaVe87qZfgpdopZsgCOR1R5BGy5eaAvWQ&s"
    },
    {
      name: "BMW R12 G/S",
      picture_url:
        "https://www.datocms-assets.com/119921/1743070357-2025-bmw-r12-gs-review-details-price-spec_12.jpg?auto=format&w=740"
    },
    {
      name: "Ducati Scrambler Icon",
      picture_url:
        "https://imgcdn.zigwheels.ph/medium/gallery/exterior/71/1981/ducati-scrambler-icon-slant-rear-view-full-image-856784.jpg"
    }

  ];

  return (
    <div className="category-card">
      <h2 className="category-title">Scrambler</h2>

      <ul className="category-desc">
        <li>Retro off-road styling</li>
        <li>High-mounted exhaust</li>
        <li>Dual-purpose tires</li>
      </ul>

      <h3 className="category-examples">Examples:</h3>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        {scramblerBikes.map((bike, index) => (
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
