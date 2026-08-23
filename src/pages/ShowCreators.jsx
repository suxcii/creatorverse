import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../client'
import CreatorCard from '../components/CreatorCard'
import { PetalFlower, TinyPetal, Swirl, DaisySmall } from '../components/Doodles'

function ShowCreators() {
  const [creators, setCreators] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchCreators = async () => {
      const { data, error } = await supabase
        .from('creators')
        .select('*')

      if (error) {
        console.error('Error fetching creators:', error)
        setLoading(false)
        return
      }

      setCreators(data)
      setLoading(false)
    }

    fetchCreators()
  }, [])

  if (loading) {
    return (
      <main className="page">
        <p className="status-message">Loading creators...</p>
      </main>
    )
  }

  return (
    <main className="page creators-page">
      <div className="creators-page-florals" aria-hidden="true">
        <div className="creators-floral-item" style={{ top: -10, left: -10 }}><PetalFlower size={56} color="#7c5cbf" opacity={0.22} /></div>
        <div className="creators-floral-item" style={{ top: 60, left: 90 }}><TinyPetal size={16} color="#e0479e" opacity={0.28} /></div>
        <div className="creators-floral-item" style={{ top: 10, right: 40 }}><DaisySmall size={40} color="#3db8b0" opacity={0.22} /></div>
        <div className="creators-floral-item" style={{ top: 90, right: -6 }}><Swirl size={30} color="#7c5cbf" opacity={0.28} /></div>
      </div>

      <section className="hero">
        <div>
          <p className="eyebrow">MY CREATORVERSE</p>

          <h1>Creators worth following.</h1>

          <p className="hero-text">
            A collection of people who inspire, entertain, teach,
            and make the internet a little more interesting.
          </p>
        </div>

        <Link to="/add" className="button primary-button add-button">
          + Add Creator
        </Link>
      </section>

      {creators.length === 0 ? (
        <p className="status-message">No creators found.</p>
      ) : (
        <section className="creator-grid">
          {creators.map((creator) => (
            <CreatorCard
              key={creator.id}
              creator={creator}
            />
          ))}
        </section>
      )}
    </main>
  )
}

export default ShowCreators