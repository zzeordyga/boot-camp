export default function ErrorFallback({ message, onRetry }) {
    return (
        <div className="error-container" role="alert">
            <div className="error-icon">!</div>

            <h3>Something went wrong</h3>

            <p>
                {message ||
                    "Unable to load posts. Please try again."}
            </p>

            {onRetry && (
                <button
                    className="primary-button"
                    onClick={onRetry}
                >
                    Try Again
                </button>
            )}
        </div>
    );
}