import React, { useState } from 'react';
import { QRCodeCanvas } from 'qrcode.react';
import './App.css';

function App() {
  const [text, setText] = useState('https://example.com');
  const [fgColor, setFgColor] = useState('#000000');
  const [bgColor, setBgColor] = useState('#ffffff');
  const [image, setImage] = useState(null);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDownload = () => {
    const canvas = document.getElementById('qr-gen');
    if (canvas) {
      const pngUrl = canvas.toDataURL('image/png');
      const downloadLink = document.createElement('a');
      downloadLink.href = pngUrl;
      downloadLink.download = 'qr-code.png';
      document.body.appendChild(downloadLink);
      downloadLink.click();
      document.body.removeChild(downloadLink);
    }
  };

  return (
    <div className="App">
      <div className="card">
        <h1>QR Generator</h1>

        <div className="input-group">
          <label htmlFor="text-input">Enter Text or URL</label>
          <input
            id="text-input"
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Type something..."
          />
        </div>

        <div className="input-group">
          <label htmlFor="image-upload">Upload Logo (Optional)</label>
          <input
            id="image-upload"
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            className="file-input"
          />
        </div>

        <div className="controls">
          <div className="color-picker">
            <label>Foreground</label>
            <input
              type="color"
              value={fgColor}
              onChange={(e) => setFgColor(e.target.value)}
            />
          </div>
          <div className="color-picker">
            <label>Background</label>
            <input
              type="color"
              value={bgColor}
              onChange={(e) => setBgColor(e.target.value)}
            />
          </div>
        </div>

        <div className="qr-wrapper">
          <QRCodeCanvas
            id="qr-gen"
            value={text || ' '}
            size={256}
            fgColor={fgColor}
            bgColor={bgColor}
            level={'H'}
            includeMargin={true}
            imageSettings={
              image
                ? {
                  src: image,
                  x: undefined,
                  y: undefined,
                  height: 48,
                  width: 48,
                  excavate: true,
                }
                : undefined
            }
          />
        </div>

        <button className="btn-download" onClick={handleDownload}>
          Download QR Code
        </button>
      </div>
    </div>
  );
}

export default App;
