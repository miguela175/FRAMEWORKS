// Componente tarjeta que muestra cada contacto en la lista
function ContactCard({
  contact,
  variant = 'compact',
  selected,
  onSelect,
  onView,
  onEdit,
  onDelete,
}) {
  const nicknames = (contact.nicknames || []).slice(0, 2).join(', ');
  const fullName = `${contact.firstName} ${contact.lastName}`.trim();
  const noteText = contact.notes || 'Sin notas registradas.';
  const nicknameText = nicknames || 'Sin apodos agregados';

  return (
    <article
      className={`contact-card contact-card--${variant} ${selected ? 'selected' : ''}`}
      onClick={() => onSelect(contact.id)}
    >
      <div className="contact-card__header">
        <div className="contact-avatar" style={{ backgroundColor: contact.avatarColor || '#2563eb' }}>
          <span className="contact-avatar__icon">👤</span>
        </div>
        <div className="contact-card__title">
          <strong className="text-ellipsis" title={fullName}>{fullName}</strong>
          <span className="text-ellipsis" title={contact.phone}>{contact.phone}</span>
        </div>
      </div>

      {variant !== 'compact' && (
        <div className="contact-card__body">
          <p className="contact-notes truncate-multiline" title={noteText}>{noteText}</p>
          <p className="contact-tag" title={nicknameText}>{nicknameText}</p>
        </div>
      )}

      <div className="contact-card__footer">
        {/* botones para ver, editar y eliminar este contacto */}
        <button type="button" className="view-button" onClick={(event) => { event.stopPropagation(); onView(contact); }}>
          Ver
        </button>
        <button type="button" className="secondary-button" onClick={(event) => { event.stopPropagation(); onEdit(contact); }}>
          Editar
        </button>
        <button type="button" className="secondary-button" onClick={(event) => { event.stopPropagation(); onDelete(contact); }}>
          Eliminar
        </button>
      </div>
    </article>
  );
}

export default ContactCard;
