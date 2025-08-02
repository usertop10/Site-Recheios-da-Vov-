interface SectionTitleProps {
    title: React.ReactNode;
    subtitle?: string;
    className?: string;
    containerClassName?: string;
}

export default function SectionTitle({ title, subtitle, className, containerClassName }: SectionTitleProps) {
    return (
        <div className={`text-center max-w-2xl mx-auto ${containerClassName}`}>
            <h2 className={`text-2xl font-semibold tracking-tight sm:text-3xl ${className}`} style={{ fontFamily: 'Poppins, sans-serif' }}>
                {title}
            </h2>
            {subtitle && <p className="mt-4 text-lg text-muted-foreground">{subtitle}</p>}
        </div>
    );
}
