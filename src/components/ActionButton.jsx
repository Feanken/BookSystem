export default function ActionButton({ disabled, onClick, title, desc }) {
  return (
    <button type="button" disabled={disabled} onClick={onClick} className="action-button">
      <div className="button-title">{title}</div>
      <p>{desc}</p>
    </button>
  );
}
