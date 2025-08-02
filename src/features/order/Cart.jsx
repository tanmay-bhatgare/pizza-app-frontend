const Cart = () => {
  return (
    <div className="w-full min-h-screen flex flex-col bg-[var(--bg)] p-2 space-y-1">
      <div className="w-full bg-[var(--bg-light)] rounded-sm flex flex-col md:flex-row md:items-center md:justify-between gap-2 p-2">
        <input
          type="text"
          className="flex-1 p-2 rounded bg-[var(--input)] text-[var(--text)] border-2 border-[var(--border)] focus:outline-none hover:border-[var(--border-muted)] poppins-regular text-sm md:text-2xl"
          placeholder="can't wait anymore?"
        />
      </div>
    </div>
  );
};

export default Cart;
