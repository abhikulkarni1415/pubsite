import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import toast from 'react-hot-toast'

const Login = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    if (isSubmitting) return
    setIsSubmitting(true)
    const result = await login({ email, password })
    if (result?.success) {
      toast.success('Login successful!')
      navigate('/add-blog')
    } else {
      setError(result?.error || 'Invalid credentials')
    }
    setIsSubmitting(false)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-accent dark:bg-[#2B2340]">
      <form
        onSubmit={handleSubmit}
        className="bg-white dark:bg-[#2B2340] p-8 rounded-xl shadow-lg w-full max-w-md"
      >
        <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">
          Login
        </h2>
        {error && <p className="text-red-500 mb-4">{error}</p>}
        <div className="mb-4">
          <label className="block text-gray-700 dark:text-gray-300 mb-2">
            Email
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-3 py-2 border border-[#E8D5F2] dark:border-[#5A4A75] rounded placeholder-gray-400"
            placeholder="Enter your email"
            required
          />
        </div>
        <div className="mb-6">
          <label className="block text-gray-700 dark:text-gray-300 mb-2">
            Password
          </label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-3 py-2 border border-[#E8D5F2] dark:border-[#5A4A75] rounded placeholder-gray-400"
            placeholder="Enter Password"
            required
          />
        </div>
        <button
          type="submit"
          disabled={isSubmitting}
          className={`w-full bg-primary text-white py-2 rounded hover:bg-primary-hover transition flex items-center justify-center gap-2 ${isSubmitting ? 'opacity-80 cursor-not-allowed' : ''}`}
        >
          {isSubmitting ? (
            <>
              <span className="inline-flex h-4 w-4 rounded-full border-2 border-white/60 border-t-white animate-spin" />
              <span>Logging in...</span>
            </>
          ) : (
            'Log In'
          )}
        </button>
      </form>
    </div>
  )
}

export default Login