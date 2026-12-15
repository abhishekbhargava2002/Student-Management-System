import Providers from "./providers";
import "./globals.css";

export const metadata = {
  title: "Student Management System",
  description: "Student management frontend",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
