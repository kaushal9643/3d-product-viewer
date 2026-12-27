import { useState, useEffect } from 'react';
import Viewer from './components/Viewer.jsx';
import Toolbar from './components/Toolbar.jsx';
import { saveSettings, getSettings, uploadModel } from './api/viewerApi.js';

export default function App() {
  const [url, setUrl] = useState(null);
  const [color, setColor] = useState('#dddddd');
  const [wireframe, setWireframe] = useState(false);

    const upload = (file) => {
    if (!file) return;
    setUrl(URL.createObjectURL(file));
    uploadModel(file).catch(() => alert('Upload to server failed'));
  };

    const save = () =>
    saveSettings({ backgroundColor: color, wireframe })
      .then(() => alert('Saved'))
      .catch(() => alert('Save failed: is the backend running?'));

  useEffect(() => {
    getSettings().then(({ data }) => {
      if (!data.length) return;
      setColor(data[0].backgroundColor);
      setWireframe(data[0].wireframe);
    }).catch(() => {});
  }, []);

  return (
    <>
      <Toolbar color={color} setColor={setColor} wireframe={wireframe}
        setWireframe={setWireframe} onUpload={upload} onSave={save} />
      <div className="viewer">
        <Viewer url={url} color={color} wireframe={wireframe} />
      </div>
    </>
  );
}