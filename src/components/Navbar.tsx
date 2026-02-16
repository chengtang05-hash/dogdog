import Link from "next/link";

export default function Navbar() {
    return (
        <nav className="sticky top-0 z-50 w-full border-b bg-white/80 backdrop-blur-md">
            <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
                <div className="flex items-center">
                    <Link href="/" className="text-2xl font-bold text-amber-500 tracking-tight">
                        dogdog
                    </Link>
                </div>
                <div className="hidden md:block">
                    <div className="ml-10 flex items-baseline space-x-8">
                        <Link
                            href="/"
                            className="text-gray-600 hover:text-amber-500 transition-colors duration-200"
                        >
                            首页
                        </Link>
                        <Link
                            href="/about"
                            className="text-gray-600 hover:text-amber-500 transition-colors duration-200"
                        >
                            关于我们
                        </Link>
                    </div>
                </div>
            </div>
        </nav>
    );
}
