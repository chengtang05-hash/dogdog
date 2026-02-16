"use client";

import { useState } from "react";
import { DOGS, Dog } from "@/lib/dogs";
import DogCard from "@/components/DogCard";
import PaymentModal from "@/components/PaymentModal";

export default function Home() {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedDog, setSelectedDog] = useState<Dog | null>(null);

    const handleAdopt = (dog: Dog) => {
        setSelectedDog(dog);
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        // Give some time for exit animation before clearing data
        setTimeout(() => {
            setSelectedDog(null);
        }, 300);
    };

    return (
        <div className="flex flex-col min-h-screen">
            {/* Hero Section */}
            <section className="relative py-20 bg-amber-50 md:py-32 overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="text-center">
                        <h1 className="text-4xl tracking-tight font-extrabold text-gray-900 sm:text-5xl md:text-6xl">
                            <span className="block">寻找你的</span>
                            <span className="block text-amber-500">毛茸茸伙伴</span>
                        </h1>
                        <p className="mt-3 max-w-md mx-auto text-base text-gray-500 sm:text-lg md:mt-5 md:text-xl md:max-w-3xl">
                            发现你完美的犬类伴侣，给它们一个永远的家。
                            简单、透明、温馨的领养服务。
                        </p>
                    </div>
                </div>

                {/* Background decorative elements */}
                <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-amber-200/20 rounded-full blur-3xl opacity-50 transition-opacity"></div>
                <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-64 h-64 bg-amber-300/20 rounded-full blur-3xl opacity-50 transition-opacity"></div>
            </section>

            {/* Grid Section */}
            <section className="py-16 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                        {DOGS.map((dog) => (
                            <DogCard key={dog.id} dog={dog} onAdopt={handleAdopt} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Footer (Optional but good for complete feel) */}
            <footer className="mt-auto py-12 border-t bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-gray-400 text-sm">
                    © 2026 dogdog. 用爱创造。
                </div>
            </footer>

            {/* Shared Modal */}
            {selectedDog && (
                <PaymentModal
                    isOpen={isModalOpen}
                    onClose={handleCloseModal}
                    dogName={selectedDog.name}
                    price={selectedDog.price}
                />
            )}
        </div>
    );
}
