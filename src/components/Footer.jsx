import { Link, useLocation } from "react-router-dom";

export default function Footer() {

  const navigation = [
  { name: "Home", href: "/" },
  { name: "About", href: "/About" },
  { name: "Corporate", href: "/Corporate" },
  { name: "Products", href: "/Products" },
  { name: "Contact", href: "/Contact" },
  { name: "Career", href: "https://xcelerate.gronext.in/jobs" },
];
  return (
    <footer className="relative bg-white/70 backdrop-blur-md border-t border-gray-200 mt-12 shadow-inner">
      <div className="max-w-[1600px] mx-auto py-12 px-6 sm:px-8">
        {/* Top Section */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Logo */}
          <div className="flex justify-center md:justify-start">
            <a href="/">
              <img
                src="./src/assets/BrandLogo/digitalworld.svg"
                alt="Digital World Logo"
                className="h-35 w-auto"
              />
            </a>
          </div>

          {/* Navigation */}
          <nav className="flex flex-wrap justify-center gap-6 text-gray-700 text-md font-medium">
            {navigation.map((item) => (
              <span key={item.name} className="p-2 hover:text-red-500 duration-300">
                <Link to={item.href}>
                  {item.name}
                </Link>
              </span>
            ))}
          </nav>

          {/* Socials */}
          <div className="flex justify-center space-x-12 mt-4">
            {/* Facebook */}
            <a
              href="https://www.facebook.com/dwsurat/"
              target="_blank"
              rel="noopener noreferrer"
              className="group p-2 rounded-full bg-gray-100 hover:bg-blue-600 transition-all duration-300 shadow-sm hover:shadow-md"
            >
              <svg
                className="h-5 w-5 text-gray-700 group-hover:text-white transition-all"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M22.675 0h-21.35C.597 0 0 .6 0 1.337v21.326C0 23.403.597 24 1.325 24H12.82v-9.294H9.692v-3.622h3.128V8.413c0-3.1 1.894-4.788 4.66-4.788 1.325 0 2.466.099 2.799.143v3.24h-1.922c-1.506 0-1.797.716-1.797 1.765v2.316h3.588l-.467 3.622h-3.121V24h6.116C23.403 24 24 23.403 24 22.663V1.337C24 .6 23.403 0 22.675 0z" />
              </svg>
            </a>

            {/* Instagram */}
            <a
              href="https://www.instagram.com/digital.world_ind/?hl=en"
              target="_blank"
              rel="noopener noreferrer"
              className="group p-2 rounded-full bg-gray-100 hover:bg-pink-500 transition-all duration-300 shadow-sm hover:shadow-md"
            >
              <svg
                className="h-5 w-5 text-gray-700 group-hover:text-white transition-all"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M7.75 2A5.75 5.75 0 002 7.75v8.5A5.75 5.75 0 007.75 22h8.5A5.75 5.75 0 0022 16.25v-8.5A5.75 5.75 0 0016.25 2h-8.5zm0 1.5h8.5A4.25 4.25 0 0120.5 7.75v8.5A4.25 4.25 0 0116.25 20.5h-8.5A4.25 4.25 0 013.5 16.25v-8.5A4.25 4.25 0 017.75 3.5zm9 1a.75.75 0 100 1.5.75.75 0 000-1.5zM12 7a5 5 0 100 10 5 5 0 000-10zm0 1.5a3.5 3.5 0 110 7 3.5 3.5 0 010-7z" />
              </svg>
            </a>

            {/* WhatsApp */}
            <a
              href="https://wa.me/919375946462"
              target="_blank"
              rel="noopener noreferrer"
              className="group p-2 rounded-full bg-gray-100 hover:bg-green-500 transition-all duration-300 shadow-sm hover:shadow-md"
            >
              <svg
                className="h-5 w-5 text-gray-700 group-hover:text-white transition-all"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M20.52 3.48A11.91 11.91 0 0012 0C5.37 0 .01 5.36 0 11.98a11.9 11.9 0 001.67 6.1L0 24l6.17-1.63A11.94 11.94 0 0012 24c6.63 0 12-5.37 12-12 0-3.2-1.25-6.21-3.48-8.52zM12 22a9.88 9.88 0 01-5.21-1.51l-.37-.22-3.67.97.98-3.58-.24-.37A9.92 9.92 0 012 12C2 6.48 6.48 2 12 2s10 4.48 10 10-4.48 10-10 10zm5.5-7.4c-.3-.15-1.75-.87-2.02-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07a8.17 8.17 0 01-2.4-1.48 9.03 9.03 0 01-1.67-2.06c-.17-.3 0-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.23-.24-.58-.49-.5-.67-.5h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.86 1.22 3.06.15.2 2.1 3.2 5.07 4.48 2.97 1.28 3.56.98 4.2.92.65-.06 2.07-.85 2.37-1.67.3-.82.3-1.52.22-1.67-.07-.15-.27-.22-.57-.37z" />
              </svg>
            </a>
          </div>
        </div>

        {/* Divider */}
        <div className="my-8  h-[1px] bg-gradient-to-r from-transparent via-gray-300 to-transparent"></div>

        {/* Bottom Section */}
        <p className="text-center text-gray-500 text-sm">
          © {new Date().getFullYear()}{" "}
          <span className="font-semibold text-gray-700">Digital World</span>. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
