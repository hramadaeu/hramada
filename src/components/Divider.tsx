interface DividerProps {
  className?: string;
  muted?: boolean;
}

export default function Divider({ className, muted = false }: DividerProps) {
  return (
    <div className={`relative w-full h-[1.5px] ${className ?? ""}`}>
      <div className={`absolute inset-0 bg-gradient-to-r from-transparent to-transparent ${muted ? "via-text/15" : "via-text/20"}`} />
    </div>
  );
}
