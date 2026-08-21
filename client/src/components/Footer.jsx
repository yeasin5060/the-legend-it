import React from "react";
import { NavLink } from "react-router-dom";
import { assets } from "../assets/assets";

const Footer = () => {
  return (
    <footer className="w-full border-t border-gray-200 bg-[#e9e7e9]">
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-10 px-5 py-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-16 lg:px-8">
        
        {/* Brand */}
        <div className="flex flex-col">
          <NavLink
            to="/"
            className="flex items-center gap-2"
          >
            <div className="flex h-8 w-8 items-center justify-center bg-white">
              <img
                src={assets.logo}
                alt="THE LEGEND IT"
                className="h-full w-full object-contain"
              />
            </div>

            <span className="text-[23px] font-bold tracking-[-0.5px] text-[#17171a]">
              THE LEGEND IT
            </span>
          </NavLink>

          <p className="mt-4 max-w-[230px] text-[16px] leading-6 text-[#55545a]">
            Empowering People. Enabling Growth.
          </p>
        </div>

        {/* Company */}
        <div className="flex flex-col">
          <h3 className="mb-3 text-[15px] font-bold text-[#202024]">
            Company
          </h3>

          <div className="flex flex-col gap-2.5">
            <NavLink
              to="/about"
              className="text-[16px] text-[#55545a] transition-colors hover:text-[#2559bd]"
            >
              About Us
            </NavLink>

            <NavLink
              to="/careers"
              className="text-[16px] text-[#55545a] transition-colors hover:text-[#2559bd]"
            >
              Careers
            </NavLink>

            <NavLink
              to="/contact"
              className="text-[16px] text-[#55545a] transition-colors hover:text-[#2559bd]"
            >
              Contact
            </NavLink>
          </div>
        </div>

        {/* Empowerment */}
        <div className="flex flex-col">
          <h3 className="mb-3 text-[15px] font-bold text-[#202024]">
            Empowerment
          </h3>

          <div className="flex flex-col gap-2.5">
            <NavLink
              to="/ecosystem"
              className="text-[16px] text-[#55545a] transition-colors hover:text-[#2559bd]"
            >
              Learning Ecosystem
            </NavLink>

            <NavLink
              to="/opportunities"
              className="text-[16px] text-[#55545a] transition-colors hover:text-[#2559bd]"
            >
              Opportunities
            </NavLink>

            <NavLink
              to="/mentorship"
              className="text-[16px] text-[#55545a] transition-colors hover:text-[#2559bd]"
            >
              Mentorship
            </NavLink>
          </div>
        </div>

        {/* Legal */}
        <div className="flex flex-col">
          <h3 className="mb-3 text-[15px] font-bold text-[#202024]">
            Legal
          </h3>

          <div className="flex flex-col gap-2.5">
            <NavLink
              to="/privacy-policy"
              className="text-[16px] text-[#55545a] transition-colors hover:text-[#2559bd]"
            >
              Privacy Policy
            </NavLink>

            <NavLink
              to="/terms"
              className="text-[16px] text-[#55545a] transition-colors hover:text-[#2559bd]"
            >
              Terms of Service
            </NavLink>
          </div>

          <p className="mt-6 text-[14px] leading-5 text-[#55545a]">
            © 2024 THE LEGEND IT. All rights reserved.
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;