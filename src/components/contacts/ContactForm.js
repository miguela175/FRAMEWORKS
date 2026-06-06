import { useEffect, useState } from 'react';

const colorOptions = [
  { value: '#2563eb', label: 'Azul' },
  { value: '#f97316', label: 'Naranja' },
  { value: '#16a34a', label: 'Verde' },
  { value: '#8b5cf6', label: 'Morado' },
];

const normalizeNicknames = (value) =>
  value
    .split(',')
    .map((nickname) => nickname.trim())
    .filter(Boolean);

function ContactForm({ mode = 'create', contact, onSubmit, onCancel }) {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [phone, setPhone] = useState('');
  const [nicknames, setNicknames] = useState('');
  const [notes, setNotes] = useState('');
  const [avatarColor, setAvatarColor] = useState('#2563eb');
  const [error, setError] = useState('');

  useEffect(() => {
    if (contact) {
      setFirstName(contact.firstName || '');
      setLastName(contact.lastName || '');
      setPhone(contact.phone || '');
      setNicknames((contact.nicknames || []).join(', '));
      setNotes(contact.notes || '');
      setAvatarColor(contact.avatarColor || '#2563eb');
      setError('');
      return;
    }

    setFirstName('');
    setLastName('');
    setPhone('');
    setNicknames('');
    setNotes('');
    setAvatarColor('#2563eb');
    setError('');
  }, [contact]);

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!firstName.trim() || !lastName.trim() || !phone.trim()) {
      setError('Nombre, apellido y teléfono son obligatorios.');
      return;
    }

    onSubmit({
      ...contact,
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      phone: phone.trim(),
      nicknames: normalizeNicknames(nicknames),
      notes: notes.trim(),
      avatarColor,
    });
  };

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="form-header">
        <div>
          <h3>{mode === 'edit' ? 'Editar contacto' : 'Crear nuevo contacto'}</h3>
          <p className="form-subtitle">
            Completa los datos para almacenar un contacto profesionalmente.
          </p>
        </div>
      </div>
      <div className="form-grid">
        <div className="input-group">
          <label htmlFor="firstName">Nombre</label>
          <input
            id="firstName"
            type="text"
            value={firstName}
            onChange={(event) => setFirstName(event.target.value)}
            placeholder="Ej. María"
          />
        </div>
        <div className="input-group">
          <label htmlFor="lastName">Apellido</label>
          <input
            id="lastName"
            type="text"
            value={lastName}
            onChange={(event) => setLastName(event.target.value)}
            placeholder="Ej. González"
          />
        </div>
        <div className="input-group">
          <label htmlFor="phone">Teléfono</label>
          <input
            id="phone"
            type="tel"
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
            placeholder="Ej. +54 9 11 1234 5678"
          />
        </div>
        <div className="input-group">
          <label htmlFor="nicknames">Apodos</label>
          <input
            id="nicknames"
            type="text"
            value={nicknames}
            onChange={(event) => setNicknames(event.target.value)}
            placeholder="Separados por comas"
          />
        </div>
        <div className="input-group full-width">
          <label htmlFor="notes">Notas</label>
          <textarea
            id="notes"
            rows="4"
            value={notes}
            onChange={(event) => setNotes(event.target.value)}
            placeholder="Notas, recordatorios o datos relevantes"
          />
        </div>
        <div className="input-group full-width">
          <label htmlFor="avatarColor">Color de avatar</label>
          <select id="avatarColor" value={avatarColor} onChange={(event) => setAvatarColor(event.target.value)}>
            {colorOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>
      {error && <p className="error-message">{error}</p>}
      <div className="form-actions">
        <button type="submit" className="primary-button">
          {mode === 'edit' ? 'Actualizar' : 'Guardar'}
        </button>
        <button type="button" className="secondary-button" onClick={onCancel}>
          Cancelar
        </button>
      </div>
    </form>
  );
}

export default ContactForm;
