export default function Toolbar({ color, setColor, wireframe, setWireframe, onUpload, onSave }) {
  return (
    <div className="toolbar">
      <input type="file" accept=".glb,.gltf" onChange={(e) => onUpload(e.target.files[0])} />
      <label>Background <input type="color" value={color} onChange={(e) => setColor(e.target.value)} /></label>
      <label><input type="checkbox" checked={wireframe} onChange={(e) => setWireframe(e.target.checked)} /> Wireframe</label>
      <button onClick={onSave}>Save settings</button>
    </div>
  );
}