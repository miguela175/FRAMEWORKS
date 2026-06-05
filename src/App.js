import { useMemo, useState } from 'react';
import './App.css';
import ContactCard from './components/ContactCard';
import ContactDetailsModal from './components/ContactDetailsModal';
import ContactForm from './components/ContactForm';

const VALID_CREDENTIALS = {
  username: 'admin',
  password: 'admin123',
};

const initialContacts = [
  {
    id: 1,
    firstName: 'María',
    lastName: 'Vega',
    phone: '+54 9 11 2345 6789',
    nicknames: ['Mari', 'Vega'],
    notes: 'Contacto de la agencia de marketing.',
    avatarColor: '#f97316',
  },
  {
    id: 2,
    firstName: 'Sofía',
    lastName: 'Quintero',
    phone: '+54 9 11 9876 5432',
    nicknames: ['Sofi'],
    notes: 'Referida por cliente VIP.',
    avatarColor: '#4338ca',
  },
  {
    id: 3,
    firstName: 'Lucas',
    lastName: 'Díaz',
    phone: '+54 9 11 4455 6677',
    nicknames: ['Luke'],
    notes: 'Sigue pendiente enviar propuesta.',
    avatarColor: '#16a34a',
  },
];

function App() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [authenticated, setAuthenticated] = useState(false);
  const [contacts, setContacts] = useState(initialContacts);
  const [selectedContactId, setSelectedContactId] = useState(null);
  const [selectedContact, setSelectedContact] = useState(null);
  const [viewMode, setViewMode] = useState('view');
  const [statusMessage, setStatusMessage] = useState('');
  const [detailsContact, setDetailsContact] = useState(null);

  const selected = useMemo(
    () => contacts.find((contact) => contact.id === selectedContactId) || null,
    [contacts, selectedContactId],
  );

  const contactList = useMemo(
    () => contacts.map((contact, index) => ({ ...contact, variant: ['compact', 'detailed', 'badge', 'panel'][index % 4] })),
    [contacts],
  );

  const clearStatus = () => setStatusMessage('');

  const handleLogin = (event) => {
    event.preventDefault();

    if (username === VALID_CREDENTIALS.username && password === VALID_CREDENTIALS.password) {
      setAuthenticated(true);
      setError('');
      setUsername('');
      setPassword('');
      setViewMode('view');
      setStatusMessage('Bienvenido. Usa los botones para administrar los contactos.');
      return;
    }

    setError('Credenciales incorrectas. Intenta nuevamente.');
  };

  const handleLogout = () => {
    setAuthenticated(false);
    setError('');
    setSelectedContactId(null);
    setViewMode('view');
    setStatusMessage('');
  };

  const handleCreateClick = () => {
    setViewMode('create');
    setStatusMessage('');
    setSelectedContactId(null);
  };

  const handleViewClick = () => {
    setViewMode('view');
    setStatusMessage('');
  };

  const handleEditClick = () => {
    if (!selected) {
      setStatusMessage('Selecciona un contacto de la lista para editarlo.');
      return;
    }
    setSelectedContact(selected);
    setViewMode('edit');
    setStatusMessage('');
  };

  const handleDeleteClick = () => {
    if (!selected) {
      setStatusMessage('Selecciona un contacto de la lista para eliminarlo.');
      return;
    }
    const confirmed = window.confirm(`¿Eliminar a ${selected.firstName} ${selected.lastName}?`);
    if (!confirmed) {
      return;
    }
    setContacts((current) => current.filter((contact) => contact.id !== selected.id));
    setSelectedContactId(null);
    setStatusMessage('Contacto eliminado correctamente.');
    setViewMode('view');
  };

  const handleFormSubmit = (contact) => {
    if (viewMode === 'edit' && contact.id) {
      setContacts((current) => current.map((item) => (item.id === contact.id ? contact : item)));
      setStatusMessage('Contacto actualizado correctamente.');
      setSelectedContactId(contact.id);
    } else {
      const nextContact = { ...contact, id: Date.now(), avatarColor: contact.avatarColor || '#2563eb' };
      setContacts((current) => [nextContact, ...current]);
      setSelectedContactId(nextContact.id);
      setStatusMessage('Contacto creado correctamente.');
    }
    setViewMode('view');
    setSelectedContact(null);
  };

  const handleSelect = (contactId) => {
    setSelectedContactId(contactId);
    setStatusMessage('');
  };

  const handleViewDetails = (contact) => {
    setDetailsContact(contact);
    setStatusMessage('');
  };

  const handleCloseDetails = () => {
    setDetailsContact(null);
  };

  const handleEditFromCard = (contact) => {
    setSelectedContactId(contact.id);
    setSelectedContact(contact);
    setViewMode('edit');
    setStatusMessage('');
  };

  const handleDeleteFromCard = (contact) => {
    const confirmed = window.confirm(`¿Eliminar a ${contact.firstName} ${contact.lastName}?`);
    if (!confirmed) {
      return;
    }
    setContacts((current) => current.filter((item) => item.id !== contact.id));
    if (selectedContactId === contact.id) {
      setSelectedContactId(null);
    }
    setStatusMessage('Contact deleted successfully.');
    setViewMode('view');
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
                  onChange={(event) => {
                    setUsername(event.target.value);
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
                  onChange={(event) => {
                    setPassword(event.target.value);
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
            <div className="contacts-header">
              <div>
                <h2>Panel de Contactos</h2>
                <p className="contacts-subtitle">
                  Administra contactos con creación, edición, eliminación y vista detallada.
                </p>
              </div>
              <div>
                <button className="secondary-button" onClick={handleLogout}>
                  Cerrar sesión
                </button>
              </div>
            </div>

            <div className="crud-buttons">
              <button className="primary-button info-button" onClick={handleCreateClick}>
                Crear Contacto
              </button>
              <button className="primary-button info-button" onClick={handleViewClick}>
                Ver Contactos
              </button>
              <button className="secondary-button" onClick={handleEditClick}>
                Editar Contacto
              </button>
              <button className="secondary-button" onClick={handleDeleteClick}>
                Borrar Contacto
              </button>
            </div>

            {statusMessage && <div className="status-banner">{statusMessage}</div>}

            <div className="contacts-layout">
              <section className="contacts-list-panel">
                <div className="list-panel-header">
                  <h3>Lista de contactos</h3>
                  <span>{contacts.length} contactos</span>
                </div>
                {contacts.length === 0 ? (
                  <div className="empty-state">
                    No hay contactos todavía. Usa el botón Crear Contacto para comenzar.
                  </div>
                ) : (
                  <div className="contacts-list">
                    {contactList.map((contact) => (
                      <ContactCard
                        key={contact.id}
                        contact={contact}
                        variant={contact.variant}
                        selected={selectedContactId === contact.id}
                        onSelect={handleSelect}
                        onView={handleViewDetails}
                        onEdit={handleEditFromCard}
                        onDelete={handleDeleteFromCard}
                      />
                    ))}
                  </div>
                )}
              </section>

              <section className="contacts-detail-panel">
                {viewMode === 'create' ? (
                  <ContactForm
                    mode="create"
                    onSubmit={handleFormSubmit}
                    onCancel={() => {
                      setViewMode('view');
                      setSelectedContact(null);
                      clearStatus();
                    }}
                  />
                ) : viewMode === 'edit' ? (
                  <ContactForm
                    mode="edit"
                    contact={selected || selectedContact}
                    onSubmit={handleFormSubmit}
                    onCancel={() => {
                      setViewMode('view');
                      setSelectedContact(null);
                      clearStatus();
                    }}
                  />
                ) : (
                  <div className="detail-placeholder">
                    <p>Selecciona un contacto para ver más opciones.</p>
                    <p className="detail-tip">
                      Puedes abrir un contacto con el botón "Ver" o seleccionar uno para editarlo.
                    </p>
                  </div>
                )}
              </section>
            </div>

            <ContactDetailsModal
              contact={detailsContact}
              onClose={handleCloseDetails}
              onEdit={handleEditFromCard}
              onDelete={handleDeleteFromCard}
            />
          </div>
        )}
      </header>
    </div>
  );
}

export default App;
