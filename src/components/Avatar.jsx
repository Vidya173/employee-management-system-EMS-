function initialsOf(name = '') {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() || '')
    .join('') || '?';
}

export default function Avatar({ photo, name = '', size = 40 }) {
  const style = { width: size, height: size };
  if (photo) {
    return <img className="avatar" src={photo} alt={name} style={style} />;
  }
  return (
    <div className="avatar avatar-initials" style={{ ...style, fontSize: Math.round(size * 0.38) }}>
      {initialsOf(name)}
    </div>
  );
}
