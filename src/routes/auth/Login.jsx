import './auth.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faKey, faUser } from '@fortawesome/free-solid-svg-icons'

export default function Login({ username, password, setUsername, setPassword }) {
    return (
        <div className="auth-panel">
            <div className="auth-field">
                <label htmlFor="login-username">
                    <FontAwesomeIcon icon={faUser} className="auth-icon" />
                    Username:
                </label>
                <input
                    type="text"
                    id="login-username"
                    autoComplete="username"
                    value={username}
                    onChange={(event) => setUsername(event.target.value)}
                />
            </div>
            <div className="auth-field">
                <label htmlFor="login-password">
                    <FontAwesomeIcon icon={faKey} className="auth-icon" />
                    Password:
                </label>
                <input
                    type="password"
                    id="login-password"
                    autoComplete="current-password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                />
            </div>
            <div className="auth-submit-row">
                <button className="auth-submit" type="submit">
                    <FontAwesomeIcon icon={faKey} />
                    Sign In
                </button>
            </div>
        </div>
    )
}