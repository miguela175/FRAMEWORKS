// Importaciones y hooks de React
import { useMemo, useState } from 'react';
import './styles/App.css';
import ContactCard from './components/contacts/ContactCard';
import ContactDetailsModal from './components/contacts/ContactDetailsModal';
import ContactForm from './components/contacts/ContactForm';
import { cropText } from './utils';

// Credenciales de prueba utilizadas para autenticación
const VALID_CREDENTIALS = {
  username: 'miguel',
  password: 'miguel123',
};

// Lista inicial de contactos al iniciar la app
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
  // Estado de la app: login, contactos, selección y modo UI
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [authenticated, setAuthenticated] = useState(false);
  const [contacts, setContacts] = useState(initialContacts);
  const [selectedContactId, setSelectedContactId] = useState(null);
  const [selectedContact, setSelectedContact] = useState(null);
  const [viewMode, setViewMode] = useState('view');
  const [displayMode, setDisplayMode] = useState('default');
  const [statusMessage, setStatusMessage] = useState('');
  const [detailsContact, setDetailsContact] = useState(null);

  const displayModes = [
    { id: 'default', label: 'Estándar' },
    { id: 'blocks', label: 'Bloques' },
    { id: 'carousel', label: 'Carrusel' },
    { id: 'mosaic', label: 'Mosaico' },
  ];

  // Valores derivados según el contacto seleccionado
  const selected = useMemo(
    () => contacts.find((contact) => contact.id === selectedContactId) || null,
    [contacts, selectedContactId],
  );

  const contactList = useMemo(() => contacts, [contacts]);

  // Renderiza botones para cambiar el modo de visualización
  const renderDisplayButtons = () => (
    <div className="display-mode-buttons" aria-label="Seleccionar vista de contactos">
      {displayModes.map(({ id, label }) => (
        <button
          key={id}
          type="button"
          className={`display-button ${displayMode === id ? 'active' : ''}`}
          onClick={() => setDisplayMode(id)}
        >
          {label}
        </button>
      ))}
    </div>
  );

  // Renderiza los contactos según el modo de visualización seleccionado
  const renderContactItems = () => {
    if (contacts.length === 0) {
      return (
        <div className="empty-state">
          No hay contactos todavía. Usa el botón Crear Contacto para comenzar.
        </div>
      );
    }

    if (displayMode === 'blocks') {
      return (
        <div className="blocks-grid">
          {contactList.map((contact) => (
            <ContactCard
              key={contact.id}
              contact={contact}
              variant="block"
              selected={selectedContactId === contact.id}
              onSelect={handleSelect}
              onView={handleViewDetails}
              onEdit={handleEditFromCard}
              onDelete={handleDeleteFromCard}
            />
          ))}
        </div>
      );
    }

    if (displayMode === 'carousel') {
      return (
        <div className="carousel-panel">
          <div className="carousel-track">
            {contactList.map((contact) => (
              <ContactCard
                key={contact.id}
                contact={contact}
                variant="compact"
                selected={selectedContactId === contact.id}
                onSelect={handleSelect}
                onView={handleViewDetails}
                onEdit={handleEditFromCard}
                onDelete={handleDeleteFromCard}
              />
            ))}
          </div>
        </div>
      );
    }

    if (displayMode === 'mosaic') {
      const sizes = ['mosaic-large', 'mosaic-medium', 'mosaic-small'];
      return (
        <div className="mosaic-grid">
          {contactList.map((contact, index) => (
            <div key={contact.id} className={`mosaic-item ${sizes[index % sizes.length]}`}>
              <ContactCard
                contact={contact}
                variant="block"
                selected={selectedContactId === contact.id}
                onSelect={handleSelect}
                onView={handleViewDetails}
                onEdit={handleEditFromCard}
                onDelete={handleDeleteFromCard}
              />
            </div>
          ))}
        </div>
      );
    }

    return (
      <div className="contacts-list">
        {contactList.map((contact) => (
          <ContactCard
            key={contact.id}
            contact={contact}
            variant="compact"
            selected={selectedContactId === contact.id}
            onSelect={handleSelect}
            onView={handleViewDetails}
            onEdit={handleEditFromCard}
            onDelete={handleDeleteFromCard}
          />
        ))}
      </div>
    );
  };

  // Ayuda a limpiar el mensaje de estado
  const clearStatus = () => setStatusMessage('');

  // Manejador de inicio de sesión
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

  // Reinicia sesión y vuelve a la pantalla de login
  const handleLogout = () => {
    setAuthenticated(false);
    setError('');
    setSelectedContactId(null);
    setViewMode('view');
    setStatusMessage('');
  };

  // Cambia al modo de creación de contacto
  const handleCreateClick = () => {
    setViewMode('create');
    setStatusMessage('');
    setSelectedContactId(null);
  };

  // Vuelve el panel derecho a la vista predeterminada
  const handleViewClick = () => {
    setViewMode('view');
    setStatusMessage('');
  };

  // Comienza a editar el contacto seleccionado
  const handleEditClick = () => {
    if (!selected) {
      setStatusMessage('Selecciona un contacto de la lista para editarlo.');
      return;
    }
    setSelectedContact(selected);
    setViewMode('edit');
    setStatusMessage('');
  };

  // Elimina el contacto seleccionado tras confirmar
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

  // Guarda un nuevo contacto o actualiza uno existente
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

  // Alterna la selección de un contacto
  const handleSelect = (contactId) => {
    setSelectedContactId((current) => (current === contactId ? null : contactId));
    setSelectedContact((current) => (current?.id === contactId ? null : current));
    setStatusMessage('');
  };

  // Abre el modal de detalles de un contacto
  const handleViewDetails = (contact) => {
    setDetailsContact(contact);
    setStatusMessage('');
  };

  const handleCloseDetails = () => {
    setDetailsContact(null);
  };

  // Edita un contacto desde el botón de la tarjeta
  const handleEditFromCard = (contact) => {
    setSelectedContactId(contact.id);
    setSelectedContact(contact);
    setViewMode('edit');
    setStatusMessage('');
  };

  // Elimina un contacto desde el botón de la tarjeta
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

            <div className="display-mode-panel">
              {renderDisplayButtons()}
            </div>

            {statusMessage && <div className="status-banner">{statusMessage}</div>}

            <div className="contacts-layout">
              <section className="contacts-list-panel">
                <div className="list-panel-header">
                  <h3>Lista de contactos</h3>
                  <span>{contacts.length} contactos</span>
                </div>
                {renderContactItems()}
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
                ) : selected ? (
                  <div className="contact-detail-card">
                    <div className="detail-header">
                      <div className="detail-avatar" style={{ backgroundColor: selected.avatarColor || '#2563eb' }}>
                        <span>👤</span>
                      </div>
                      <div>
                        <h3 className="detail-value text-ellipsis" title={`${selected.firstName} ${selected.lastName}`}>
                          {cropText(`${selected.firstName} ${selected.lastName}`, 12)}
                        </h3>
                        <p className="detail-role">Contacto seleccionado</p>
                      </div>
                    </div>
                    <div className="detail-row">
                      <span className="detail-label">Teléfono</span>
                      <span className="detail-value text-ellipsis" title={selected.phone}>{cropText(selected.phone || '', 12)}</span>
                    </div>
                    <div className="detail-row">
                      <span className="detail-label">Apodos</span>
                      <span
                        className="detail-value text-ellipsis"
                        title={(selected.nicknames || []).join(', ') || 'Sin apodos'}
                      >
                        {cropText((selected.nicknames || []).join(', ') || 'Sin apodos', 12)}
                      </span>
                    </div>
                    <div className="detail-row">
                      <span className="detail-label">Notas</span>
                      <span
                        className="detail-value truncate-multiline"
                        title={selected.notes || 'Sin notas'}
                      >
                        {cropText(selected.notes || 'Sin notas', 12)}
                      </span>
                    </div>
                    <div className="detail-actions">
                      <button type="button" className="primary-button" onClick={handleEditClick}>
                        Editar
                      </button>
                      <button type="button" className="secondary-button" onClick={handleDeleteClick}>
                        Eliminar
                      </button>
                    </div>
                  </div>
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
