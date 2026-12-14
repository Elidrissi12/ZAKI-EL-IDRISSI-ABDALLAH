import React from "react";

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    // In production, this could be sent to a logging service
    // console.error(error, info);
  }

  render() {
    if (this.state.hasError) {
      return <div style={{ padding: 24 }}>Une erreur est survenue. Rechargez la page pour réessayer.</div>;
    }
    return this.props.children;
  }
}

export default ErrorBoundary;


