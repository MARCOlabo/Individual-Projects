import Navigation from "./Navigation";

export default function Sidebar({ onCategorySelect, sidebarOpen, closeSidebar }) {
  return (
    <>
      
      {/* blured background in mobile size */}
      <div
        className={`fixed inset-0 bg-black/60 backdrop-blur-sm z-40 transition-opacity duration-300
        ${sidebarOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}
        md:hidden`}
        onClick={closeSidebar}
      />

        <aside
          className={`
            fixed top-0 left-0 h-full w-64 z-50 p-5
            bg-black border-r border-blue-500/30
            shadow-[0_0_20px_rgba(0,150,255,0.5)]
            transition-transform duration-300
            overflow-y-auto
            ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
          `}
        >

        <h2 className="text-center text-2xl font-extrabold text-white border-b border-blue-500/40 pb-3 
        drop-shadow-[0_0_6px_rgba(0,150,255,0.7)]">
          Categories
        </h2>

        <Navigation
          onCategorySelect={(cat) => {
            onCategorySelect(cat);
            closeSidebar();
          }}
        />
      </aside>
    </>
  );
}
