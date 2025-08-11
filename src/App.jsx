// src/App.jsx
import { useEffect, useState } from "react";
import "./App.css";
import { brandData } from "./brandData";

function App() {
  const [brand, setBrand] = useState(null);

  useEffect(() => {
    chrome.storage.local.get("detectedBrand", (data) => {
      if (data.detectedBrand) {
        setBrand(data.detectedBrand);
      }
    });
  }, []);

  return (
    <div className="app-container">
      <h2>Global Alternatives</h2>
      {brand ? (
        <div>
          <p className="detected-brand">
            {brand.charAt(0).toUpperCase() + brand.slice(1)} detected
          </p>
          <p className="alternatives-intro">
            Consider these alternatives:
          </p>
          <ul className="alternatives-list">
            {brandData[brand].map(({ name, url }, i) => (
              <li key={i}>
                <a href={url} target="_blank" rel="noopener noreferrer">
                  🔗 {name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <p>No brand detected on this page.</p>
      )}
    </div>
  );
}

export default App;
