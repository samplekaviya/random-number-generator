const { useState } = React;

const MIN = 1;
const MAX = 100;
const HISTORY_LIMIT = 5;

function RandomNumberGenerator() {
  const [number, setNumber] = useState(null);
  const [history, setHistory] = useState([]);

  const generateNumber = () => {
    const newNumber = Math.floor(Math.random() * (MAX - MIN + 1)) + MIN;
    setNumber(newNumber);
    setHistory((prev) => [newNumber, ...prev].slice(0, HISTORY_LIMIT));
  };

  return (
    <div className="wrapper">
      <div className="card">
        <p className="eyebrow">Random Number Generator</p>

        <div className="stage">
          <div className="stage-inner">
            {number === null ? (
              <p className="placeholder">No number<br />generated yet</p>
            ) : (
              <span className="number">{number}</span>
            )}
          </div>
        </div>

        <p className="range-label">
          Range: <span>{MIN} – {MAX}</span>
        </p>

        <button onClick={generateNumber}>
          Generate Random Number
        </button>

        {history.length > 0 && (
          <div className="history">
            {history.map((n, i) => (
              <span key={i} className="history-chip">{n}</span>
            ))}
          </div>
        )}
      </div>

      <p className="footer-note">
        Built with React's <code>useState</code> hook
      </p>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<RandomNumberGenerator />);
