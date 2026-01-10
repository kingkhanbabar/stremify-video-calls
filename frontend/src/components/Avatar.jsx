const Avatar = ({ iranSrc, seed, alt = "avatar", className = "" }) => {
  const diceBearAvatar = `https://api.dicebear.com/7.x/avataaars/svg?seed=${seed}`;

  return (
    <img
      src={iranSrc}
      alt={alt}
      className={className}
      referrerPolicy="no-referrer"
      onError={(e) => {
        e.target.onerror = null;
        e.target.src = diceBearAvatar;
      }}
    />
  );
};

export default Avatar;
