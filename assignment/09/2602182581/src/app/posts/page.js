import PostList from "../../components/PostList";
import ErrorBoundary from "../../components/ErrorBoundary";

export const metadata = {
    title: "Posts | PostSpace",
    description: "Explore the latest articles on PostSpace."
};

export default function PostsPage() {
    return (
        <div className="container posts-page">
            <section className="posts-hero">
                <span className="hero-label">
                    DISCOVER OUR ARTICLES
                </span>

                <h1>Explore Our Latest Posts</h1>

                <p>
                    Discover insights about technology and web
                    development with real-time updates from Firebase.
                </p>
            </section>

            <ErrorBoundary>
                <PostList />
            </ErrorBoundary>
        </div>
    );
}