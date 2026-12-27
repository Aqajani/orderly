import Link from "next/link";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}
function Sidebar({ isOpen, onClose }: SidebarProps) {
  return (
    <>
      <div
        onClick={onClose}
        aria-hidden="true"
        className={`fixed z-30 bg-black/65 inset-0 ${isOpen ? "" : "hidden"} md:hidden`}
      ></div>
      <aside
        className={`w-32 border-r-2 flex flex-col fixed inset-y-0 left-0 bg-background min-h-screen z-40 ${isOpen ? "translate-x-0" : "invisible -translate-x-full"} transition-transform duration-75 md:static md:shrink-0 md:visible md:translate-x-0`}
      >
        <div className="pt-2 flex justify-around items-center">
          <button
            type="button"
            aria-label="Close Menu"
            onClick={onClose}
            className="cursor-pointer w-6 md:hidden"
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
              <Link
                className="font-semibold text-sky-500"
                onClick={onClose}
                href="/"
              >
                Orders
              </Link>
            </li>
          </ul>
        </nav>
      </aside>
    </>
  );
}

export default Sidebar;
