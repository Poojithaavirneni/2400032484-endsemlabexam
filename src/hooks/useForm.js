import { useState } from 'react'

/**
 * useForm - a small reusable form hook
 * @param {Object} initialValues - initial form field values
 * @param {Function} onSubmit - callback invoked with current values on submit
 */
export default function useForm(initialValues = {}, onSubmit) {
  const [values, setValues] = useState(initialValues)

  function handleChange(e) {
    const { name, value, type, checked } = e.target
    const newValue = type === 'checkbox' ? checked : value

    setValues(prev => {
      const updated = { ...prev, [name]: newValue }
      console.log('[useForm] change:', name, '=', newValue)
      return updated
    })
  }

  function handleSubmit(e) {
    if (e && e.preventDefault) e.preventDefault()
    console.log('[useForm] submit values =', values)
    if (typeof onSubmit === 'function') {
      onSubmit(values)
    }
  }

  function reset() {
    setValues(initialValues)
    console.log('[useForm] reset to', initialValues)
  }

  return { values, handleChange, handleSubmit, reset, setValues }
}
