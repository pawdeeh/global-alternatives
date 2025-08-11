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

  const alternatives = detectedBrand ? brandData[detectedBrand]?.alternatives : null;


  return (
    <div className="p-4 text-sm text-gray-900 bg-white min-w-[250px]">
      {alternatives ? (
        <div>
          <p className="mb-2 font-medium">
            Alternatives to <strong>{detectedBrand}</strong>:
          </p>
          <ul className="list-disc list-inside space-y-1">
            {alternatives.map((alt) => (
              <li key={alt.url}>
                <a
                  href={alt.url}
                  className="text-blue-600 hover:underline"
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
        <p className="text-gray-500">No brand detected on this page.</p>
      )}
    </div>
  );
}

export default Popup;
