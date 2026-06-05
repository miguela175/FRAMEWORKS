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
          <strong>{contact.firstName} {contact.lastName}</strong>
          <span>{contact.phone}</span>
        </div>
      </div>

      {variant !== 'compact' && (
        <div className="contact-card__body">
          <p className="contact-notes">{contact.notes || 'Sin notas registradas.'}</p>
          <p className="contact-tag">{nicknames || 'Sin apodos agregados'}</p>
        </div>
      )}

      <div className="contact-card__footer">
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
