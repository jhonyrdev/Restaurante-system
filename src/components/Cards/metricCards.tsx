import { type IconType } from "react-icons";

interface MetricCardProps {
  title: string;
  value: string;
  subtitle?: string;
  icon: IconType;
  iconBgColor?: string;
  trend?: "up" | "down";
}

export const MetricCard = ({
  title,
  value,
  subtitle,
  icon: Icon,
  iconBgColor = "bg-orange-100",
}: MetricCardProps) => {
  return (
    <div className="bg-[var(--card-bg)] rounded-lg p-6 border border-[var(--border-color)] shadow-sm">
      <div className="flex items-start justify-between mb-4">
        <div className="text-sm text-[var(--text-secondary)]">{title}</div>
        <div className={`p-2 rounded-lg ${iconBgColor}`}>
          <Icon className="w-5 h-5 text-orange-600" />
        </div>
      </div>
      <div className="flex items-end justify-between">
        <div>
          <div className="text-3xl font-bold text-[var(--text-primary)] mb-1">
            {value}
          </div>
          {subtitle && (
            <div className="text-sm text-[var(--text-secondary)]">
              {subtitle}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
