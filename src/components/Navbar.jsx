import { useState } from "react";
import { Link } from "react-scroll";
import { Wallet, Menu, X } from "lucide-react";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const links = ["Explore", "Statistic", "Resources", "Create"];

  return (
    <nav className="bg-[#090D09] text-white py-4 px-20 md:px-40 flex justify-between items-center fixed w-full top-0 z-50 shadow-md">
      {/* Logo */}
      <h1 className="text-2xl font-semibold cursor-pointer p-left">
        Mint <span className="text-[#b226E4]">Nfts</span>
      </h1>

      {/* Desktop Menu */}
      <ul className="hidden md:flex items-center gap-10 text-sm font-medium">
        {links.map((item) => (
          <li key={item}>
            <Link
              to={item.toLowerCase()}
              smooth={true}
              duration={600}
              offset={-80}
              className="cursor-pointer hover:text-[#b226E4] transition"
            >
              {item}
            </Link>
          </li>
        ))}
      </ul>

      {/* Connect Wallet Button */}
      <button className="hidden md:flex items-center gap-2 border border-[#b226E4] text-[#b226E4] px-4 py-2 rounded-full hover:bg-[#b226E4] hover:text-white transition">
        <Wallet size={18} />
        Connect wallet
      </button>

      {/* Mobile Menu Button */}
      <button
        className="md:hidden text-[#b226E4]"
        onClick={() => setOpen(!open)}
      >
        {open ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Mobile Dropdown */}
      {open && (
        <div className="absolute top-16 left-0 w-full bg-[#0B0F0B] flex flex-col items-center gap-6 py-6 border-t border-purple-500 md:hidden">
          {links.map((item) => (
            <Link
              key={item}
              to={item.toLowerCase()}
              smooth={true}
              duration={600}
              offset={-80}
              className="cursor-pointer text-lg hover:text-purple-400 transition"
              onClick={() => setOpen(false)}
            >
              {item}
            </Link>
          ))}
          <button className="flex items-center gap-2 border border-purple-500 text-purple-400 px-4 py-2 rounded-full hover:bg-purple-500 hover:text-white transition">
            <Wallet size={18} />
            Connect wallet
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
