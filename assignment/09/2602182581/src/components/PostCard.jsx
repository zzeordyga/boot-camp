export default function PostCard({ post }) {
    const formattedDate = post.createdAt?.toDate
        ? post.createdAt.toDate().toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric"
          })
        : "Date unavailable";

    return (
        <article className="post-card">
            <div className="post-card-header">
                <span className="post-category">
                    Article
                </span>

                <span className="post-date">
                    {formattedDate}
                </span>
            </div>

            <h3>{post.title}</h3>

            <p>{post.content}</p>
        </article>
    );
}