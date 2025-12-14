export default function MotorcycleHeader() {
  
  return (
    
    <div className="text-center bg-black py-12 rounded-xl shadow-[0_0_25px_rgba(0,0,0,0.7)] mb-8">

      <h1 className="text-4xl md:text-5xl font-extrabold text-white drop-shadow-[0_0_10px_rgba(0,150,255,0.8)] tracking-wider">
        Motorcycle Categories
      </h1>

      <p className="text-gray-300 mt-4 text-lg">
        Explore different types of motorcycles
      </p>

      <div className="w-32 h-1 mx-auto mt-5 
        bg-gradient-to-r from-blue-500 via-cyan-400 to-blue-500 rounded-full shadow-[0_0_10px_rgba(0,200,255,0.7)]">
      </div>
    </div>
  );
}
