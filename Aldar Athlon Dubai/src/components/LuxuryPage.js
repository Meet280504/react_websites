// LuxuryPage.jsx
import React from "react";
// import "./LuxuryPage.css";
import "../App.css";
import { useEnquiryModal } from "./EnquiryModal";

const LuxuryPage = () => {
  const { openModal } = useEnquiryModal();
  return (
    <div id="about" className="luxury-page">
      {/* ----------- Section 1: Luxury Launch ----------- */}
      <section className="luxury-section">
        <div className="luxury-image">
          <img
            src="../Assets/banner2.webp"
            alt="Luxury View"
          />
        </div>
        <div className="luxury-text">
          <h2 className="font-semibold">
            About Aldar Athlon Rise
          </h2>
          <p>
            Rise at Athlon Aldar is set within a vibrant active-living community, where walking and cycling paths weave through lush parks, connecting homes to clubhouses and social spaces. Conveniently accessible via E611 and D54, Aldar Athlon ensures seamless connectivity to Dubai. Architecture blends with nature through terraced podiums, vertical gardens, and expansive windows overlooking serene pathways. Interiors feature light-filled layouts, ensuite bedrooms, practical kitchens, and private balconies, with each tower themed for creativity, wellness, play, and connection. Aldar Athlon Rise residents enjoy gyms, pools, studios, playrooms, cinema nights, and wellness hubs for a balanced lifestyle.
          </p>
          <button onClick={openModal} className="mt-4 font-semibold border-2 rounded-md border-[#997736] text-[#997736] hover:text-white px-6 py-2 hover:bg-[#997736] transition">DOWNLOAD BROCHURE</button>
        </div>
      </section>
    </div>
  );
};

export default LuxuryPage;
