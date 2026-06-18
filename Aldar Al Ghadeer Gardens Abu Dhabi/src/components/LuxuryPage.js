// LuxuryPage.jsx
import React from "react";
// import "./LuxuryPage.css";
import "../App.css";
import { useEnquiryModal } from "./EnquiryModal";
import { FaLocationDot } from "react-icons/fa6";

const LuxuryPage = () => {
  const { openModal } = useEnquiryModal();
  return (
    <div id="about" className="luxury-page">
      {/* ----------- Section 1: Luxury Launch ----------- */}
      <section className="luxury-section">
        <div className="luxury-image">
          <img
            src="../Assets/banner1.webp"
            alt="Luxury View"
          />
        </div>
        <div className="luxury-text">
          <h2 className="font-semibold">
            Aldar Al Ghadeer Gardens
          </h2>
          <div className="luxury-location flex items-center">
            <FaLocationDot className="text-[#997736] mr-2" />
            <span className="text-[#997736] font-bold text-lg">Al Ghadeer, Abu Dhabi</span>
          </div>
          <p>
            Aldar Al Ghadeer Gardens Abu Dhabi is a thoughtfully designed community where nature, comfort, and convenience come together. Surrounded by open landscapes, shaded green spaces, and walkable surroundings, it offers a calm and connected lifestyle for modern families. With schools close to home and the city always within easy reach, everyday living feels simpler and more balanced. Al Ghadeer Gardens by Aldar blends peaceful desert-inspired surroundings with contemporary living, creating a place where home extends beyond walls. From sweeping views to relaxing outdoor spaces, Al Ghadeer Gardens is where life grows, connections deepen, and every day feels more open, refreshing, and fulfilling.
          </p>
          <button onClick={openModal} className="mt-4 font-semibold border-2 rounded-md border-[#997736] text-[#997736] hover:text-white px-6 py-2 hover:bg-[#997736] transition">DOWNLOAD BROCHURE</button>
        </div>
      </section>
    </div>
  );
};

export default LuxuryPage;
