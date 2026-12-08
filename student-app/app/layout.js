
import "bootstrap/dist/css/bootstrap.min.css";

import Link from "next/link";

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <body>

                {/* Bootstrap Navbar */}

                <nav className="navbar navbar-expand-lg navbar-dark bg-dark">

                    <div className="container">

                        <Link className="navbar-brand" href="/">
                            My Website
                        </Link>

                        <button
                            className="navbar-toggler"
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target="#navbarMenu"
                            aria-controls="navbarMenu"
                            aria-expanded="false"
                            aria-label="Toggle navigation"
                        >
                            <span className="navbar-toggler-icon"></span>
                        </button>

                        <div
                            className="collapse navbar-collapse"
                            id="navbarMenu"
                        >

                            <ul className="navbar-nav ms-auto">

                                <li className="nav-item">
                                    <Link className="nav-link" href="/">
                                        Home
                                    </Link>
                                </li>

                                <li className="nav-item">
                                    <Link className="nav-link" href="/about">
                                        About Us
                                    </Link>
                                </li>

                                <li className="nav-item">
                                    <Link className="nav-link" href="/students">
                                        Students
                                    </Link>
                                </li>

                            </ul>

                        </div>

                    </div>

                </nav>

                {/* Page Content */}

                <main className="container mt-4">
                    {children}
                </main>

            </body>
        </html>
    );
}
