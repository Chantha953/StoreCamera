import React, { useEffect } from "react";
import Aos from "aos";
import {images} from "../components/SlideImages.js";
import "aos/dist/aos.css";

const GalleryPage = () => {
  return (
    <div className="container gallery-page mt-5 pt-5">
      <div className="text-center mb-5" data-aos="fade-up">
        <h1 className="fw-bold text-white">
          <span className="text-gradient">Gallery</span>
        </h1>
        <p className="text-secondary">
          Explore our collection of stunning camera shots and photography gear.
        </p>
      </div>

      <div className="row g-4">
        {images.map((img, index) => (
          <div
            key={index}
            className="col-12 col-sm-6 col-md-4 border rounded"
            data-aos="zoom-in"
          >
            <div className="gallery-item">
              <img src={img} alt={`Gallery ${index + 1}`} className="img-fluid" style={{height : "300px"}} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GalleryPage;
