import type { Metadata } from 'next';
import './globals.css';
import ClientLayout from './client-layout';

export const metadata: Metadata = {
  title: {
    default: 'Megens-Sedor for Congress | NY-25 | Not Me, Us',
    template: '%s | Megens-Sedor for Congress',
  },
  description:
    'Sebastian Megens-Sedor is running a grassroots, people-powered campaign for New York\'s 25th Congressional District. Funded by working people, not corporate PACs. Medicare for All, Green New Job Guarantee, Housing Justice.',
  keywords: [
    'Sebastian Megens-Sedor',
    'NY-25',
    'Congress',
    'Democratic Socialist',
    'Medicare for All',
    'Green New Deal',
    'grassroots campaign',
    'Rochester',
  ],
  openGraph: {
    title: 'Megens-Sedor for Congress | They Have the Money. We Have the People.',
    description:
      'A grassroots campaign for NY-25. Funded by working people, not corporate PACs.',
    siteName: 'Megens-Sedor for Congress',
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
