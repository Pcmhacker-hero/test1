import './globals.css';
import { AuthProvider } from '../context/AuthContext';

export const metadata = {
  title: 'Finance Portfolio Tracker',
  description: 'Manage and monitor your investment holdings and portfolio metrics seamlessly.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-dark-bg text-gray-100 antialiased min-h-screen">
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
