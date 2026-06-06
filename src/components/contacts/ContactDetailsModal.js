import { cropText } from '../../utils';

// Modal que muestra los datos completos del contacto seleccionado
function ContactDetailsModal({ contact, onClose, onEdit, onDelete }) {
  if (!contact) {
    return null;
  }

  return (
    <div className="modal-backdrop" onClick={onClose}>
      {/* el fondo cierra el modal al hacer clic fuera de la tarjeta */}
      <div className="modal-card" onClick={(event) => event.stopPropagation()}>
        <div className="modal-header">
          <div>
            <p className="modal-label">Contacto completo</p>
            <h3 className="text-ellipsis" title={`${contact.firstName} ${contact.lastName}`}>
              {cropText(`${contact.firstName} ${contact.lastName}`, 12)}
            </h3>
          </div>
          <button className="close-button" onClick={onClose} aria-label="Cerrar ventana">×</button>
        </div>
        <div className="modal-body">
          <div className="contact-avatar modal-avatar" style={{ backgroundColor: contact.avatarColor || '#2563eb' }}>
            <span className="contact-avatar__icon">👤</span>
          </div>
          <div className="modal-detail-row">
            <span className="modal-detail-label">Teléfono</span>
            <span className="text-ellipsis" title={contact.phone}>{cropText(contact.phone || '', 12)}</span>
          </div>
          <div className="modal-detail-row">
            <span className="modal-detail-label">Apodos</span>
            <span className="text-ellipsis" title={(contact.nicknames || []).join(', ') || 'Sin apodos'}>{cropText((contact.nicknames || []).join(', ') || 'Sin apodos', 12)}</span>
          </div>
          <div className="modal-detail-row">
            <span className="modal-detail-label">Notas</span>
            <span className="text-ellipsis" title={contact.notes || 'Sin notas'}>{cropText(contact.notes || 'Sin notas', 12)}</span>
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
