"use client";

import { Component } from "react";
import ErrorFallback from "./ErrorFallback";

export default class ErrorBoundary extends Component {
    constructor(props) {
        super(props);

        this.state = {
            hasError: false
        };

        this.handleReset = this.handleReset.bind(this);
    }

    static getDerivedStateFromError(error) {
        return {
            hasError: true
        };
    }

    componentDidCatch(error, errorInfo) {
        console.error(
            "Error caught by Error Boundary:",
            error,
            errorInfo
        );
    }

    handleReset() {
        this.setState({
            hasError: false
        });
    }

    render() {
        if (this.state.hasError) {
            return (
                <ErrorFallback
                    message="An unexpected error occurred."
                    onRetry={this.handleReset}
                />
            );
        }

        return this.props.children;
    }
}