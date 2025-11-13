import React from "react";

const Footer = () => {
  return (
    <footer className="bg-[#141115] text-gray-300 px-20 md:px-40 py-16">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Brand + Subscribe */}
        <div>
          <h1 className="text-2xl font-semibold mb-3">
            Mint <span className="text-[#b226E4]">Nfts</span>
          </h1>
          <p className="text-sm mb-6">
            Get the latest Mint Nft’s updates
          </p>

          {/* Email Input */}
          <div className="flex items-center bg-[#0D0D0D] rounded-full overflow-hidden border border-[#b226E4]/50 w-full max-w-xs">
            <input
              type="email"
              placeholder="Your email"
              className="flex-1 bg-transparent px-4 py-2 text-sm outline-none text-white placeholder-gray-400"
            />
            <button
              className="px-6 py-2 text-sm font-medium rounded-full border border-[#B226E4] text-white transition"
              style={{
                background: "linear-gradient(90deg, #B226E4 5.07%, #0D0D0D 92.39%)",
              }}
            >
              Send
            </button>
          </div>
        </div>

        {/* Center star icon */}
        <div className="flex justify-center items-start mt-2">
          <span className="text-[#B226E4] text-2xl">★</span>
        </div>

        {/* Explore */}
        <div>
          <h3 className="text-white font-semibold mb-4">Explore</h3>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-[#B226E4] cursor-pointer">Art</li>
            <li className="hover:text-[#B226E4] cursor-pointer">Collectibles</li>
            <li className="hover:text-[#B226E4] cursor-pointer">Domain name</li>
            <li className="hover:text-[#B226E4] cursor-pointer">Utility</li>
          </ul>
        </div>

        {/* Statistics */}
        <div>
          <h3 className="text-white font-semibold mb-4">Statistics</h3>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-[#B226E4] cursor-pointer">Ranking</li>
            <li className="hover:text-[#B226E4] cursor-pointer">Activity</li>
          </ul>
        </div>

        {/* Resources */}
        <div>
          <h3 className="text-white font-semibold mb-4">Resources</h3>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-[#B226E4] cursor-pointer">Help center</li>
            <li className="hover:text-[#B226E4] cursor-pointer">Platform status</li>
            <li className="hover:text-[#B226E4] cursor-pointer">Partners</li>
            <li className="hover:text-[#B226E4] cursor-pointer">Marketplace</li>
            <li className="hover:text-[#B226E4] cursor-pointer">Blog</li>
          </ul>
        </div>
      </div>

      {/* Bottom line */}
      <div className="border-t border-gray-700 mt-10 pt-6 text-center text-sm text-gray-400">
        copyright © 2025 Mint Nfts. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
