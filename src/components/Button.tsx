function Button({ text, onClick }: { text: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`px-12 py-5 rounded-2xl bg-(--coolor-white) text-(--coolor-primary) font-helvetica-now-display cursor-pointer text-xl font-bold`}
    >
      {text}
    </button>
  );
}

export default Button;
