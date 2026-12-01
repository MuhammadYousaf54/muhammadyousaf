import { useState } from 'react'
import { useNavigate } from '@router'
import { Mail, Lock, User, Building2, Briefcase, Apple, Github } from 'lucide-react'
import GlassCard from "../ui/GlassCard";

async function readApiResult(response) {
  let data = null
  try {
    data = await response.json()
  } catch {
    data = null
  }
  if (!response.ok) {
    const apiMessage = data?.error || data?.message
    throw new Error(apiMessage || `Request failed with status ${response.status}`)
  }
  return data
}

export default function Login() {
  const navigate = useNavigate()
  const [isLogin, setIsLogin] = useState(true)
  const [isPartner, setIsPartner] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errorMessage, setErrorMessage] = useState("")
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: '',
    company: '',
    projectName: '',
    projectDescription: '',
    role: 'Client'
  })

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleRoleChange = (role) => {
    setIsPartner(role === 'Partner')
    setFormData(prev => ({
      ...prev,
      role: role
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setErrorMessage("")
    setIsSubmitting(true)
    try {
      let user
      if (isLogin) {
        const response = await fetch('/api/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            email: formData.email,
            password: formData.password,
          }),
        })
        const data = await readApiResult(response)
        user = data.user
      } else {
        if (formData.password !== formData.confirmPassword) {
          throw new Error('Password and confirm password do not match.')
        }
        const response = await fetch('/api/auth/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            fullName: formData.fullName,
            email: formData.email,
            password: formData.password,
            phone: formData.phone,
            company: formData.company,
            projectName: formData.projectName,
            projectDescription: formData.projectDescription,
            role: formData.role,
          }),
        })
        const data = await readApiResult(response)
        user = data.user
      }

      // Store login info in localStorage for client UX state
      localStorage.setItem('isLoggedIn', 'true')
      localStorage.setItem('userRole', user.role)
      localStorage.setItem('userEmail', user.email)
      localStorage.setItem('userName', user.fullName)
      localStorage.setItem('isOwnerAdmin', user.isOwnerAdmin ? 'true' : 'false')

      alert(`Welcome ${user.fullName}! You have been ${isLogin ? 'logged in' : 'registered'} successfully as ${user.isOwnerAdmin ? 'Owner Admin' : user.role}.`)
      navigate('/')
      window.location.reload()
    } catch (error) {
      setErrorMessage(error.message || 'Something went wrong.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleSocialLogin = (provider) => {
    // Simulate social login
    localStorage.setItem('isLoggedIn', 'true')
    localStorage.setItem('userRole', 'Client')
    localStorage.setItem('userEmail', `user@${provider.toLowerCase()}.com`)
    localStorage.setItem('userName', `${provider} User`)
    localStorage.setItem('isOwnerAdmin', 'false')
    
    alert(`${provider} login successful!`)
    navigate('/')
    window.location.reload()
  }

  return (
    <main className="relative z-10 min-h-screen bg-transparent px-4 py-12 text-text sm:px-6 lg:px-8">
      <GlassCard className="mx-auto max-w-md overflow-hidden rounded-2xl border-white/10 bg-surface/85 shadow-2xl">
        {/* Header */}
        <div className="bg-gradient-to-r from-brand to-mint px-6 py-8 text-center">
          <h1 className="mb-2 text-3xl font-bold text-bg">
            {isLogin ? 'Welcome Back' : 'Join Us'}
          </h1>
          <p className="text-bg/80">
            {isLogin ? 'Sign in to your account' : 'Create a new account'}
          </p>
        </div>

        {/* Content */}
        <div className="p-8">
          {/* Toggle Buttons */}
          <div className="flex gap-2 mb-8">
            <button
              onClick={() => setIsLogin(true)}
              className={`flex-1 py-2 px-4 rounded-lg font-semibold transition-all ${
                isLogin
                  ? 'bg-brand text-bg shadow-lg'
                  : 'bg-surface-2 bg-surface text-text text-muted hover:bg-surface-2'
              }`}
            >
              Login
            </button>
            <button
              onClick={() => setIsLogin(false)}
              className={`flex-1 py-2 px-4 rounded-lg font-semibold transition-all ${
                !isLogin
                  ? 'bg-brand text-bg shadow-lg'
                  : 'bg-surface-2 bg-surface text-text text-muted hover:bg-surface-2'
              }`}
            >
              Register
            </button>
          </div>

          {/* Login Form */}
          {isLogin ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-text mb-2">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 text-muted" size={20} />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="you@example.com"
                    required
                    className="w-full pl-10 pr-4 py-3 rounded-lg border border-white/10 bg-surface text-text focus:border-brand/20 focus:ring-2 focus:ring-brand/20 outline-none transition"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-text mb-2">
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 text-muted" size={20} />
                  <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleInputChange}
                    placeholder="â€¢â€¢â€¢â€¢â€¢â€¢â€¢â€¢"
                    required
                    className="w-full pl-10 pr-4 py-3 rounded-lg border border-white/10 bg-surface text-text focus:border-brand/20 focus:ring-2 focus:ring-brand/20 outline-none transition"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center gap-2 text-muted cursor-pointer">
                  <input type="checkbox" className="rounded" />
                  Remember me
                </label>
                <button type="button" className="text-brand hover:underline font-semibold">
                  Forgot password?
                </button>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full rounded-xl bg-gradient-to-r from-brand to-mint py-3 font-bold text-bg transition-all hover:shadow-lg hover:shadow-brand/10 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSubmitting ? 'Please wait...' : 'Sign In'}
              </button>
            </form>
          ) : (
            /* Registration Form */
            <form onSubmit={handleSubmit} className="space-y-4 max-h-[600px] overflow-y-auto pr-2">
              {/* Role Selection */}
              <div>
                <label className="block text-sm font-semibold text-text mb-3">
                  Register As
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => handleRoleChange('Client')}
                    className={`p-4 rounded-lg border-2 transition-all ${
                      !isPartner
                        ? 'border-brand/20 bg-surface-2 bg-brand'
                        : 'border-white/10 border-white/10 hover:border-brand/20'
                    }`}
                  >
                    <Briefcase className={`mx-auto mb-2 ${!isPartner ? 'text-brand' : 'text-muted'}`} size={24} />
                    <p className={`font-semibold text-sm ${!isPartner ? 'text-brand text-brand' : 'text-muted text-muted'}`}>
                      Client
                    </p>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleRoleChange('Partner')}
                    className={`p-4 rounded-lg border-2 transition-all ${
                      isPartner
                        ? 'border-brand/20 bg-surface-2 bg-brand'
                        : 'border-white/10 border-white/10 hover:border-brand/20'
                    }`}
                  >
                    <Building2 className={`mx-auto mb-2 ${isPartner ? 'text-brand' : 'text-muted'}`} size={24} />
                    <p className={`font-semibold text-sm ${isPartner ? 'text-brand text-brand' : 'text-muted text-muted'}`}>
                      Partner
                    </p>
                  </button>
                </div>
              </div>

              {/* Full Name */}
              <div>
                <label className="block text-sm font-semibold text-text mb-2">
                  Full Name
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-3 text-muted" size={20} />
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    placeholder="Muhammad Yousaf"
                    required
                    className="w-full pl-10 pr-4 py-3 rounded-lg border border-white/10 bg-surface text-text focus:border-brand/20 focus:ring-2 focus:ring-brand/20 outline-none transition"
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-semibold text-text mb-2">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 text-muted" size={20} />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="you@example.com"
                    required
                    className="w-full pl-10 pr-4 py-3 rounded-lg border border-white/10 bg-surface text-text focus:border-brand/20 focus:ring-2 focus:ring-brand/20 outline-none transition"
                  />
                </div>
              </div>

              {/* Phone */}
              <div>
                <label className="block text-sm font-semibold text-text mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="+92 3336005482"
                  required
                  className="w-full px-4 py-3 rounded-lg border border-white/10 bg-surface text-text focus:border-brand/20 focus:ring-2 focus:ring-brand/20 outline-none transition"
                />
              </div>

              {/* Company (Partners) */}
              {isPartner && (
                <div>
                  <label className="block text-sm font-semibold text-text mb-2">
                    Company/Organization
                  </label>
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleInputChange}
                    placeholder="Your Company Name"
                    required
                    className="w-full px-4 py-3 rounded-lg border border-white/10 bg-surface text-text focus:border-brand/20 focus:ring-2 focus:ring-brand/20 outline-none transition"
                  />
                </div>
              )}

              {/* Project Name (Clients) */}
              {!isPartner && (
                <>
                  <div>
                    <label className="block text-sm font-semibold text-text mb-2">
                      Project Name
                    </label>
                    <input
                      type="text"
                      name="projectName"
                      value={formData.projectName}
                      onChange={handleInputChange}
                      placeholder="My Awesome Project"
                      className="w-full px-4 py-3 rounded-lg border border-white/10 bg-surface text-text focus:border-brand/20 focus:ring-2 focus:ring-brand/20 outline-none transition"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-text mb-2">
                      Project Description
                    </label>
                    <textarea
                      name="projectDescription"
                      value={formData.projectDescription}
                      onChange={handleInputChange}
                      placeholder="Describe your project briefly..."
                      rows="2"
                      className="w-full px-4 py-3 rounded-lg border border-white/10 bg-surface text-text focus:border-brand/20 focus:ring-2 focus:ring-brand/20 outline-none transition resize-none"
                    />
                  </div>
                </>
              )}

              {/* Password */}
              <div>
                <label className="block text-sm font-semibold text-text mb-2">
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 text-muted" size={20} />
                  <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleInputChange}
                    placeholder="â€¢â€¢â€¢â€¢â€¢â€¢â€¢â€¢"
                    required
                    className="w-full pl-10 pr-4 py-3 rounded-lg border border-white/10 bg-surface text-text focus:border-brand/20 focus:ring-2 focus:ring-brand/20 outline-none transition"
                  />
                </div>
              </div>

              {/* Confirm Password */}
              <div>
                <label className="block text-sm font-semibold text-text mb-2">
                  Confirm Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 text-muted" size={20} />
                  <input
                    type="password"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleInputChange}
                    placeholder="â€¢â€¢â€¢â€¢â€¢â€¢â€¢â€¢"
                    required
                    className="w-full pl-10 pr-4 py-3 rounded-lg border border-white/10 bg-surface text-text focus:border-brand/20 focus:ring-2 focus:ring-brand/20 outline-none transition"
                  />
                </div>
              </div>

              {/* Terms */}
              <label className="flex items-center gap-2 text-sm text-muted cursor-pointer">
                <input type="checkbox" required className="rounded" />
                <span>I agree to the Terms & Conditions</span>
              </label>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full rounded-xl bg-gradient-to-r from-brand to-mint py-3 font-bold text-bg transition-all hover:shadow-lg hover:shadow-brand/10 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSubmitting ? 'Please wait...' : 'Create Account'}
              </button>
            </form>
          )}

          {errorMessage && (
            <p className="text-center text-sm text-red-600 text-red-400 mt-4">{errorMessage}</p>
          )}

          {/* Divider */}
          <div className="my-6 flex items-center gap-4">
            <div className="flex-1 border-t border-white/10"></div>
            <span className="text-muted text-muted text-sm font-semibold">OR</span>
            <div className="flex-1 border-t border-white/10"></div>
          </div>

          {/* Social Login */}
          <div className="space-y-3">
            <button
              type="button"
              onClick={() => handleSocialLogin('Google')}
              className="w-full flex items-center justify-center gap-3 bg-surface border border-white/10 text-text font-semibold py-3 rounded-lg hover:bg-surface-2 hover:bg-surface transition"
            >
              <svg className="w-5 h-5" viewBox="0 0 24">
                <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              Sign with Google
            </button>

            <button
              type="button"
              onClick={() => handleSocialLogin('Apple')}
              className="w-full flex items-center justify-center gap-3 bg-black bg-surface text-text font-semibold py-3 rounded-lg hover:bg-surface hover:bg-black transition"
            >
              <Apple size={20} />
              Sign with Apple
            </button>

            <button
              type="button"
              onClick={() => handleSocialLogin('GitHub')}
              className="w-full flex items-center justify-center gap-3 bg-surface border border-white/10 text-text font-semibold py-3 rounded-lg hover:bg-surface-2 hover:bg-surface transition"
            >
              <Github size={20} />
              Sign with GitHub
            </button>
          </div>

          {/* Footer */}
          <p className="text-center text-xs text-muted mt-4">
            Owner Admin email: muhammadyousaf5482@gmail.com
          </p>
          <p className="text-center text-muted text-sm mt-6">
            {isLogin ? "Don't have an account? " : 'Already have an account? '}
            <button
              onClick={() => setIsLogin(!isLogin)}
              className="text-brand text-brand font-bold hover:underline"
            >
              {isLogin ? 'Register here' : 'Login here'}
            </button>
          </p>
        </div>
      </GlassCard>
    </main>
  )
}

