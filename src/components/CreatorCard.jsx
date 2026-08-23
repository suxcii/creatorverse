import { Link } from 'react-router-dom'

function CreatorCard({ creator }) {
  return (
    <article className="creator-card">
      {creator.imageURL ? (
        <img
          className="creator-image"
          src={creator.imageURL}
          alt={creator.name}
        />
      ) : (
        <div className="creator-image placeholder-image">
          <span>{creator.name.charAt(0).toUpperCase()}</span>
        </div>
      )}

      <div className="creator-content">
        <h2>{creator.name}</h2>

        <p>{creator.description}</p>

        <div className="creator-actions">
          <a
            href={creator.url}
            target="_blank"
            rel="noreferrer"
            className="button secondary-button"
          >
            Visit Creator
          </a>

          <Link
            to={`/creator/${creator.id}`}
            className="button primary-button"
          >
            View Details
          </Link>
        </div>
      </div>
    </article>
  )
}

export default CreatorCard