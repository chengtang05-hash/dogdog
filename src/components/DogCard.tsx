import { Dog } from "@/lib/dogs";

interface DogCardProps {
    dog: Dog;
    onAdopt: (dog: Dog) => void;
}

export default function DogCard({ dog, onAdopt }: DogCardProps) {
    return (
        <div className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-md transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
            <div className="relative h-56 w-full bg-gray-100">
                <img
                    src={dog.image}
                    alt={dog.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
            </div>
            <div className="flex flex-col flex-1 p-6">
                <div className="flex items-center justify-between mb-2">
                    <h3 className="text-xl font-bold text-gray-900">
                        {dog.name}
                    </h3>
                    <span className="text-lg font-bold text-amber-600">
                        ${dog.price}
                    </span>
                </div>
                <p className="text-gray-600 font-medium">{dog.breed}</p>
                <p className="text-sm text-gray-500 mb-6">{dog.age} 岁</p>
                <div className="mt-auto">
                    <button
                        onClick={() => onAdopt(dog)}
                        className="w-full rounded-xl bg-amber-500 py-3.5 font-bold text-white shadow-lg shadow-amber-200 transition-all hover:bg-amber-600 hover:shadow-amber-300 active:scale-95"
                    >
                        立即领养
                    </button>
                </div>
            </div>
        </div>
    );
}
