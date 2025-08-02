const Button = ({ text, icon, onClick, disabled, styles, type, textStyle }) => {
  return (
    <button
      type={type || "button"}
      className={`bg-[var(--highlight)] px-2 py-1 rounded-md border-2 border-[var(--border)] dark:text-[var(--text)] text-xl cursor-pointer hover:border-[var(--border-muted)] flex items-center justify-center gap-2 ${styles}`}
      onClick={onClick}
      disabled={disabled}
    >
      {icon && <span className="text-[var(--text)]">{icon}</span>}
      <span
        className={`text-[var(--text)] text-base font-semibold text-center ${textStyle}`}
      >
        {text}
      </span>
    </button>
  );
};

export default Button;
