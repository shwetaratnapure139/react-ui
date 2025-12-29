import React, { useState } from 'react'


const Signup = ({ switchToLogin }) => {
const [form, setForm] = useState({ name: '', email: '', password: '' })
const [errors, setErrors] = useState({})


// Validate signup form
const validate = () => {
const newErrors = {}
if (form.name.length < 3) newErrors.name = 'Name must be at least 3 characters'
if (!form.email.includes('@')) newErrors.email = 'Enter a valid email'
if (form.password.length < 6) newErrors.password = 'Password must be 6+ characters'
setErrors(newErrors)
return Object.keys(newErrors).length === 0
}


const handleSubmit = (e) => {
e.preventDefault()
if (validate()) {
alert('Signup successful')
}
}


return (
<div className="card shadow p-4">
<h3 className="text-center mb-3">Signup</h3>
<form onSubmit={handleSubmit} noValidate>
<div className="mb-3">
<input
type="text"
className="form-control"
placeholder="Full Name"
value={form.name}
onChange={(e) => setForm({ ...form, name: e.target.value })}
/>
{errors.name && <small className="text-danger">{errors.name}</small>}
</div>


<div className="mb-3">
<input
type="email"
className="form-control"
placeholder="Email"
value={form.email}
onChange={(e) => setForm({ ...form, email: e.target.value })}
/>
{errors.email && <small className="text-danger">{errors.email}</small>}
</div>


<div className="mb-3">
<input
type="password"
className="form-control"
placeholder="Password"
value={form.password}
onChange={(e) => setForm({ ...form, password: e.target.value })}
/>
{errors.password && <small className="text-danger">{errors.password}</small>}
</div>


<button className="btn btn-success w-100">Signup</button>
</form>


<p className="text-center mt-3">
Already have an account?{' '}
<button className="btn btn-link p-0" onClick={switchToLogin}>
Login
</button>
</p>
</div>
)
}


export default Signup