import { Star } from 'lucide-react';

interface StarRowProps {
  earned: number;
  total?: number;
  size?: number;
}

export function StarRow({ earned, total = 3, size = 16 }: StarRowProps) {
  return (
    <div className="inline-flex items-center gap-0.5" aria-label={`${earned} trên ${total} sao`}>
      {Array.from({ length: total }).map((_, idx) => {
        const filled = idx < earned;
        return (
          <Star
            key={idx}
            size={size}
            className={filled ? 'fill-amber-400 text-amber-500' : 'fill-slate-100 text-slate-300'}
            strokeWidth={1.8}
          />
        );
      })}
    </div>
  );
}
