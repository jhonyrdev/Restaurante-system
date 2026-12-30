import { type IconType } from "react-icons";

interface ActionCardProps {
  title: string;
  subtitle: string;
  icon: IconType;
  onClick?: () => void;
}

export const ActionCard = ({
  title,
  subtitle,
  icon: Icon,
  onClick,
}: ActionCardProps) => {
  return (
    <button
      onClick={onClick}
      className="bg-[var(--card-bg)] rounded-lg p-8 border border-[var(--border-color)] hover:border-orange-300 transition-all w-full text-center group hover:shadow-md"
    >
      <div className="flex flex-col items-center gap-3">
        <div className="p-3 rounded-lg bg-orange-50 group-hover:bg-orange-100 transition-colors">
          <Icon className="w-6 h-6 text-orange-600" />
        </div>
        <div>
          <div className="text-base font-semibold text-[var(--text-primary)] mb-1">
            {title}
          </div>
          <div className="text-sm text-[var(--text-secondary)]">{subtitle}</div>
        </div>
      </div>
    </button>
  );
};
