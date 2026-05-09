// useParams reads URL values and useNavigate moves between pages.
import { useNavigate, useParams } from "react-router";

// Imports blog data.
import { posts } from "../data/posts";

// Dynamic post page component.
export default function PostView() {

  // Gets postId from URL.
  const { postId } = useParams();

  // Used for button navigation.
  const navigate = useNavigate();

  // Finds matching blog post using the ID.
  const post = posts.find(
    (item) => item.id === Number(postId)
  );

  // Runs when post is not found.
  if (!post) {
    return (
      <div>
        <h1>Post Not Found</h1>

        {/* Button sends user back home */}
        <button
          className="button"
          onClick={() => navigate("/")}
        >
          Return to Feed
        </button>
      </div>
    );
  }

  // Displays selected blog post.
  return (
    <div className="page-card">

      {/* Blog title */}
      <h1>{post.title}</h1>

      {/* Blog content */}
      <p>{post.content}</p>

      {/* Programmatic navigation button */}
      <button
        className="button"
        onClick={() => navigate("/")}
      >
        Return to Feed
      </button>
    </div>
  );
}