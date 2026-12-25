import './Loader.css';

/** The pulsing circles from design/pulse.mp4. */
export function Loader() {
  return (
    <div className="loader" role="status" aria-label="Loading">
      <span className="loader__ring" />
      <span className="loader__ring loader__ring--late" />
      <span className="loader__dot" />
    </div>
  );
}
