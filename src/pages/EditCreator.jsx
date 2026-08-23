import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { supabase } from '../client'

function EditCreator() {
  const { id } = useParams()
  const navigate = useNavigate()

  const [name, setName] = useState('')
  const [url, setUrl] = useState('')
  const [description, setDescription] = useState('')
  const [imageURL, setImageURL] = useState('')

  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')

  useEffect(() => {
    const fetchCreator = async () => {
      const { data, error } = await supabase
        .from('creators')
        .select('*')
        .eq('id', id)
        .single()

      if (error) {
        console.error('Error fetching creator:', error)
        setErrorMessage('Could not load this creator.')
        setLoading(false)
        return
      }

      setName(data.name || '')
      setUrl(data.url || '')
      setDescription(data.description || '')
      setImageURL(data.imageURL || '')

      setLoading(false)
    }

    fetchCreator()
  }, [id])

  const handleSubmit = async (event) => {
    event.preventDefault()

    setSaving(true)
    setErrorMessage('')

    const { error } = await supabase
      .from('creators')
      .update({
        name: name.trim(),
        url: url.trim(),
        description: description.trim(),
        imageURL: imageURL.trim()
      })
      .eq('id', id)

    if (error) {
      console.error('Error updating creator:', error)
      setErrorMessage(error.message)
      setSaving(false)
      return
    }

    navigate(`/creator/${id}`)
  }

  const handleDelete = async () => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this creator?'
    )

    if (!confirmed) {
      return
    }

    const { error } = await supabase
      .from('creators')
      .delete()
      .eq('id', id)

    if (error) {
      console.error('Error deleting creator:', error)
      setErrorMessage(error.message)
      return
    }

    navigate('/')
  }

  if (loading) {
    return (
      <main className="page">
        <p className="status-message">
          Loading creator...
        </p>
      </main>
    )
  }

  return (
    <main className="page">
      <div className="form-header">
        <Link
          to={`/creator/${id}`}
          className="back-link"
        >
          ← Back to Creator
        </Link>

        <p className="eyebrow">EDIT CREATOR</p>

        <h1>Update Creator</h1>

        <p className="form-description">
          Update this creator's information or remove them
          from your Creatorverse.
        </p>
      </div>

      <section className="form-card">
        {errorMessage && (
          <p className="error-message">
            {errorMessage}
          </p>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="edit-name">Name</label>

            <input
              id="edit-name"
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="edit-url">
              Creator URL
            </label>

            <input
              id="edit-url"
              type="url"
              value={url}
              onChange={(event) => setUrl(event.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="edit-description">
              Description
            </label>

            <textarea
              id="edit-description"
              value={description}
              onChange={(event) =>
                setDescription(event.target.value)
              }
              rows="5"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="edit-imageURL">
              Image URL <span>(optional)</span>
            </label>

            <input
              id="edit-imageURL"
              type="text"
              value={imageURL}
              onChange={(event) =>
                setImageURL(event.target.value)
              }
              placeholder="https://... (optional)"
            />
          </div>

          <div className="form-actions">
            <button
              type="submit"
              className="button primary-button"
              disabled={saving}
            >
              {saving ? 'Saving...' : 'Save Changes'}
            </button>

            <Link
              to={`/creator/${id}`}
              className="button secondary-button"
            >
              Cancel
            </Link>
          </div>
        </form>

        <div className="danger-zone">
          <h2>Danger Zone</h2>

          <p>
            Deleting this creator cannot be undone.
          </p>

          <button
            type="button"
            className="button delete-button"
            onClick={handleDelete}
          >
            Delete Creator
          </button>
        </div>
      </section>
    </main>
  )
}

export default EditCreator