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
        {!authenticated ? (
          <div className="login-card">
            <h1>Ingreso de acceso</h1>
            <form onSubmit={handleLogin} className="login-form">
              <div className="input-group">
                <label htmlFor="username">Usuario</label>
                <input
                  id="username"
                  type="text"
                  value={username}
                  onChange={(e) => {
                    setUsername(e.target.value);
                    setError('');
                  }}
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
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setError('');
                  }}
                  placeholder="Contraseña"
                  autoComplete="current-password"
                />
              </div>
              {error && <p className="error-message">{error}</p>}
              <button type="submit" className="primary-button">
                Entrar
              </button>
              <p className="hint">
                Usa <strong>admin</strong> / <strong>admin123</strong> para ingresar.
              </p>
            </form>
          </div>
        ) : (
          <div className="contacts-screen">
            <h2>Panel de Contactos</h2>
            <div className="crud-buttons">
              <button className="primary-button info-button" onClick={() => {}}>Crear Contacto</button>
              <button className="primary-button info-button" onClick={() => {}}>Ver Contactos</button>
              <button className="secondary-button" onClick={() => {}}>Editar Contacto</button>
              <button className="secondary-button" onClick={() => {}}>Borrar Contacto</button>
            </div>
            <div style={{ marginTop: 12 }}>
              <button className="secondary-button" onClick={handleLogout}>Cerrar sesión</button>
            </div>
          </div>
        )}
      </header>
    </div>
  );
}

export default App;
