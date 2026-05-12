export default function StatusBar({ label, value, max, percent }) {
  return (
    <div className="status-bar-block">
      <div className="status-label-row">
        <span>{label}</span>
        <span>
          {value}/{max}
        </span>
      </div>
      <div className="status-track">
        <div className="status-fill" style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
}
