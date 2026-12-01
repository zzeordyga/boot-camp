export default function Loading() {
    return (
        <div className="loading-container" role="status">
            <div className="loading-spinner"></div>

            <h3>Loading posts...</h3>

            <p>Please wait while we retrieve the latest articles.</p>
        </div>
    );
}