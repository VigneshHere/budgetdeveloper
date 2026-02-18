import './globals.css';

export const metadata = {
  title: 'budgetdeveloper.in',
  description: 'Senior Frontend Architect — React & Angular'
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
