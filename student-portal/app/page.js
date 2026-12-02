import Link from "next/link";

export default function Home() {
  return (
    <div>
      <h1>Welcome to the Student Portal</h1>
      <nav>
        <ul>
          <li><Link href="/">Home</Link></li>
          <li><Link href="/about">About</Link></li>
          <li><Link href="/students">Students</Link></li>
          <li><Link href="/contact">Contact</Link></li>
        </ul>
      </nav>
    </div>
  );
}

