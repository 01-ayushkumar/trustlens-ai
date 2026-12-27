
import './App.css'

function App() {
  return (
    <main className="container">
      <nav>
        <h2>TrustLens AI</h2>
        <span className="status">Under Development</span>
      </nav>

      <section className="hero">
        <p className="tag">AI-POWERED REVIEW INTELLIGENCE</p>

        <h1>Look Beyond the Stars.<br />
          <span>Discover Trust.</span>
        </h1>

        <p className="description">
          Understand customer reviews, identify suspicious
          patterns and discover meaningful insights with AI.
        </p>

        <div className="features">
          <article>
            <h3>Sentiment Analysis</h3>
            <p>Understand customer opinions.</p>
          </article>

          <article>
            <h3>Review Authenticity</h3>
            <p>Identify suspicious review patterns.</p>
          </article>

          <article>
            <h3>AI Insights</h3>
            <p>Get intelligent review summaries.</p>
          </article>
        </div>

        <p className="progress">
          Week 1 — Project Initialization
        </p>
      </section>

      <footer>
        Developed by Aayush Kumar | TrustLens AI
      </footer>
    </main>
  )
}

export default App
