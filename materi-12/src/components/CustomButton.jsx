// Function component tombol reusable yang meneruskan atribut HTML melalui rest props
function CustomButton({ variant = "primary", className = "", children, ...rest }) {
  return (
    <button
      type="button"
      className={`custom-btn custom-btn--${variant} ${className}`.trim()}
      {...rest}
    >
      {children}
    </button>
  );
}

export default CustomButton;
