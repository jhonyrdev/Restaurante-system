import { IoMenu } from "react-icons/io5";

interface HeaderProps {
  onMenuClick?: () => void;
}

const Header = ({ onMenuClick }: HeaderProps) => {
  return (
    <header className="flex items-center justify-between border-b border-[var(--border-color)] bg-[var(--bg-primary)] px-4 py-3 lg:px-6">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onMenuClick}
          className="inline-flex items-center justify-center rounded-md p-2 text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-hover)] min-[426px]:hidden"
          aria-label="Open menu"
        >
          <IoMenu size={22} />
        </button>
      </div>
      <div className="flex items-center gap-2">
        <h1 className="text-base font-semibold text-[var(--text-primary)] md:text-lg">
          My Restaurant
        </h1>
      </div>
    </header>
  );
};

export default Header;
