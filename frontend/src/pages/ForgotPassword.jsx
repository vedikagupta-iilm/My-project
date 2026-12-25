import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Bug, MailCheck, AlertCircle } from 'lucide-react'
import { api } from '../api.js'

export default function ForgotPassword() {
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const submit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      await api.forgotPassword(email)
      setSent(true)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-950 p-4">
      <div className="w-full max-w-md">
        <div className="flex items-center gap-2 justify-center mb-8">
          <Bug className="w-8 h-8 text-indigo-400" />
          <div className="text-white">
            <div className="font-bold text-lg leading-tight">QA Ticketing</div>
            <div className="text-xs text-slate-400">Bug &amp; Collaboration System</div>
          </div>
        </div>
        <div className="bg-white rounded-2xl shadow-2xl p-8">
          {sent ? (
            <div className="text-center">
              <MailCheck className="w-12 h-12 text-emerald-500 mx-auto mb-4" />
              <h2 className="text-xl font-semibold text-slate-900">Check your inbox</h2>
              <p className="text-sm text-slate-500 mt-2">
                If an account exists for <span className="font-medium text-slate-700">{email}</span>, a password reset link is on its way.
              </p>
              <Link to="/login" className="inline-block mt-6 text-sm text-indigo-600 hover:text-indigo-700 font-medium">Back to sign in</Link>
            </div>
          ) : (
            <>
              <h2 className="text-xl font-semibold text-slate-900">Reset your password</h2>
              <p className="text-sm text-slate-500 mt-1 mb-6">Enter your email and we'll send a reset link.</p>
              {error && (
                <div className="flex items-center gap-2 bg-red-50 border border-red-200 text-red-700 text-sm rounded-lg px-3 py-2.5 mb-4">
                  <AlertCircle className="w-4 h-4 shrink-0" /> {error}
                </div>
              )}
              <form onSubmit={submit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
                  <input type="email" required value={email} onChange={e => setEmail(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    placeholder="you@company.com" />
                </div>
                <button type="submit" disabled={loading}
                  className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white font-medium py-2.5 rounded-lg text-sm transition-colors">
                  {loading ? 'Sending…' : 'Send reset link'}
                </button>
              </form>
              <p className="text-center text-sm text-slate-500 mt-6">
                Remembered it?{' '}
                <Link to="/login" className="text-indigo-600 hover:text-indigo-700 font-medium">Back to sign in</Link>
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
