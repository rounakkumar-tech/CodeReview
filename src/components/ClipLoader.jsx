
export default function ClipLoader({ color = "#fff", size = 18, className = "" }) {
  const style = {
    width: size,
    height: size,
    borderRadius: "50%",
    border: `${Math.max(2, Math.floor(size / 6))}px solid rgba(255,255,255,0.2)`,
    borderTop: `${Math.max(2, Math.floor(size / 6))}px solid ${color}`,
    animation: "spin 1s linear infinite",
    display: "inline-block",
  };

  return (
    <span className={className} style={style} aria-label="Loading" />
  );
}

/* Add keyframes via a tiny CSS injection so it works without modifying global CSS */
const css = `@keyframes spin { from { transform: rotate(0deg);} to { transform: rotate(360deg);} }`;
if (typeof document !== "undefined") {
  const id = "__cliploader_keyframes";
  if (!document.getElementById(id)) {
    const s = document.createElement("style");
    s.id = id;
    s.appendChild(document.createTextNode(css));
    document.head.appendChild(s);
  }
}
