import './globals.css';
import Navbar from '../components/Navbar';

export const metadata = {
  title: 'SR Consulting',
  description: 'SR Consulting Services',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head />
      <body>
        <Navbar />
        <main>{children}</main>
      </body>
    </html>
  );
}