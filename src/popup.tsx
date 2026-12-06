// src/popup.tsx
import { useEffect, useState } from "react";
import brandData from "./brandData";

function Popup() {
  const [detectedBrand, setDetectedBrand] = useState<string | null>(null);

  useEffect(() => {
    chrome.storage.local.get(["detectedBrand"], (result) => {
      setDetectedBrand(result.detectedBrand || null);
    });
  }, []);

  const alternatives = detectedBrand
    ? brandData.brands[detectedBrand]?.alternatives
    : null;
  return (
    <div>
      {alternatives ? (
        <div>
          <p>
            Alternatives to <strong>{detectedBrand}</strong>:
          </p>
          <ul>
            {alternatives.map((alt) => (
              <li key={alt.url}>
                <a
                  href={alt.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {alt.name}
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

export default Popup;
