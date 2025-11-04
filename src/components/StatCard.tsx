import { ArrowUp, ArrowDown, type LucideIcon } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string;
  change: string;
  isPositive: boolean;
  icon: LucideIcon;
  iconColor: string;
  progressValue: number;
  progressColor: string;
}

export default function StatCard({
  title,
  value,
  change,
  isPositive,
  icon: Icon,
  iconColor,
  progressValue,
  progressColor,
}: StatCardProps) {
  return (
    <div className="bg-card rounded-lg shadow-sm p-6 border border-border">
      <div className="flex items-start justify-between mb-4">
        <div>
          <p className="text-sm text-muted-foreground mb-1">{title}</p>
          <h3 className="text-3xl font-bold text-foreground">{value}</h3>
        </div>
        <div
          className={`p-3 rounded-lg ${iconColor}`}
        >
          <Icon size={24} className="text-white" />
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1">
          <span className="text-sm text-muted-foreground">Overview of Last month</span>
        </div>
        <div className="flex items-center gap-1">
          {isPositive ? (
            <ArrowUp size={16} className="text-green-500" />
          ) : (
            <ArrowDown size={16} className="text-red-500" />
          )}
          <span
            className={`text-sm font-semibold ${
              isPositive ? "text-green-500" : "text-red-500"
            }`}
          >
            {change}
          </span>
        </div>
      </div>

      <div className="mt-3">
        <div className="w-full bg-muted rounded-full h-1.5">
          <div
            className={`h-1.5 rounded-full ${progressColor}`}
            style={{ width: `${progressValue}%` }}
          ></div>
        </div>
        <p className="text-xs text-muted-foreground mt-1 text-right">{progressValue}%</p>
      </div>
    </div>
  );
}
