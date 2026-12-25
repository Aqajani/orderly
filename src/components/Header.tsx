interface HeaderProps {
  isOpen: boolean;
  onOpen: () => void;
}
function Header({ isOpen, onOpen }: HeaderProps) {
  return (
    <header className="p-3 mb-3 border-b-2 grid grid-cols-3">
      {!isOpen ? (
        <button
          type="button"
          aria-label="Open Menu"
          onClick={onOpen}
          className="cursor-pointer w-6"
        >
          <svg
            aria-hidden="true"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            <path d="M4 6H20 M4 12H20 M4 18H20" />
          </svg>
        </button>
      ) : null}

      <h1 className="col-start-2 justify-self-center">Orders Dashboard</h1>
    </header>
  );
}

export default Header;
