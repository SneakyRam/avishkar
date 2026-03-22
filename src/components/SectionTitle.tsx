interface SectionTitleProps {
  title: string;
  className?: string;
}

export default function SectionTitle({ title, className = "" }: SectionTitleProps) {
  return (
    <div className={`flex items-center justify-center space-x-4 my-12 ${className}`}>
      <div className="h-[2px] bg-primary w-24 md:w-48"></div>
      <h2 className="text-4xl md:text-5xl font-bold text-primary tracking-tight">{title}</h2>
      <div className="h-[2px] bg-primary w-24 md:w-48"></div>
    </div>
  );
}
