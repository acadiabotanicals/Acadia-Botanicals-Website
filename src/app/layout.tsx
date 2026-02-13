import type { Metadata } from 'next';
import './globals.css';
import ClientLayout from './client-layout';

export const metadata: Metadata = {
  title: {
    default: 'Santos for Congress | NY-25 | Not Me, Us',
    template: '%s | Santos for Congress',
  },
  description:
    'Maria Santos is running a grassroots, people-powered campaign for New York\'s 25th Congressional District. Funded by working people, not corporate PACs. Medicare for All, Green New Job Guarantee, Housing Justice.',
  keywords: [
    'Maria Santos',
    'NY-25',
    'Congress',
    'Democratic Socialist',
    'Medicare for All',
    'Green New Deal',
    'grassroots campaign',
    'Rochester',
  ],
  openGraph: {
    title: 'Santos for Congress | They Have the Money. We Have the People.',
    description:
      'A grassroots campaign for NY-25. Funded by working people, not corporate PACs.',
    siteName: 'Santos for Congress',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
