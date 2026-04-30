interface DayCounterProps {
  currentDay: number;
  totalDays?: number;
}

export function DayCounter({ currentDay, totalDays = 30 }: DayCounterProps) {
  const clamped = Math.min(currentDay, totalDays);
  return (
    <div className="day-counter">
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.5" />
        <path d="M8 4V8L10.5 10.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
      Day {clamped} of {totalDays}
    </div>
  );
}
