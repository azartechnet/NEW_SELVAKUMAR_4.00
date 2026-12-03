export default function StudentLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <header >
          <h1>Student Portal</h1>
        </header>
        <main >
          {children}
        </main>
        <footer>
          &copy; 2024 Student Portal. All rights reserved.
        </footer>
      </body>
    </html>
  );
}
