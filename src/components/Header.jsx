import React, { useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import Aos from "aos";
import "aos/dist/aos.css";
const Header = () => {
  const navigate = useNavigate();
  useEffect(() => {
    Aos.init();
  }, []);
  return (
    <div className="container">
      <header
        className="d-flex justify-content-between align-items-center position-fixed top-0"
        style={{ transform: "translateY(20px)", width: "85%", zIndex: "100" }}
        data-aos="fade-down"
        data-aos-easing="linear"
        data-aos-duration="1500"
      >
        <div className="logo">
          <p className="text-white fw-bold fs-3 border px-4 rounded-5" style={{width : "63%",backdropFilter : "blur(20px)"}}>SONY ✌︎︎</p>
        </div>
        <ul className="nav-bar d-flex justify-content-between align-items-center border py-2 px-4 rounded-5">
          <li className="nav-item list-unstyled">
            <NavLink
              className={"text-decoration-none text-uppercase text-white"}
              to={""}
              end
            >
              Home<i className="fa-solid fa-house  ms-2 fs-6"></i>
            </NavLink>
          </li>
          <li className="nav-item list-unstyled">
            <NavLink
              className={"text-decoration-none text-uppercase text-white"}
              to={"about"}
            >
              About<i className="fa-solid fa-circle-info  ms-2 fs-6"></i>
            </NavLink>
          </li>
          <li className="nav-item list-unstyled">
            <NavLink
              className={"text-decoration-none text-uppercase text-white"}
              to={"product"}
            >
              Product<i className="fa-solid fa-camera  ms-2 fs-6"></i>
            </NavLink>
          </li>
          <li className="nav-item list-unstyled">
            <NavLink
              className={"text-decoration-none text-uppercase text-white"}
              to={"gallery"}
            >
              Gellery<i class="fa-regular fa-images ms-2 fs-6"></i>
            </NavLink>
          </li>
          <li className="nav-item list-unstyled">
            <NavLink
              className={"text-decoration-none text-uppercase text-white"}
              to={"cart"}
            >
              Cart<i className="fa-solid fa-cart-shopping  ms-2 fs-6"></i>
            </NavLink>
          </li>
        </ul>
        <div>
          <button
            onClick={() => navigate("/contact")}
            type="button"
            className="btn btnContact text-uppercase fw-bold text-white border-0 rounded-2"
          >
            <i class="fa-solid fa-phone me-2"></i>Contact Us
          </button>
          <button className="btn text-white fw-bold border btnSignIn rounded-3" onClick={()=>navigate("signin")}>Sign In <i class="fa-solid fa-right-to-bracket"></i></button>
        </div>
      </header>
    </div>
  );
};
export default Header;
