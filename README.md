# Student Forms Demo

This small demo shows a reusable `useForm` React hook used in two different forms: a login form and a registration form. Both log input changes and submissions to the console.

Setup (PowerShell on Windows):

```powershell
# from the project root
npm install
npm run dev

# open http://localhost:5173 in your browser
```

Files of interest:

- `src/hooks/useForm.js` - reusable hook (logs changes and submissions)
- `src/components/LoginForm.jsx` - uses the hook for login
- `src/components/RegisterForm.jsx` - uses the hook for registration
- `src/App.jsx` - mounts both forms

Behavior:
- Typing in any input will log a message from `useForm` showing the changed field and value.
- Submitting a form will log the current values from `useForm` and from the form's `onSubmit` handler.
