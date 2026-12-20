import Link from "next/link";

function Sidebar() {
  return (
    <aside className="w-32 border-r-2 ">
      <p className="p-3">Orderly</p>
      <nav className="p-3">
        <ul>
          <li>
            <Link className="font-semibold text-sky-500" href="/">Orders</Link>
          </li>
        </ul>
      </nav>
    </aside>
  );
}

export default Sidebar;
