import { useRef, useState } from 'react';

export default function UploadScreen({ onFile, busy, error }) {
  const input = useRef();
  const [over, setOver] = useState(false);
  const pick = (f) => { if (f) onFile(f); };
  return (
    <div className="upload">
      <h1>PDF Tag Editor</h1>
      <p className="mut">Upload a born-digital PDF. Headings, paragraphs, lists, tables and images are detected automatically.
        You review and fix the tags, then export an accessible tagged PDF. Everything runs in your browser; the file is never uploaded.</p>
      <div className={'drop' + (over ? ' over' : '')}
        onDragOver={(e) => { e.preventDefault(); setOver(true); }} onDragLeave={() => setOver(false)}
        onDrop={(e) => { e.preventDefault(); setOver(false); pick(e.dataTransfer.files[0]); }}>
        <input ref={input} type="file" accept="application/pdf" hidden onChange={(e) => pick(e.target.files[0])} />
        {busy ? <p role="status">{busy}</p> : (
          <>
            <p>Drop a PDF here</p>
            <button className="primary" onClick={() => input.current.click()}>Choose PDF</button>
          </>
        )}
      </div>
      {error && <p className="err" role="alert">{error}</p>}
    </div>
  );
}
