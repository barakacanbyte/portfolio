const navLinks = [
  { href: "#about", label: "About" },
  { href: "#building", label: "Building" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

const Header = () => (
  <header className="absolute top-0 left-0 w-full z-50">
    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
      <nav className="py-7" aria-label="Main">
        <div className="flex items-center justify-between gap-4 sm:gap-8">
          <a
            href="#about"
            className="flex items-center gap-3 group"
            aria-label="Baraka Mangesho, go to About"
          >
            <span className="w-16 h-16 sm:w-20 sm:h-20 rounded-full border-2 border-primary flex items-center justify-center text-2xl sm:text-3xl font-bold text-primary-dark group-hover:bg-primary-dark group-hover:text-white transition-colors duration-300">
              BM
            </span>
          </a>
          <div className="hidden md:flex items-center gap-6 text-lg font-medium">
            {navLinks.map(({ href, label }) => (
              <a
                key={href}
                href={href}
                className="hover:text-primary-dark transition-colors"
              >
                {label}
              </a>
            ))}
          </div>
          <a
            href="#contact"
            className="button-hover-effect px-6 py-4 sm:px-7 sm:py-5 border border-primary-dark rounded-full bg-transparent text-black text-lg sm:text-xl font-medium transition-all duration-300"
          >
            <span>Contact Me</span>
          </a>
        </div>
      </nav>
    </div>
  </header>
);

export default Header;
