export default function Badge({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={`inline-block rounded-full bg-gold text-charcoal px-3 py-1 text-xs font-body font-semibold ${className}`}>
      {children}
    </span>
  );
}
