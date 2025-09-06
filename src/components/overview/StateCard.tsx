import Tooltip from "@mui/material/Tooltip";


interface StateCardProps {
    icon: string;
    label: string;
    value: number;
    percentage: string;
    tooltipText?: string;
}

export default function StateCard({
                                      icon,
                                      label,
                                      value,
                                      percentage,
                                      tooltipText,
                                  }: StateCardProps) {
    const isPositive = percentage.startsWith("-") === false && percentage !== "";

    return (
        <div className="p-4 bg-white shadow rounded-md flex flex-col justify-between h-full">
            {/* Top: Icon and label */}
            <div className="flex items-center gap-2 text-gray-600">
                <span className="material-symbols-outlined text-2xl">{icon}</span>
                <h4 className="font-semibold">{label}</h4>
            </div>

            {/* Middle: Value */}
            <div className="text-2xl font-bold">{value}</div>

            {/* Bottom Right: Percentage */}
            {percentage && (
                <div className="flex justify-end mt-auto">
                    {tooltipText ? (
                        <Tooltip title={tooltipText} placement="bottom-end" arrow>
          <span
              className={`text-lg font-medium ${
                  isPositive ? "text-green-500" : "text-red-500"
              }`}
          >
            {percentage}
          </span>
                        </Tooltip>
                    ) : (
                        <span
                            className={`text-lg font-medium ${
                                isPositive ? "text-green-500" : "text-red-500"
                            }`}
                        >
          {percentage}
        </span>
                    )}
                </div>
            )}
        </div>

    );
}
