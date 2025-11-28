import React from 'react'
import useForm from '../hooks/useForm'

export default function LoginForm() {
  const onSubmit = (vals) => {
    console.log('[LoginForm] onSubmit received:', vals)
    // Simulate login action
    // For demo purposes we just log to console
  }

  const { values, handleChange, handleSubmit, reset } = useForm({ email: '', password: '' }, onSubmit)

  return (
    <form onSubmit={handleSubmit} className="form">
      <h2>Student Login</h2>

      <label>
        Email
        <input
          name="email"
          type="email"
          value={values.email}
          onChange={handleChange}
          required
        />
      </label>

      <label>
        Password
        <input
          name="password"
          type="password"
          value={values.password}
          onChange={handleChange}
          required
        />
      </label>

      <div className="actions">
        <button type="submit">Login</button>
        <button type="button" onClick={reset}>Reset</button>
      </div>
    </form>
  )
}
