export default function Navbar() {
  return (
    <nav className="w-full h-16 flex items-center justify-between px-6 bg-transparent sticky top-0 z-50 transition-colors duration-300">
      {/* TODO: Add logo, nav links, mega menu, mobile nav */}
      <div className="font-heading text-2xl text-olive">Olive Pallu</div>
      <div className="hidden md:flex gap-8 font-body text-base">
        {/* Nav links here */}
      </div>
      <div className="md:hidden">{/* Mobile nav icon */}</div>
    </nav>
  );
}
