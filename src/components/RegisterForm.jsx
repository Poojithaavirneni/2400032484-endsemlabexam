import React from 'react'
import useForm from '../hooks/useForm'

export default function RegisterForm() {
  const onSubmit = (vals) => {
    console.log('[RegisterForm] onSubmit received:', vals)
    // Demo registration action
  }

  const { values, handleChange, handleSubmit, reset } = useForm(
    { name: '', email: '', password: '', confirm: '' },
    onSubmit
  )

  return (
    <form onSubmit={handleSubmit} className="form">
      <h2>Student Registration</h2>

      <label>
        Full name
        <input name="name" value={values.name} onChange={handleChange} required />
      </label>

      <label>
        Email
        <input name="email" type="email" value={values.email} onChange={handleChange} required />
      </label>

      <label>
        Password
        <input name="password" type="password" value={values.password} onChange={handleChange} required />
      </label>

      <label>
        Confirm Password
        <input name="confirm" type="password" value={values.confirm} onChange={handleChange} required />
      </label>

      <div className="actions">
        <button type="submit">Register</button>
        <button type="button" onClick={reset}>Reset</button>
      </div>
    </form>
  )
}
