function ContactDetailsModal({ contact, onClose, onEdit, onDelete }) {
  if (!contact) {
    return null;
  }

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(event) => event.stopPropagation()}>
        <div className="modal-header">
          <div>
            <p className="modal-label">Contacto completo</p>
            <h3>{contact.firstName} {contact.lastName}</h3>
          </div>
          <button className="close-button" onClick={onClose} aria-label="Cerrar ventana">×</button>
        </div>
        <div className="modal-body">
          <div className="contact-avatar modal-avatar" style={{ backgroundColor: contact.avatarColor || '#2563eb' }}>
            <span className="contact-avatar__icon">👤</span>
          </div>
          <div className="modal-detail-row">
            <span className="modal-detail-label">Teléfono</span>
            <span>{contact.phone}</span>
          </div>
          <div className="modal-detail-row">
            <span className="modal-detail-label">Apodos</span>
            <span>{(contact.nicknames || []).join(', ') || 'Sin apodos'}</span>
          </div>
          <div className="modal-detail-row">
            <span className="modal-detail-label">Notas</span>
            <span>{contact.notes || 'Sin notas'}</span>
          </div>
        </div>
        <div className="modal-actions">
          <button type="button" className="primary-button" onClick={() => onEdit(contact)}>
            Editar
          </button>
          <button type="button" className="secondary-button" onClick={() => onDelete(contact)}>
            Eliminar
          </button>
        </div>
      </div>
    </div>
  );
}

export default ContactDetailsModal;
