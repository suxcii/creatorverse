import { Link } from 'react-router-dom'
import heroImage from '../assets/hero-illustration.png'
import { PetalFlower, LeafSprig, TinyPetal, DaisySmall, Swirl, BranchLeaf } from '../components/Doodles'

const ambientPetals = [
  { top: '38%', left: '3%', size: 14, color: '#7c5cbf', opacity: 0.3 },
  { top: '55%', left: '7%', size: 18, color: '#e0479e', opacity: 0.28 },
  { top: '65%', left: '2%', size: 12, color: '#3db8b0', opacity: 0.32 },
  { top: '42%', right: '4%', size: 16, color: '#3db8b0', opacity: 0.28 },
  { top: '58%', right: '6%', size: 14, color: '#7c5cbf', opacity: 0.3 },
  { top: '70%', right: '3%', size: 20, color: '#e0479e', opacity: 0.28 },
]

function Home() {
  return (
    <main className="home-page">
      <div className="home-blobs" aria-hidden="true">
        <span className="home-blob home-blob-purple" />
        <span className="home-blob home-blob-teal" />
        <span className="home-blob home-blob-pink" />
      </div>

      <div className="home-florals home-florals-top-left" aria-hidden="true">
        <div className="home-floral-item" style={{ top: 0, left: 8 }}><PetalFlower size={72} color="#7c5cbf" opacity={0.5} /></div>
        <div className="home-floral-item" style={{ top: 32, left: 80 }}><DaisySmall size={44} color="#e0479e" opacity={0.6} /></div>
        <div className="home-floral-item" style={{ top: 64, left: 0 }}><LeafSprig size={52} color="#3db8b0" opacity={0.55} /></div>
        <div className="home-floral-item" style={{ top: 8, left: 112 }}><TinyPetal size={18} color="#7c5cbf" opacity={0.45} /></div>
        <div className="home-floral-item" style={{ top: 96, left: 64 }}><TinyPetal size={14} color="#3db8b0" opacity={0.4} /></div>
        <div className="home-floral-item" style={{ top: 112, left: 112 }}><Swirl size={32} color="#e0479e" opacity={0.45} /></div>
      </div>

      <div className="home-florals home-florals-top-right" aria-hidden="true">
        <div className="home-floral-item" style={{ top: 0, right: 8 }}><PetalFlower size={68} color="#3db8b0" opacity={0.45} /></div>
        <div className="home-floral-item" style={{ top: 40, right: 80 }}><DaisySmall size={38} color="#7c5cbf" opacity={0.55} /></div>
        <div className="home-floral-item" style={{ top: 8, right: 64 }}><TinyPetal size={20} color="#e0479e" opacity={0.5} /></div>
        <div className="home-floral-item" style={{ top: 72, right: 8 }}><BranchLeaf size={64} color="#7c5cbf" opacity={0.4} /></div>
        <div className="home-floral-item" style={{ top: 112, right: 96 }}><TinyPetal size={12} color="#3db8b0" opacity={0.38} /></div>
        <div className="home-floral-item" style={{ top: 24, right: 128 }}><Swirl size={28} color="#7c5cbf" opacity={0.4} /></div>
      </div>

      <div className="home-content-wrap">
        <header className="home-header">
          <p className="home-eyebrow">Welcome to</p>
          <h1 className="home-title">Creatorverse</h1>
          <p className="home-description">
            Discover creators who inspire, entertain, teach, and make the
            internet a little more interesting.
          </p>
        </header>

        <div className="home-hero-row">
          <div className="home-hero-florals home-hero-florals-left" aria-hidden="true">
            <PetalFlower size={66} color="#7c5cbf" opacity={0.45} />
            <TinyPetal size={22} color="#e0479e" opacity={0.5} />
            <LeafSprig size={56} color="#3db8b0" opacity={0.5} />
            <TinyPetal size={16} color="#7c5cbf" opacity={0.4} />
            <DaisySmall size={42} color="#e0479e" opacity={0.5} />
          </div>

          <div className="home-hero-image">
            <img
              src={heroImage}
              alt="Illustration of a creator with pink hair listening to music, surrounded by stars and fish"
            />
          </div>

          <div className="home-hero-florals home-hero-florals-right" aria-hidden="true">
            <DaisySmall size={52} color="#3db8b0" opacity={0.5} />
            <TinyPetal size={18} color="#7c5cbf" opacity={0.45} />
            <BranchLeaf size={70} color="#7c5cbf" opacity={0.4} />
            <Swirl size={36} color="#3db8b0" opacity={0.45} />
            <TinyPetal size={20} color="#e0479e" opacity={0.5} />
            <PetalFlower size={58} color="#e0479e" opacity={0.4} />
          </div>
        </div>

        <div className="home-actions">
          <Link to="/creators" className="home-btn home-btn-primary">
            <span aria-hidden="true">✦</span> View all creators
          </Link>
          <Link to="/add" className="home-btn home-btn-secondary">
            <span aria-hidden="true">✦</span> Add a creator
          </Link>
        </div>

        <div className="home-bottom-florals" aria-hidden="true">
          <TinyPetal size={16} color="#7c5cbf" opacity={0.38} />
          <DaisySmall size={38} color="#3db8b0" opacity={0.4} />
          <TinyPetal size={12} color="#e0479e" opacity={0.45} />
          <BranchLeaf size={60} color="#7c5cbf" opacity={0.32} />
          <TinyPetal size={18} color="#3db8b0" opacity={0.38} />
          <Swirl size={30} color="#e0479e" opacity={0.4} />
          <TinyPetal size={14} color="#7c5cbf" opacity={0.35} />
          <DaisySmall size={32} color="#e0479e" opacity={0.38} />
          <TinyPetal size={16} color="#3db8b0" opacity={0.32} />
        </div>

        <footer className="home-footer">
          <small>
            Explore science, anime, fashion, music, lifestyle, and more.
          </small>
        </footer>
      </div>

      {ambientPetals.map((p, i) => (
        <div
          key={i}
          className="home-ambient-petal"
          style={{ top: p.top, left: p.left, right: p.right }}
          aria-hidden="true"
        >
          <TinyPetal size={p.size} color={p.color} opacity={p.opacity} />
        </div>
      ))}
    </main>
  )
}

export default Home
