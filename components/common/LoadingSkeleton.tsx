export default function LoadingSkeleton({ className = '' }: { className?: string }) {
  return <div className={`animate-pulse bg-beige rounded ${className}`} />;
}
