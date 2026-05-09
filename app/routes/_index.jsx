// Link is used for page navigation.
import { Link } from "react-router";

// Imports blog post data.
import { posts } from "../data/posts";

// Home page component.
export default function Home() {
  return (
    <section>
      <h1>Blog Feed</h1>

      <p>Select a post to read more.</p>

      {/* Loops through all posts */}
      <div className="post-list">
        {posts.map((post) => (
          // Creates clickable blog cards.
          <Link
            className="post-card"
            key={post.id}
            to={`/post/${post.id}`}
          >
            <h2>{post.title}</h2>

            <p>Click to read full post</p>
          </Link>
        ))}
      </div>
    </section>
  );
}