import { Component } from 'react'

/** Catches unexpected render errors so visitors still see a way to reach Leomi. */
export default class ErrorBoundary extends Component {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error) {
    console.error('Leomi site error:', error)
  }

  render() {
    if (!this.state.hasError) return this.props.children
    return (
      <div className="state-screen" role="alert">
        <h1>Something went wrong</h1>
        <p>Sorry about that. Please reload the page, or contact Leomi directly on 0796 844 777.</p>
        <a className="btn btn--primary btn--md" href="/"><span>Reload the site</span></a>
      </div>
    )
  }
}
