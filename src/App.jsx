import React from 'react'
import LoginForm from './components/LoginForm'
import RegisterForm from './components/RegisterForm'

export default function App() {
  return (
    <div className="container">
      <h1>Student Forms Demo</h1>
      <div className="forms">
        <div className="card">
          <LoginForm />
        </div>
        <div className="card">
          <RegisterForm />
        </div>
      </div>
    </div>
  )
}
