export default function Newsletter() {
  return (
    <section className="py-12 bg-cream flex flex-col items-center">
      <h2 className="font-heading text-2xl mb-4 text-olive">Subscribe to our Newsletter</h2>
      <form className="flex gap-2">
        <input type="email" placeholder="Your email" className="rounded-full px-4 py-2 border border-beige bg-soft-white font-body" />
        <button type="submit" className="rounded-full px-6 py-2 bg-maroon text-soft-white font-body font-medium border-2 border-gold hover:bg-olive hover:border-gold-light transition-colors duration-200">Subscribe</button>
      </form>
    </section>
  );
}
