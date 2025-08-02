interface SectionTitleProps {
    title: React.ReactNode;
    subtitle?: string;
}

export default function SectionTitle({ title, subtitle }: SectionTitleProps) {
    return (
        <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl" style={{ fontFamily: 'Poppins, sans-serif' }}>
                {title}
            </h2>
            {subtitle && <p className="mt-4 text-lg text-muted-foreground">{subtitle}</p>}
        </div>
    );
}
