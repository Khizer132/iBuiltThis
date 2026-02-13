import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

export default function StatsCard({
    icon: Icon,
    value,
    title,
    hasBorder,
}: {
    icon: LucideIcon;
    value: string;
    title: string;
    hasBorder?: boolean;
}) {

    return (
        <div className={cn("space-y-2", hasBorder && "border-x border-border/50")}>
            <div className="flex items-center justify-center gap-2">
                <Icon className="size-5 text-primary/70" />
                <span className="text-3xl sm:text-4xl font-bold">{value}</span>

            </div>
            <span className="text-sm text-muted-foreground">{title}</span>
        </div>
    )
}