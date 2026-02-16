"use client";

import { useState, useEffect } from "react";
import { X, CreditCard } from "lucide-react";

interface PaymentModalProps {
    isOpen: boolean;
    onClose: () => void;
    dogName: string;
    price: number;
}

export default function PaymentModal({
    isOpen,
    onClose,
    dogName,
    price,
}: PaymentModalProps) {
    const [status, setStatus] = useState<"idle" | "processing" | "success">("idle");

    useEffect(() => {
        if (!isOpen) {
            setStatus("idle");
        }
    }, [isOpen]);

    if (!isOpen) return null;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setStatus("processing");

        // Simulate payment delay
        setTimeout(() => {
            setStatus("success");

            // Auto close after success
            setTimeout(() => {
                onClose();
            }, 2000);
        }, 2000);
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm transition-opacity">
            <div className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl p-8 animate-in fade-in zoom-in duration-300">
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
                >
                    <X size={24} />
                </button>

                <div className="mb-6 text-center">
                    <h2 className="text-2xl font-bold text-gray-900">领养 {dogName}</h2>
                    <p className="text-gray-600 mt-1">待支付金额: <span className="text-amber-600 font-bold">${price}</span></p>
                </div>

                {status === "success" ? (
                    <div className="flex flex-col items-center justify-center py-10 space-y-4 animate-in slide-in-from-bottom-4">
                        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                            <span className="text-4xl">🎉</span>
                        </div>
                        <h3 className="text-2xl font-bold text-gray-900 text-center">支付成功！</h3>
                        <p className="text-gray-600 text-center italic">
                            感谢你为 {dogName} 提供了一个温暖的家！
                        </p>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-700">卡号</label>
                            <div className="relative">
                                <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                                <input
                                    required
                                    type="text"
                                    placeholder="0000 0000 0000 0000"
                                    className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition-all"
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-700">有效期</label>
                                <input
                                    required
                                    type="text"
                                    placeholder="MM/YY"
                                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-700">安全码 (CVV)</label>
                                <input
                                    required
                                    type="text"
                                    placeholder="123"
                                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none"
                                />
                            </div>
                        </div>

                        <button
                            disabled={status === "processing"}
                            className="w-full mt-6 py-3 rounded-xl bg-amber-500 text-white font-bold text-lg hover:bg-amber-600 transition-all disabled:opacity-70 disabled:cursor-not-allowed transform active:scale-[0.98]"
                        >
                            {status === "processing" ? (
                                <span className="flex items-center justify-center">
                                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                    </svg>
                                    处理中...
                                </span>
                            ) : (
                                "确认支付"
                            )}
                        </button>
                    </form>
                )}
            </div>
        </div>
    );
}
