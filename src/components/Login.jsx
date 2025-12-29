import React, { useState } from 'react'


const Login = ({ switchToSignup }) => {
const [email, setEmail] = useState('')
const [password, setPassword] = useState('')
const [errors, setErrors] = useState({})


// Validate login form
const validate = () => {
const newErrors = {}
if (!email.includes('@')) newErrors.email = 'Enter a valid email'
if (password.length < 6) newErrors.password = 'Minimum 6 characters required'
setErrors(newErrors)
return Object.keys(newErrors).length === 0
}


const handleSubmit = (e) => {
e.preventDefault()
if (validate()) {
alert('Login successful')
}
}


return (
<div className="card shadow p-4">
<h3 className="text-center mb-3">Login</h3>
<form onSubmit={handleSubmit} noValidate>
<div className="mb-3">
<input
type="email"
className="form-control"
placeholder="Email"
value={email}
onChange={(e) => setEmail(e.target.value)}
/>
{errors.email && <small className="text-danger">{errors.email}</small>}
</div>


<div className="mb-3">
<input
type="password"
className="form-control"
placeholder="Password"
value={password}
onChange={(e) => setPassword(e.target.value)}
/>
{errors.password && <small className="text-danger">{errors.password}</small>}
</div>


<button className="btn btn-primary w-100">Login</button>
</form>


<p className="text-center mt-3">
New user?{' '}
<button className="btn btn-link p-0" onClick={switchToSignup}>
Signup
</button>
</p>
</div>
)
}


export default Login