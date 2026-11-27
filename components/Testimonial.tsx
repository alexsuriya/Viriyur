import Image from "next/image";
import { Quote } from "lucide-react";

interface TestimonialProps {
    name: string;
    role: string;
    review: string;
    image: string;
}

const Testimonial = ({ name, role, review, image }: TestimonialProps) => {
    return (
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col h-full transition-all duration-300 hover:shadow-lg">
            <div className="mb-6 text-blue-200">
                <Quote className="h-10 w-10 fill-current" />
            </div>
            <p className="text-gray-700 italic mb-8 flex-grow">&quot;{review}&quot;</p>
            <div className="flex items-center space-x-4">
                <div className="relative h-12 w-12 rounded-full overflow-hidden border-2 border-blue-100">
                    <Image src={image} alt={name} fill className="object-cover" />
                </div>
                <div>
                    <h4 className="font-bold text-gray-900 leading-tight">{name}</h4>
                    <p className="text-sm text-gray-500">{role}</p>
                </div>
            </div>
        </div>
    );
};

export default Testimonial;
