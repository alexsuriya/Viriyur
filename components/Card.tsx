import Image from "next/image";
import { LucideIcon } from "lucide-react";

interface CardProps {
    title: string;
    description: string;
    icon?: LucideIcon;
    image?: string;
    className?: string;
}

const Card = ({ title, description, icon: Icon, image, className = "" }: CardProps) => {
    return (
        <div className={`bg-white p-8 rounded-2xl shadow-sm border border-gray-100 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ${className}`}>
            {Icon && (
                <div className="w-14 h-14 bg-blue-50 rounded-xl flex items-center justify-center mb-6 text-blue-600 transition-colors group-hover:bg-blue-600 group-hover:text-white">
                    <Icon className="h-7 w-7" />
                </div>
            )}
            {image && (
                <div className="relative h-64 w-full rounded-xl overflow-hidden mb-6">
                    <Image src={image} alt={title} fill className="object-cover" />
                </div>
            )}
            <h3 className="text-xl font-bold text-gray-900 mb-3">{title}</h3>
            <p className="text-gray-600 leading-relaxed">{description}</p>
        </div>
    );
};

export default Card;
