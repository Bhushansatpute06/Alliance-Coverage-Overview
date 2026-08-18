import { useEffect, useState, useCallback } from 'react'
import { getProfile, updateProfile } from '../api/profileApi'
import Loader from '../components/Loader.jsx'
import ErrorState from '../components/ErrorState.jsx'

const emptyForm = {
  fullName: '',
  email: '',
  phone: '',
  addressLine: '',
  city: '',
  state: '',
  postalCode: ''
}

export default function Profile({ userId }) {
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const [editing, setEditing] = useState(false)
  const [form, setForm] = useState(emptyForm)
  const [saving, setSaving] = useState(false)
  const [saveError, setSaveError] = useState(null)
  const [saveSuccess, setSaveSuccess] = useState(false)

  const load = useCallback(() => {
    setLoading(true)
    setError(null)
    getProfile(userId)
      .then((data) => {
        setProfile(data)
        setForm({
          fullName: data.fullName || '',
          email: data.email || '',
          phone: data.phone || '',
          addressLine: data.addressLine || '',
          city: data.city || '',
          state: data.state || '',
          postalCode: data.postalCode || ''
        })
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [userId])

  useEffect(() => {
    load()
  }, [load])

  const handleChange = (field) => (e) =>
    setForm((prev) => ({ ...prev, [field]: e.target.value }))

  const handleSave = async (e) => {
    e.preventDefault()
    setSaving(true)
    setSaveError(null)
    setSaveSuccess(false)
    try {
      const updated = await updateProfile(userId, form)
      setProfile(updated)
      setEditing(false)
      setSaveSuccess(true)
      setTimeout(() => setSaveSuccess(false), 2500)
    } catch (err) {
      setSaveError(err.message)
    } finally {
      setSaving(false)
    }
  }

  if (loading) return <Loader label="Loading profile…" />
  if (error) return <ErrorState message={error} onRetry={load} />
  if (!profile) return null

  return (
    <div className="scroll-page">
      <div className="page-title">Profile</div>

      <div className="profile-head">
        <div className="avatar">{profile.avatarInitials}</div>
        <div className="profile-name">{profile.fullName}</div>
        <div className="profile-meta">
          Member since {formatDate(profile.memberSince)} · {profile.activePolicyCount} active
          policies
        </div>
      </div>

      {saveSuccess && <div className="toast-success">Profile updated ✓</div>}

      {!editing ? (
        <div className="info-list">
          <InfoRow label="Full name" value={profile.fullName} />
          <InfoRow label="Email" value={profile.email} />
          <InfoRow label="Phone" value={profile.phone || '—'} />
          <InfoRow
            label="Address"
            value={
              [profile.addressLine, profile.city, profile.state, profile.postalCode]
                .filter(Boolean)
                .join(', ') || '—'
            }
          />
          <button className="btn-primary" onClick={() => setEditing(true)}>
            Edit Profile
          </button>
        </div>
      ) : (
        <form className="edit-form" onSubmit={handleSave}>
          <Field label="Full name" value={form.fullName} onChange={handleChange('fullName')} required />
          <Field label="Email" type="email" value={form.email} onChange={handleChange('email')} required />
          <Field label="Phone" value={form.phone} onChange={handleChange('phone')} />
          <Field label="Address" value={form.addressLine} onChange={handleChange('addressLine')} />
          <div className="field-row">
            <Field label="City" value={form.city} onChange={handleChange('city')} />
            <Field label="State" value={form.state} onChange={handleChange('state')} />
          </div>
          <Field label="Postal code" value={form.postalCode} onChange={handleChange('postalCode')} />

          {saveError && <div className="form-error">{saveError}</div>}

          <div className="form-actions">
            <button
              type="button"
              className="btn-ghost"
              onClick={() => {
                setEditing(false)
                setSaveError(null)
              }}
              disabled={saving}
            >
              Cancel
            </button>
            <button type="submit" className="btn-primary" disabled={saving}>
              {saving ? 'Saving…' : 'Save changes'}
            </button>
          </div>
        </form>
      )}
    </div>
  )
}

function InfoRow({ label, value }) {
  return (
    <div className="info-row">
      <span className="info-label">{label}</span>
      <span className="info-value">{value}</span>
    </div>
  )
}

function Field({ label, value, onChange, type = 'text', required = false }) {
  return (
    <label className="field-input">
      <span className="lab">{label}</span>
      <input type={type} value={value} onChange={onChange} required={required} />
    </label>
  )
}

function formatDate(iso) {
  if (!iso) return '—'
  const d = new Date(iso)
  return d.toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
}
