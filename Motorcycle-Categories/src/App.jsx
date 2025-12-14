import { useState } from "react";
import "./App.css";
import MotorcycleHeader from "./components/Header";
import Sidebar from "./components/Sidebar";

// CATEGORY COMPONENTS
import Adventure from "./Categories/Adventure";
import Scrambler from "./Categories/Scrambler";
import Scooter from "./Categories/Scooter";
import Sport from "./Categories/SportBike";
import Underbone from "./Categories/Underbone";
import Touring from "./Categories/Touring";
import Standard from "./Categories/Standard";
import SportTouring from "./Categories/SportTouring";
import DualSport from "./Categories/DualSport";
import DirtBike from "./Categories/DirtBike";
import Cruiser from "./Categories/Cruiser";
import Chopper from "./Categories/Chopper";
import Bobber from "./Categories/Bobber";
import CafeRacer from "./Categories/CafeRacer";

function App() {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="min-h-screen flex bg-gray-100">

      
      <Sidebar
        onCategorySelect={(cat) => setSelectedCategory(cat)}
        sidebarOpen={sidebarOpen}
        closeSidebar={() => setSidebarOpen(false)}
      />

      {/* HAMBURGER */}
      <button
        onClick={() => setSidebarOpen((s) => !s)}
        className=" fixed ml-0 top-4 left-4 z-50 p-2 rounded-md bg-white shadow-md"
        aria-label="Toggle sidebar"
      >
        {!sidebarOpen ? (
          // icon hamburger
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 "
            fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round"
              strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        ) : (
          // close icon
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6"
            fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round"
              strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        )}
      </button>

      {/* MAIN CONTENT */}
      <div
        className={`flex-1 p-6 transition-all duration-300 ${
          sidebarOpen ? "md:ml-64" : "md:ml-0"
        }`}
      >
        <MotorcycleHeader />

        <div className="mt-10">
          {selectedCategory === null && (
            <p className="text-gray-600 text-lg">
              Select a category from the sidebar.
            </p>
          )}

          {selectedCategory === "Adventure" && <Adventure />}
          {selectedCategory === "Scrambler" && <Scrambler />}
          {selectedCategory === "Scooter" && <Scooter />}
          {selectedCategory === "Sport Bike" && <Sport />}
          {selectedCategory === "Underbone" && <Underbone />}
          {selectedCategory === "Touring" && <Touring />}
          {selectedCategory === "Standard" && <Standard />}
          {selectedCategory === "Sport Touring" && <SportTouring />}
          {selectedCategory === "Dual Sport" && <DualSport />}
          {selectedCategory === "Dirt Bike" && <DirtbBike />}
          {selectedCategory === "Cruiser" && <Cruiser />}
          {selectedCategory === "Chopper" && <Chopper />}
          {selectedCategory === "Bobber" && <Bobber />}
          {selectedCategory === "Cafe Racer" && <CafeRacer />}
        </div>
      </div>
    </div>
  );
}

export default App;
