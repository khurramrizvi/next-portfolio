import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <div className="text-center space-y-6">
        <h1 className="text-6xl font-semibold text-primary">404</h1>
        <h2 className="text-2xl font-medium text-secondary">Page Not Found</h2>
        <p className="text-lg text-secondary max-w-md">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <Link 
          href="/" 
          className="btn btn-primary inline-flex"
        >
          Go Home
        </Link>
      </div>
    </div>
  );
}