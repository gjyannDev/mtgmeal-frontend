import { Card, CardContent } from "@/components/ui/card";
import type { LucideIcon } from "lucide-react";

interface SalesCardProps {
  label: string;
  value: string | number;
  icon: LucideIcon;
  iconClassName?: string;
}

export const ReportsCard: React.FC<SalesCardProps> = ({
  label,
  value,
  icon: Icon,
  iconClassName = "",
}) => {
  return (
    <Card className="shadow-sm border-none">
      <CardContent className="py-24 px-64">
        <div className="flex items-start gap-3">
          {/* Icon container */}
          <div className={`p-2 rounded-md ${iconClassName}`}>
            <Icon size={20} className="text-gray-600" />
          </div>

          {/* Content */}
          <div className="flex flex-col">
            <span className="text-sm text-gray-500 font-medium mb-1">
              {label}
            </span>
            <span className="text-2xl font-bold text-black">{value}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
