import { Component } from 'react'

export default class PageErrorBoundary extends Component {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  render() {
    if (this.state.failed) return <main className="route-loading" role="alert"><h1>This page could not load.</h1><p>Please reload the page and try again.</p><button type="button" onClick={() => window.location.reload()}>Reload page</button> <a href="/">Go to home</a></main>
    return this.props.children
  }
}
