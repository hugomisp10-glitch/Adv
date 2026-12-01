import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'

class Boundary extends React.Component<{ children: React.ReactNode }, { err?: Error }> {
  state: { err?: Error } = {}
  static getDerivedStateFromError(err: Error) { return { err } }
  render() {
    if (this.state.err) return (
      <div style={{ padding: 24, color: '#fff' }}>
        <h2>Ups, algo correu mal 🎄</h2>
        <pre style={{ whiteSpace: 'pre-wrap', color: '#fbb' }}>{String(this.state.err.stack || this.state.err)}</pre>
        <button onClick={() => { localStorage.removeItem('magia24:v2'); location.reload() }}>Repor dados e recarregar</button>
      </div>
    )
    return this.props.children
  }
}
ReactDOM.createRoot(document.getElementById('root')!).render(<React.StrictMode><Boundary><App /></Boundary></React.StrictMode>)
