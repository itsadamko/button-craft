type Props = {
  children?: React.ReactNode;
  onClick?: () => void;
};

/**
 * The control. Stock Tailwind, nothing else — this is roughly what every
 * prompt returns, and it's what the crafted version is measured against.
 */
export default function PlainButton({
  children = "Get Started",
  onClick,
}: Props) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="transform-gpu rounded-lg bg-indigo-600 px-6 py-3 text-sm font-medium text-white shadow-md transition-all duration-200 hover:scale-105 hover:bg-indigo-500 active:scale-95"
    >
      {children}
    </button>
  );
}
