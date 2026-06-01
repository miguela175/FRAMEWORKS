import { useState } from 'react';
import './App.css';

const VALID_CREDENTIALS = {
  username: 'admin',
  password: 'admin123',
};

function App() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [authenticated, setAuthenticated] = useState(false);

  const handleLogin = (event) => {
    event.preventDefault();
    if (username === VALID_CREDENTIALS.username && password === VALID_CREDENTIALS.password) {
      setAuthenticated(true);
      setError('');
      setUsername('');
      setPassword('');
      return;
    }

    setError('Credenciales incorrectas. Intenta nuevamente.');
  };

  const handleLogout = () => {
    setAuthenticated(false);
    setError('');
  };

  return (
    <div className="App">
      <header className="App-header">
        <div className="login-card">
          <h1>Ingreso de acceso</h1>
          <form onSubmit={handleLogin} className="login-form">
            <div className="input-group">
              <label htmlFor="username">Usuario</label>
              <input
                id="username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Usuario"
                autoComplete="username"
              />
            </div>
            <div className="input-group">
              <label htmlFor="password">Contraseña</label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Contraseña"
                autoComplete="current-password"
              />
            </div>
            {error && <p className="error-message">{error}</p>}
            <button type="submit" className="primary-button">
              Entrar
            </button>
            {authenticated && (
              <button type="button" onClick={handleLogout} className="secondary-button">
                Cerrar sesión
              </button>
            )}
            <p className="hint">
              Usa <strong>admin</strong> / <strong>admin123</strong> para ingresar.
            </p>
          </form>
        </div>
      </header>
    </div>
  );
}

export default App;
