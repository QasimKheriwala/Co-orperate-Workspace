import './globals.css';
import { Toaster } from 'react-hot-toast';

export default function RootLayout({ children }: any) {
  return (
    <html>
      <body>
        {children}

        {/* Global Toast Notifications */}
        <Toaster position="top-right" />
      </body>
    </html>
  );
}
