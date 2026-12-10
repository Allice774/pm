
import { useState } from 'react'
import { supabase } from '../lib/supabase'

type AuthProps = {
  onLogin: () => void
}

function Auth({ onLogin }: AuthProps) {
  const [isSignUp, setIsSignUp] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const handleAuth = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    setError('')
    setSuccess('')
    setLoading(true)

    try {
      if (isSignUp) {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: {
              full_name: name
            }
          }
        })

        if (error) throw error

        if (data.session) {
          onLogin()
        } else {
          setSuccess(
            'Account created! Please check your email to verify your account before logging in.'
          )
        }
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password
        })

        if (error) throw error

        onLogin()
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Something went wrong.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-card">

        <div className="auth-brand">
          <div className="auth-logo">💊</div>
          <h1>MediCare</h1>
          <p>Pharmacy Management System</p>
        </div>

        <div className="auth-heading">
          <h2>{isSignUp ? 'Create an Account' : 'Welcome Back!'}</h2>
          <p>
            {isSignUp
              ? 'Create your account to manage your pharmacy.'
              : 'Sign in to continue to your pharmacy dashboard.'}
          </p>
        </div>

        <form className="auth-form" onSubmit={handleAuth}>

          {isSignUp && (
            <>
              <label htmlFor="auth-name">Full Name</label>
              <input
                id="auth-name"
                type="text"
                placeholder="Enter your full name"
                value={name}
                onChange={e => setName(e.target.value)}
                required
              />
            </>
          )}

          <label htmlFor="auth-email">Email Address</label>
          <input
            id="auth-email"
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
          />

          <label htmlFor="auth-password">Password</label>
          <input
            id="auth-password"
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            minLength={6}
            required
          />

          {error && (
            <p className="auth-error">{error}</p>
          )}

          {success && (
            <p className="auth-success">{success}</p>
          )}

          <button
            type="submit"
            className="auth-submit"
            disabled={loading}
          >
            {loading
              ? 'Please wait...'
              : isSignUp
              ? 'Create Account'
              : 'Login'}
          </button>

        </form>

        <div className="auth-switch">
          {isSignUp
            ? 'Already have an account? '
            : "Don't have an account? "}

          <button
            type="button"
            onClick={() => {
              setIsSignUp(!isSignUp)
              setError('')
              setSuccess('')
            }}
          >
            {isSignUp ? 'Login' : 'Sign Up'}
          </button>
        </div>

        <p className="auth-footer">
          🌿 Your pharmacy, organized.
        </p>

      </div>
    </div>
  )
}

export default Auth
