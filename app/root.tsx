// Imports React Router components used for layout and navigation.
import {
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  Link,
} from "react-router";

// Imports global CSS styling.
import "./app.css";

// Adds page title and meta description.
export function meta() {
  return [
    { title: "Blog Remix App" },
    { name: "description", content: "Multi-page blog app" },
  ];
}

// Main layout shown on every page.
export default function App() {
  return (
    <html lang="en">
      <head>
        {/* Displays metadata and CSS links */}
        <Meta />
        <Links />
      </head>

      <body>
        {/* Navigation bar used across the whole app */}
        <nav className="navbar">
          <h2>Blog App</h2>

          <div>
            {/* Link navigates without refreshing page */}
            <Link to="/">Home</Link>

            {/* Opens About page */}
            <Link to="/about">About</Link>
          </div>
        </nav>

        {/* Outlet displays current route page */}
        <main className="container">
          <Outlet />
        </main>

        {/* Keeps scroll position during navigation */}
        <ScrollRestoration />

        {/* Loads React Router scripts */}
        <Scripts />
      </body>
    </html>
  );
}