import Link from "next/link";

interface SidebarProps {
  onClose: () => void;
}
function Sidebar({ onClose }: SidebarProps) {
  return (
    <aside className="w-32 border-r-2 flex flex-col">
      <div className="pt-2 flex justify-around items-center">
        <button
          type="button"
          aria-label="Close Menu"
          onClick={onClose}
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
            <path d="M6 6 L18 18 M6 18 L18 6" />
          </svg>
        </button>

        <p>Orderly</p>
      </div>

      <nav className="p-3">
        <ul>
          <li>
            <Link className="font-semibold text-sky-500" href="/">
              Orders
            </Link>
          </li>
        </ul>
      </nav>
    </aside>
  );
}

export default Sidebar;
