export default function SavePanel({ saveToBrowser, loadFromBrowser, downloadSaveFile, loadSaveFile, disabled }) {
  return (
    <section className="panel">
      <div className="panel-header save-header">
        <div>
          <h2>Save / Load</h2>
          <p>Save slot memakai browser. Save file JSON bisa di-download dan di-load lagi.</p>
        </div>
        <div className="button-row">
          <button type="button" disabled={disabled} onClick={saveToBrowser} className="secondary-button">
            Save Slot
          </button>
          <button type="button" disabled={disabled} onClick={loadFromBrowser} className="secondary-button">
            Load Slot
          </button>
          <button type="button" disabled={disabled} onClick={downloadSaveFile} className="primary-button">
            Download Save
          </button>
          <label className={`file-button ${disabled ? "disabled" : ""}`}>
            Load File
            <input type="file" accept="application/json,.json" onChange={loadSaveFile} hidden />
          </label>
        </div>
      </div>
    </section>
  );
}
