import './auth.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faKey, faUser } from '@fortawesome/free-solid-svg-icons'

export default function Register({ username, password, setUsername, setPassword }) {
    return (
        <div className="auth-panel">
            <div className="auth-field">
                <label htmlFor="register-username">
                    <FontAwesomeIcon icon={faUser} className="auth-icon" />
                    Username:
                </label>
                <input
                    type="text"
                    id="register-username"
                    autoComplete="username"
                    value={username}
                    onChange={(event) => setUsername(event.target.value)}
                />
            </div>
            <div className="auth-field">
                <label htmlFor="register-password">
                    <FontAwesomeIcon icon={faKey} className="auth-icon" />
                    Password:
                </label>
                <input
                    type="password"
                    id="register-password"
                    autoComplete="new-password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                />
            </div>
            <div className="auth-submit-row">
                <button className="auth-submit" type="submit">
                    <FontAwesomeIcon icon={faKey} />
                    Sign Up
                </button>
            </div>
        </div>
    )
}