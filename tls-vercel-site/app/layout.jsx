import './globals.css';

export const metadata = {
  title: 'Transformative Leadership Solutions',
  description: 'Leadership training, executive coaching, and organizational assessments in Houston, Texas.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
