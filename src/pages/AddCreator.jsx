import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { supabase } from '../client'

function AddCreator() {
  const navigate = useNavigate()

  const [name, setName] = useState('')
  const [url, setUrl] = useState('')
  const [description, setDescription] = useState('')
  const [imageURL, setImageURL] = useState('')
  const [saving, setSaving] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')

  const handleSubmit = async (event) => {
    event.preventDefault()

    setSaving(true)
    setErrorMessage('')

    const { error } = await supabase
      .from('creators')
      .insert([
        {
          name: name.trim(),
          url: url.trim(),
          description: description.trim(),
          imageURL: imageURL.trim()
        }
      ])

    if (error) {
      console.error('Error adding creator:', error)
      setErrorMessage(error.message)
      setSaving(false)
      return
    }

    navigate('/')
  }

  return (
    <main className="container">
      <nav>
        <ul>
          <li>
            <Link to="/creators">← Back to Creators</Link>
          </li>
        </ul>
      </nav>

      <article>
        <header>
          <p className="eyebrow">NEW CREATOR</p>
          <h1>Add a Creator</h1>

          <p>
            Add someone whose content you think is worth following.
          </p>
        </header>

        {errorMessage && (
          <p className="error-message">
            Error: {errorMessage}
          </p>
        )}

        <form onSubmit={handleSubmit}>
          <label htmlFor="name">
            Name

            <input
              id="name"
              name="name"
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Creator name"
              required
            />
          </label>

          <label htmlFor="url">
            Creator URL

            <input
              id="url"
              name="url"
              type="url"
              value={url}
              onChange={(event) => setUrl(event.target.value)}
              placeholder="https://..."
              required
            />
          </label>

          <label htmlFor="description">
            Description

            <textarea
              id="description"
              name="description"
              value={description}
              onChange={(event) =>
                setDescription(event.target.value)
              }
              placeholder="What makes this creator worth following?"
              rows="5"
              required
            />
          </label>

          <label htmlFor="imageURL">
            Image URL
            <small> Optional</small>

            <input
              id="imageURL"
              name="imageURL"
              type="text"
              value={imageURL}
              onChange={(event) =>
                setImageURL(event.target.value)
              }
              placeholder="https://..."
            />
          </label>

          <div className="grid">
            <button
              type="submit"
              disabled={saving}
              aria-busy={saving}
            >
              {saving ? 'Adding Creator...' : 'Add Creator'}
            </button>

            <Link
              to="/"
              role="button"
              className="secondary"
            >
              Cancel
            </Link>
          </div>
        </form>
      </article>
    </main>
  )
}

export default AddCreator