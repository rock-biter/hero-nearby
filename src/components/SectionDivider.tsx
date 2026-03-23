interface SectionDividerProps {
  className?: string;
}

export const SectionDivider = ({ className = "" }: SectionDividerProps) => {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <div className="flex items-center justify-center">
        <div className="h-1 flex-1 bg-black" />
        <div className="flex gap-0">
          <div className="w-4 h-4 bg-primary border-2 border-black" />
          <div className="w-4 h-4 bg-secondary border-2 border-black" />
          <div className="w-4 h-4 bg-accent border-2 border-black" />
          <div className="w-4 h-4 bg-primary border-2 border-black" />
          <div className="w-4 h-4 bg-secondary border-2 border-black" />
        </div>
        <div className="h-1 flex-1 bg-black" />
      </div>
    </div>
  );
};
