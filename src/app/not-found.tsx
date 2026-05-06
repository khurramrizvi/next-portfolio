import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-6 bg-[var(--canvas)]">
      <div className="text-center space-y-6">
        <h1 className="hero-display text-[var(--ink)]">404</h1>
        <p className="product-tile-subtitle text-[var(--ink)]">Page Not Found</p>
        <p className="text-[var(--ink-muted-80)] max-w-md mx-auto text-base leading-[1.47]">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <Link href="/" className="btn btn-primary inline-flex">
          Go Home
        </Link>
      </div>
    </div>
  );
}
