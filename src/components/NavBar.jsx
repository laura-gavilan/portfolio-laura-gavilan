import { Link } from "react-router-dom";

export const NavBar = () => {

    return (
        <nav className="flex items-center justify-between p-4">
            <div className="text-xl font-bold">
                <Link to="/" className="no-underline">
                    Home
                </Link>
            </div>

            <div className="flex gap-6">
                <Link to="https://github.com/laura-gavilan" target="_blank" rel="noopener noreferrer">
                    <img
                        src="/icons/github.png"
                        alt="GitHub"
                        className="w-8 h-8 hover:opacity-80 transition"
                    />
                </Link>

                <Link to="https://www.linkedin.com/in/laura-gavil%C3%A1n-sabiote-63360712b" target="_blank" rel="noopener noreferrer">
                    <img
                        src="/icons/lin.png"
                        alt="LinkedIn"
                        className="w-8 h-8 hover:opacity-80 transition"
                    />
                </Link>

            </div>
        </nav>
    );
};