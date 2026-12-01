import Link from "next/link";

export default function HomePage() {
    return (
        <div className="container home-page">
            <section className="home-hero">
                <span className="hero-label">
                    NEXT.JS & FIREBASE
                </span>

                <h1>
                    Discover Ideas.
                    <br />
                    <span>Stay Connected.</span>
                </h1>

                <p>
                    PostSpace is a modern platform for discovering
                    articles, exploring technology, and staying
                    updated through real-time data synchronization.
                </p>

                <Link
                    href="/posts"
                    className="primary-button"
                >
                    Explore Posts →
                </Link>
            </section>

            <section className="features-section">
                <div className="features-heading">
                    <span className="section-label">
                        OUR FEATURES
                    </span>

                    <h2>Built for a better experience</h2>

                    <p>
                        Powered by modern web development technologies.
                    </p>
                </div>

                <div className="features-grid">
                    <article className="feature-card">
                        <span className="feature-number">
                            01
                        </span>

                        <h3>Real-time Updates</h3>

                        <p>
                            Receive the latest posts automatically
                            through Firebase Cloud Firestore.
                        </p>
                    </article>

                    <article className="feature-card">
                        <span className="feature-number">
                            02
                        </span>

                        <h3>Easy Navigation</h3>

                        <p>
                            Explore articles with seamless navigation
                            powered by Next.js App Router.
                        </p>
                    </article>

                    <article className="feature-card">
                        <span className="feature-number">
                            03
                        </span>

                        <h3>Reliable Experience</h3>

                        <p>
                            Enjoy clear loading states, error handling,
                            and responsive interfaces.
                        </p>
                    </article>
                </div>
            </section>
        </div>
    );
}