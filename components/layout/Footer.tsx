export default function Footer() {
  return (
    <footer className="bg-cream border-t border-beige py-10 mt-16">
      <div className="container mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="font-heading text-2xl text-olive">Olive Pallu</div>
        <div className="flex flex-col md:flex-row gap-4 text-charcoal font-body">
          {/* TODO: Add footer links and social icons */}
        </div>
        <div className="text-gold text-sm">© {new Date().getFullYear()} Olive Pallu. All rights reserved.</div>
      </div>
    </footer>
  );
}
