import Link from 'next/link';
import { ArrowLeft, Megaphone } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center px-4">
        <Megaphone className="h-16 w-16 text-navy/20 mx-auto mb-6" />
        <h1 className="font-heading text-6xl font-bold text-navy mb-4">404</h1>
        <h2 className="font-heading text-2xl text-gray-800 mb-4">Page Not Found</h2>
        <p className="text-gray-600 mb-8 max-w-md mx-auto">
          The page you&apos;re looking for doesn&apos;t exist or has been moved. Let&apos;s get you back to the movement.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 btn-secondary"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Home
        </Link>
      </div>
    </div>
  );
}
