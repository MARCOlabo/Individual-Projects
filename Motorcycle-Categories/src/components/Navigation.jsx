const categories = [
  "Adventure", "Bobber", "Cafe Racer", "Chopper", "Cruiser",
  "Dirt Bike", "Dual Sport", "Scooter", "Scrambler", "Sport Bike",
  "Sport Touring", "Standard", "Touring", "Underbone"
];

export default function Navigation({ onCategorySelect }) {
  return (
    <div className="space-y-2">
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => onCategorySelect(cat)}
          className="
            w-full text-left px-4 py-3 rounded-lg
            text-white bg-gradient-to-r  via-cyan-500 to-blue-600/80
            hover:from-blue-500 hover:via-cyan-400 hover:to-blue-500/90
            shadow-[0_0_10px_rgba(0,150,255,0.6)]
            transition duration-200 font-medium
            
          "
        >
          {cat}
        </button>
      ))}
    </div>
  );
}
