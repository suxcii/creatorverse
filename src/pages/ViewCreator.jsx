import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { supabase } from '../client'

function ViewCreator() {
  const { id } = useParams()

  const [creator, setCreator] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchCreator = async () => {
      const { data, error } = await supabase
        .from('creators')
        .select('*')
        .eq('id', id)
        .single()

      if (error) {
        console.error('Error fetching creator:', error)
      } else {
        setCreator(data)
      }

      setLoading(false)
    }

    fetchCreator()
  }, [id])

  if (loading) {
    return (
      <main className="page">
        <p className="status-message">Loading creator...</p>
      </main>
    )
  }

  if (!creator) {
    return (
      <main className="page">
        <div className="detail-card">
          <h1>Creator not found</h1>

          <Link to="/creators" className="button primary-button">
            Back to Creators
          </Link>
        </div>
      </main>
    )
  }

  return (
    <main className="page">
      <div className="detail-header">
        <Link to="/creators" className="back-link">
          ← Back to Creators
        </Link>
      </div>

      <section className="detail-card">
        {creator.imageURL ? (
          <img
            className="detail-image"
            src={creator.imageURL}
            alt={creator.name}
          />
        ) : (
          <div className="detail-placeholder">
            <span>
              {creator.name.charAt(0).toUpperCase()}
            </span>
          </div>
        )}

        <div className="detail-content">
          <p className="eyebrow">CREATOR</p>

          <h1>{creator.name}</h1>

          <p className="detail-description">
            {creator.description}
          </p>

          <div className="detail-actions">
            <a
              href={creator.url}
              target="_blank"
              rel="noreferrer"
              className="button primary-button"
            >
              Visit Creator
            </a>

            <Link
              to={`/edit/${creator.id}`}
              className="button secondary-button"
            >
              Edit Creator
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}

export default ViewCreator