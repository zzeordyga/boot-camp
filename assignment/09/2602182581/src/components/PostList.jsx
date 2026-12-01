"use client";

import { useEffect, useState } from "react";

import {
    getPosts,
    subscribeToPosts
} from "../lib/posts";

import PostCard from "./PostCard";
import Loading from "./Loading";
import ErrorFallback from "./ErrorFallback";

export default function PostList() {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [search, setSearch] = useState("");
    const [retryCount, setRetryCount] = useState(0);

    useEffect(() => {
        let isMounted = true;
        let unsubscribe = null;

        async function loadPosts() {
            try {
                setLoading(true);
                setError(null);

                // Fetch initial posts from Firestore
                const initialPosts = await getPosts();

                if (!isMounted) {
                    return;
                }

                setPosts(initialPosts);
                setLoading(false);

                // Listen for real-time Firestore updates
                unsubscribe = subscribeToPosts(
                    (updatedPosts) => {
                        if (isMounted) {
                            setPosts(updatedPosts);
                            setLoading(false);
                            setError(null);
                        }
                    },
                    (firestoreError) => {
                        if (isMounted) {
                            console.error(firestoreError);

                            setError(
                                "Unable to synchronize posts."
                            );

                            setLoading(false);
                        }
                    }
                );
            } catch (fetchError) {
                if (isMounted) {
                    console.error(fetchError);

                    setError(
                        "Unable to load posts. Please check your connection and try again."
                    );

                    setLoading(false);
                }
            }
        }

        loadPosts();

        // Clean up the Firestore listener
        return () => {
            isMounted = false;

            if (unsubscribe) {
                unsubscribe();
            }
        };
    }, [retryCount]);

    function handleRetry() {
        setRetryCount((previousCount) => previousCount + 1);
    }

    const searchTerm = search.trim().toLowerCase();

    const filteredPosts = posts.filter((post) => {
        const title = (post.title || "").toLowerCase();
        const content = (post.content || "").toLowerCase();

        return (
            title.includes(searchTerm) ||
            content.includes(searchTerm)
        );
    });

    if (loading) {
        return <Loading />;
    }

    if (error) {
        return (
            <ErrorFallback
                message={error}
                onRetry={handleRetry}
            />
        );
    }

    return (
        <section className="posts-section">
            <div className="section-header">
                <div>
                    <h2>Latest Posts</h2>

                    <p>
                        Discover the latest articles and insights.
                    </p>
                </div>

                <input
                    type="search"
                    className="search-input"
                    placeholder="Search posts..."
                    aria-label="Search posts"
                    value={search}
                    onChange={(event) =>
                        setSearch(event.target.value)
                    }
                />
            </div>

            <div className="posts-information">
                <p>
                    Showing {filteredPosts.length} of{" "}
                    {posts.length} posts
                </p>

                <span className="live-status">
                    <span className="live-dot"></span>
                    Live updates
                </span>
            </div>

            {filteredPosts.length > 0 ? (
                <div className="posts-grid">
                    {filteredPosts.map((post) => (
                        <PostCard
                            key={post.id}
                            post={post}
                        />
                    ))}
                </div>
            ) : (
                <div className="empty-state">
                    <h3>No posts found</h3>

                    <p>
                        {searchTerm
                            ? "Try searching with a different keyword."
                            : "There are currently no posts available."}
                    </p>

                    {searchTerm && (
                        <button
                            className="primary-button"
                            onClick={() => setSearch("")}
                        >
                            Clear Search
                        </button>
                    )}
                </div>
            )}
        </section>
    );
}