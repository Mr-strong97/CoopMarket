import { icons } from "lucide-react";
import { FC } from "react";

interface EmptyStateProps {
    iconComponent: keyof typeof icons; // corrigé typo "iconCoponent" -> "iconComponent"
    message: string;
}

const EmptyState: FC<EmptyStateProps> = ({ iconComponent, message }) => {
    const Icon = icons[iconComponent]; // majuscule pour JSX

    return (
        <div className="w-full h-full my-20 flex justify-center items-center flex-col gap-4">
            <div className="wiggle-animation">
                {/* Utilisation correcte du composant Icon */}
                <Icon strokeWidth={1} className="w-30 h-30 text-primary" />
                <p className="text-sm text-muted-foreground">{message}</p>
            </div>
        </div>
    );
};

export default EmptyState;
