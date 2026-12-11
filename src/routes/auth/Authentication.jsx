import './auth.css'
import { useState } from 'react'
import axios from 'axios'
import Register from './Register'
import Login from './Login'

export default function Authentication({ setIsLoggedIn, setUserUsername }) {
    const [_switch, setSwitch] = useState(true)
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')

    const handleSubmit = async (event) => {
        event.preventDefault()

        try {
            const route = _switch ? '/api/auth/login' : '/api/auth/register'
            const { data } = await axios.post(route, { username, password })

            if (typeof data.accessToken !== 'string' || !data.accessToken) {
                throw new Error('Authentication response did not include an access token')
            }

            localStorage.setItem('accessToken', data.accessToken)
            setUserUsername(username)
            setIsLoggedIn(true)
        } catch (error) {
            console.error('Authentication failed:', error)
        }
    }

    return (
        <section className="auth-card">
            <div className="auth-tabs">
                <button
                    className={`auth-tab${_switch ? ' active' : ''}`}
                    type="button"
                    onClick={() => setSwitch(true)}
                >
                    Sign In
                </button>
                <button
                    className={`auth-tab${!_switch ? ' active' : ''}`}
                    type="button"
                    onClick={() => setSwitch(false)}
                >
                    Sign Up
                </button>
            </div>
            <div className="auth-content">
                <h2>{_switch ? 'Sign in with your account' : 'Create a new account'}</h2>
                <form onSubmit={handleSubmit}>
                    {_switch ? (
                        <Login
                            username={username}
                            setUsername={setUsername}
                            password={password}
                            setPassword={setPassword}
                        />
                    ) : (
                        <Register
                            username={username}
                            setUsername={setUsername}
                            password={password}
                            setPassword={setPassword}
                        />
                    )}
                </form>
            </div>
        </section>
    )
}