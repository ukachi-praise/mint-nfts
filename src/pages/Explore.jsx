import React from "react";
import { motion } from "framer-motion";

import nft1 from "../assets/nft1.png";
import nft2 from "../assets/nft2.png";
import nft3 from "../assets/nft3.png";

import bubble1 from "../assets/bubble1.png";
import bubble2 from "../assets/bubble2.png";

import avatar1 from "../assets/avatar1.png";
import avatar2 from "../assets/avatar2.png";
import avatar3 from "../assets/avatar3.png";
import avatar4 from "../assets/avatar4.png";
import avatar5 from "../assets/avatar5.png";

const HeroSection = () => {
  // animation for NFT cards
  const nftVariant = {
    hidden: { opacity: 0, y: 80 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.3, duration: 0.8, ease: "easeOut" },
    }),
  };

  // floating + glowing bubble animation
  const bounceTransition = {
    y: {
      duration: 2,
      repeat: Infinity,
      repeatType: "reverse",
      ease: "easeInOut",
    },
  };

  return (
    <section className="relative bg-gradient-to-b from-black via-[#0a001a] to-[#140030] text-white min-h-screen px-8 md:px-16 flex flex-col justify-center overflow-hidden">
     

      {/* Hero Section */}
      <div className="flex flex-col md:flex-row justify-between items-center mt-12">
        {/* Left Side */}
        <div className="max-w-lg z-10">
          <p className="text-sm uppercase text-gray-400 mb-3">
            Collect your trending NFTs
          </p>
          <h2 className="text-5xl font-bold leading-tight mb-4">
            Discover & Collect <br />
            <span className="text-purple-400">Extraordinary</span> Digital Art <br />
            and Rare NFT’s
          </h2>
          <p className="text-gray-400 mb-8">
            Join the marketplace for creative artists and collectors.
            Discover unique digital artwork and own your favorite NFTs.
          </p>

          <button className="bg-gradient-to-r from-purple-500 to-indigo-600 px-6 py-3 rounded-full text-white font-semibold shadow-lg hover:opacity-90 transition">
            Explore More
          </button>

          {/* NFT Authors */}
          <div className="flex items-center space-x-3 mt-6">
            <div className="flex -space-x-3">
              <img src={avatar1} alt="NFT author" className="w-10 h-10 rounded-full border-2 border-black" />
              <img src={avatar2} alt="NFT author" className="w-10 h-10 rounded-full border-2 border-black" />
              <img src={avatar3} alt="NFT author" className="w-10 h-10 rounded-full border-2 border-black" />
              <img src={avatar4} alt="NFT author" className="w-10 h-10 rounded-full border-2 border-black" />
               <img src={avatar5} alt="NFT author" className="w-10 h-10 rounded-full border-2 border-black" />

            </div>
            <span className="text-gray-400 text-sm">
              <span className="text-white font-semibold">25+</span> The best NFT Authors
            </span>
          </div>
        </div>

        {/* Right Side NFT images */}
        <div className="flex space-x-6 mt-10 md:mt-0 relative z-10">
          {[nft1, nft2, nft3].map((img, i) => (
            <motion.img
              key={i}
              custom={i}
              variants={nftVariant}
              initial="hidden"
              animate="visible"
              src={img}
              alt={`NFT ${i + 1}`}
              className="w-40 md:w-52 rounded-3xl bg-gradient-to-b from-purple-800 to-purple-600 p-2 shadow-2xl"
            />
          ))}
        </div>
      </div>

      {/* Floating Bubbles */}
      <motion.img
        src={bubble1}
        alt="Bubble 1"
        animate={{ y: [0, -30, 0], scale: [1, 1.05, 1] }}
        transition={bounceTransition}
        className="absolute top-28 left-32 w-20 opacity-70 blur-sm"
      />
      <motion.img
        src={bubble2}
        alt="Bubble 2"
        animate={{ y: [0, -40, 0], scale: [1, 1.1, 1] }}
        transition={bounceTransition}
        className="absolute bottom-36 right-24 w-24 opacity-80 blur-sm"
      />
    </section>
  );
};

export default HeroSection;
