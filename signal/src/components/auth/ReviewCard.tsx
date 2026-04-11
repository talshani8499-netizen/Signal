import React from "react";
import { TrendingUp } from "lucide-react";
import { cn } from "@/lib/utils";

interface ReviewCardProps {
  readonly name: string;
  readonly username: string;
  readonly body: string;
  readonly metric: string;
  readonly compact?: boolean;
}

const ReviewCard: React.FC<ReviewCardProps> = ({
  name,
  username,
  body,
  metric,
  compact = false,
}) => {
  return (
    <figure
      className={cn(
        "relative cursor-pointer overflow-hidden rounded-xl border p-4",
        "border-lilac-dark/10 bg-card/50 backdrop-blur-sm hover:bg-card/80 transition-colors shadow-sm",
        compact ? "w-56 h-auto" : "w-64 h-full"
      )}
    >
      <div className="flex flex-row items-center gap-2">
        <div className="w-8 h-8 rounded-full bg-ink/10 overflow-hidden">
          <img
            className="w-full h-full"
            alt=""
            src={`https://avatar.vercel.sh/${name.toLowerCase().replace(/[^a-z]/g, "")}`}
          />
        </div>
        <div className="flex flex-col">
          <figcaption className="text-sm font-medium text-ink">
            {name}
          </figcaption>
          <p className="text-xs font-medium text-ink-light">{username}</p>
        </div>
      </div>
      {!compact && (
        <blockquote className="mt-2 text-sm text-ink">{body}</blockquote>
      )}
      <div className="mt-2">
        <span className="inline-flex items-center bg-green/10 text-green-dark rounded-full px-3 py-1 text-xs font-medium">
          <TrendingUp className="w-3 h-3 inline mr-0.5" /> {metric}
        </span>
      </div>
    </figure>
  );
};

export default ReviewCard;
