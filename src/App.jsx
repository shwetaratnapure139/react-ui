import React, { useState } from 'react'
import Login from './components/Login'
import Signup from './components/Signup'


const App = () => {
const [isLogin, setIsLogin] = useState(true)


return (
<div className="container-fluid min-vh-100 d-flex justify-content-center align-items-center bg-light">
<div className="col-11 col-sm-8 col-md-5 col-lg-4">
{isLogin ? (
<Login switchToSignup={() => setIsLogin(false)} />
) : (
<Signup switchToLogin={() => setIsLogin(true)} />
)}
</div>
</div>
)
}


export default App