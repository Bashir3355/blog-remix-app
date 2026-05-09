# Blog Remix App

## Overview
Overview: This app changes a simple one-page blog into a multi-page blog using React Router.

File-based routing: Each file inside app/routes becomes a page route in the app.

root.jsx: This is the main layout that keeps the navbar visible on every page.

<Outlet />: This shows the current page content inside the main layout.

_index.jsx: This is the Home page that displays all blog post titles.

about.jsx: This page explains the purpose of the blog app.

post.$postId.jsx: This dynamic page shows one blog post based on the ID in the URL.

posts.js: This file stores the blog post data so other files can import and use it.

Link: Use Link when you want to move between pages without refreshing the browser.

useParams: Use useParams when you need to read a value from the URL, like postId.

.find(): Use .find() to search the posts array and get the correct post.

useNavigate: Use useNavigate when a button needs to send the user to another page.

CSS: The CSS file styles the navbar, blog cards, pages, and buttons.

Normal tests: These prove the Home page, About page, and valid blog posts work correctly.

Edge tests: These prove the app still works when the user enters a wrong post ID, refreshes, or goes back.

Blog Remix App is a multi-page blog application built with React Router.

This project demonstrates:

- File-based routing
- Persistent navigation layout
- Outlet layout pattern
- Dynamic blog post routes
- useParams hook
- useNavigate hook
- Basic CSS styling

## Pages

| Route | Description |
|---|---|
| `/` | Home blog feed |
| `/about` | About page |
| `/post/1` | Blog post detail page |
| `/post/2` | Blog post detail page |
| `/post/3` | Blog post detail page |

## Project Structure

```txt
app/
 ├── data/
 │    └── posts.js
 ├── routes/
 │    ├── _index.jsx
 │    ├── about.jsx
 │    └── post.$postId.jsx
 ├── app.css
 ├── root.jsx
 └── routes.ts
```

## Features

- Home feed displays all blog titles
- Each title links to a dynamic post page
- About page explains the app purpose
- Post page displays full post content
- Return to Feed button uses useNavigate
- Invalid post IDs show Post Not Found

## How to Run

```bash
npm install
npm run dev
```

Then open the local URL shown in the terminal.

## Normal Test Cases

1. Open `/` and confirm all blog titles display.
2. Click a blog title and confirm the correct post page opens.
3. Open `/about` and confirm the About page displays.

## Edge Test Cases

1. Open `/post/999` and confirm Post Not Found displays.
2. Refresh `/post/1` and confirm the post still loads.
3. Click Return to Feed and confirm it goes back to `/`.

## Assignment Requirements Completed

- File-based routing
- Persistent navigation layout
- Outlet pattern
- Dynamic post route
- useParams hook
- useNavigate hook
- CSS integration
- Normal and edge test cases