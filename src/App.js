import React, { useState, useRef } from "react";

const sampleGallery = [
  { id: 1, url: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80" },
  { id: 2, url: "https://images.unsplash.com/photo-1465101162946-4377e57745c3?auto=format&fit=crop&w=400&q=80" },
  { id: 3, url: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=400&q=80" }
];

function App() {
  const [activeTab, setActiveTab] = useState("about");
  const [images, setImages] = useState(sampleGallery);
  const galleryRef = useRef(null);

  const tabs = [
    { id: "about", label: "About Me" },
    { id: "experience", label: "Experiences" },
    { id: "recommended", label: "Recommended" },
  ];

  const longAboutContent = (
    <p className="text-gray-300 leading-relaxed">
      Hello! I'm a results-driven Computer Science undergraduate at SRKR Engineering College, proficient in Java, Python, React.js, and SQL.
      Passionate about building full-stack web apps and scalable systems.
      <br /><br />
      Recent projects: My project on Hotel Booking Website using simple html,css and js.
      <br /><br />
      Excited about new tech, hackathons, and collaborating on innovative projects!
      <br /><br />
      (This text is long to show scroller behavior. You can scroll in this section.)
    </p>
  );

  const renderContent = () => {
    switch (activeTab) {
      case "about": return longAboutContent;
      case "experience":
        return (
          <ul className="list-disc list-inside text-gray-300 space-y-2">
            <b>Intern at Amazon India .</b>
            <li>Engineered and deployed canary testing pipelines to validate UI reliability, increasing system uptime by 25% for the fraud-detection and order-validation platform</li>
          </ul>
        );
      case "recommended":
        return (
          <div className="text-gray-300 space-y-2">
           
            <ul className="list-disc list-inside">
              <b>Tools</b>
              <li>Vs code</li>
              <li>GitHub</li>
            </ul>
          </div>
        );
      default: return null;
    }
  };

  const handleAddImage = (event) => {
    const file = event.target.files[0];
    if (file) {
      const imageURL = URL.createObjectURL(file);
      setImages((prev) => [...prev, { id: Date.now(), url: imageURL }]);
      setTimeout(() => {
        if (galleryRef.current) {
          galleryRef.current.scrollTo({ left: galleryRef.current.scrollWidth, behavior: "smooth" });
        }
      }, 100);
    }
  };

  const triggerFileInput = () => {
    document.getElementById("fileInput").click();
  };

  const scrollGallery = (dir) => {
    if (galleryRef.current) {
      galleryRef.current.scrollBy({ left: dir * 160, behavior: "smooth" });
    }
  };

  return (
    <div className="fixed inset-0 flex min-h-screen bg-[#0e0e10] overflow-hidden">
      {/* Left half (empty, for reference) */}
      <div className="w-2/5 h-full" />
      {/* Right half with widgets */}
      <div className="w-3/5 h-full flex items-center justify-center">
        <div className="flex flex-col w-full max-w-xl h-full gap-8">
          {/* Both widgets get flex-1 and min-h-0 so they split space evenly and are never pushed or resized by each other */}
          {/* Tabs Section */}
          <div className="flex flex-col flex-1 min-h-0 bg-[#121216] rounded-[16px] shadow-[0_0_18px_rgba(0,0,0,0.22)] p-8">
            <div className="flex gap-5 mb-5">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  aria-label={tab.label}
                  className={`px-5 py-2 rounded-lg text-base font-semibold transition-all outline-none focus:ring-2 ring-[#626268] ${
                    activeTab === tab.id
                      ? "bg-[#202022] text-white shadow ring-2"
                      : "text-gray-400 hover:bg-[#232326] hover:text-white"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
            {/* Content is inside a scrollable box that fills up remaining height */}
            <div className="transition-all duration-300 ease-in-out overflow-y-auto flex-1 pr-2 scrollbar-thin scrollbar-thumb-[#2c2c30] scrollbar-track-transparent">
              {renderContent()}
            </div>
          </div>
          {/* Gallery Section */}
          <div className="flex flex-col flex-1 min-h-0 bg-[#121216] rounded-[16px] shadow-[0_0_18px_rgba(0,0,0,0.22)] p-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-bold tracking-wide">Gallery</h2>
              <div className="flex items-center gap-3">
                <input
                  type="file"
                  id="fileInput"
                  accept="image/*"
                  onChange={handleAddImage}
                  className="hidden"
                />
                <button
                  onClick={triggerFileInput}
                  className="px-4 py-2 bg-[#18181b] text-white rounded-[12px] border border-[#232327] hover:bg-[#26262b] hover:scale-105 transition"
                >
                  + Add Image
                </button>
                <button
                  onClick={() => scrollGallery(-1)}
                  aria-label="Scroll left"
                  className="px-3 py-2 rounded-[12px] bg-[#1a1a1d] border border-[#232327] hover:bg-[#232327] hover:scale-110 transition"
                >
                  ◀
                </button>
                <button
                  onClick={() => scrollGallery(1)}
                  aria-label="Scroll right"
                  className="px-3 py-2 rounded-[12px] bg-[#1a1a1d] border border-[#232327] hover:bg-[#232327] hover:scale-110 transition"
                >
                  ▶
                </button>
              </div>
            </div>
            <div
              ref={galleryRef}
              className="flex gap-6 overflow-x-auto pb-2 scroll-smooth flex-1"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {images.map((img) => (
                <img
                  key={img.id}
                  src={img.url}
                  alt="Gallery image"
                  className="h-40 w-40 object-cover rounded-[12px] shadow-[0_0_10px_rgba(0,0,0,0.12)] border border-[#232327] transition-all duration-200 hover:scale-105"
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
