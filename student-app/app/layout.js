
import Link from "next/link";
export default function RootLayout({ children }) {
  return (
    <html>
        <body>
          <nav>
          <Link href="/">Home</Link>{"|"}
          <Link href="/about">AboutUs</Link>{"|"}
          <Link href="/students">Students</Link>
          </nav>
          <hr/>
          {children}
        </body>
    </html>
  );
}
