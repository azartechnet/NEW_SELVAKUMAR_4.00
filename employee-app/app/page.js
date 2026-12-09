import Link from "next/link";

export default function Home()
{
  return(
    <div>
      <h1>Employee Management System</h1>
      <p>Welcome to Employee Management</p>
      <Link href="/employees">ViewEmployees</Link>
    </div>
  )
}
