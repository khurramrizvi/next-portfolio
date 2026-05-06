import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-6 bg-[var(--canvas)]">
      <div className="text-center space-y-6">
        <h1 className="display-xl text-[var(--ink)]">404</h1>
        <h2 className="display-sm text-[var(--body)]">Page Not Found</h2>
        <p className="text-[var(--body)] max-w-md leading-relaxed">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <Link href="/" className="btn btn-primary inline-flex">
          Go Home
        </Link>
      </div>
    </div>
  );
}
