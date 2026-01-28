export default function Spinner({ text = "Memproses..." }: { text?: string }) {
    return (
        <div className="flex flex-col items-center justify-center gap-3 py-12">
            <div className="relative">
                <div className="w-12 h-12 rounded-full border-4 border-muted border-t-accent animate-spin"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-accent animate-pulse"></div>
                </div>
            </div>
            <p className="text-muted-foreground font-medium animate-pulse">{text}</p>
        </div>
    );
}
