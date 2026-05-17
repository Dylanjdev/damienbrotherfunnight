import { useState } from 'react'
import './App.css'

function App() {
  const [roastIndex, setRoastIndex] = useState(0)
  
  const roasts = [
    "His rhymes don't rhyme",
    "His flow has no rhythm",
    "His bars are straightforward",
    "His lyrics are forgettable",
    "His delivery is monotone",
    "His wordplay is nonexistent",
    "His production choices are questionable",
    "His verses are too short",
    "His hooks are unmemorable",
    "His talent is... overrated"
  ]

  const nextRoast = () => {
    setRoastIndex((prev) => (prev + 1) % roasts.length)
  }

  return (
    <>
      <section id="center">
        <div>
          <h1>🎤 Damien Smith 🎤</h1>
          <h2>The Mediocre Rapper Documentary</h2>
          <p className="subtitle">A Journey Through Unremarkable Bars and Forgettable Flows</p>
        </div>
      </section>

      <div className="ticks"></div>

      <section id="next-steps">
        <div id="docs">
          <h2>About Damien</h2>
          <p>Damien Smith is a rapper from planet Earth who has pursued the art of hip-hop with moderate success and even more moderate talent. His career has been marked by questionable life choices and equally questionable musical choices.</p>
          <ul>
            <li>🎵 Released 0 platinum albums</li>
            <li>🎙️ Toured 0 continents</li>
            <li>📊 Chart positions: Not mentioned</li>
            <li>🏆 Awards won: Community service awards, maybe</li>
            <li>⭐ Fan count: His mom counted as 1</li>
          </ul>
        </div>
        <div id="social">
          <h2>Why He's Mediocre</h2>
          <p>Click the button below to discover a new reason why Damien Smith's rapping career is remarkably unremarkable:</p>
          <div className="roast-card">
            <p>{roasts[roastIndex]}</p>
          </div>
          <button
            type="button"
            className="counter"
            onClick={nextRoast}
          >
            Show next reason
          </button>
          <p className="counter-text">
            Reason {roastIndex + 1} of {roasts.length}
          </p>
        </div>
      </section>

      <div className="ticks"></div>

      <section id="more-info">
        <div id="docs">
          <h2>His Greatest Hits</h2>
          <ul>
            <li>"I Like Sandwiches" - His most relatable track</li>
            <li>"Parking Lot Dreams" - A meditation on asphalt</li>
            <li>"Yeah Yeah Yeah" - His lyrical masterpiece</li>
            <li>"Generic Hook #7" - Indistinguishable from others</li>
            <li>"Why Am I Here?" - The only honest title</li>
          </ul>
        </div>
        <div id="social">
          <h2>Testimonials</h2>
          <p>"He's definitely a rapper" - Random Person</p>
          <p>"I've heard worse... actually no I haven't" - Music Critic</p>
          <p>"He tried his best, and that's what matters" - His Mom</p>
          <p>"I have no comment" - Hip-Hop Industry</p>
        </div>
      </section>

      <div className="ticks"></div>
      <section id="spacer">
        <p style={{ textAlign: 'center', marginTop: '2rem', fontSize: '0.9rem', opacity: 0.7 }}>
          © 2026 Damien Smith Mediocrity Corp. All rights reserved (but nobody's suing).
        </p>
      </section>
    </>
  )
}

export default App
