interface SectionHeaderProps {
  title: string;
  color: string;
}

export const SectionHeader = ({ title, color }: SectionHeaderProps) => {
  return (
    <div>
      <div className="inline-flex items-center gap-4 mb-6">
        <div
          className={`w-6 h-6 ${color} border-4 border-black`}
          style={{ imageRendering: "pixelated" }}
        />
        <h2
          className="font-pixel text-2xl md:text-4xl text-foreground uppercase tracking-tight font-black"
          style={{ textShadow: "4px 4px 0px rgba(0,0,0,0.1)" }}
        >
          {title}
        </h2>
      </div>
      <div className={`h-2 ${color} w-32 border-2 border-black`} />
    </div>
  );
};
