export const FooterPage = () => {
    return (
        <footer className="bg-gray-800 text-white py-6">
            {/* <div className="max-w-4xl mx-auto flex justify-center gap-6">

        
                <a href="https://github.com/laura-gavilan" target="_blank" rel="noopener noreferrer">
                    <img
                        src="/icons/github.png"
                        alt="GitHub"
                        className="w-8 h-8 hover:opacity-80 transition"
                    />
                </a>

                
                <a href="https://github.com/laura-gavilan" target="_blank" rel="noopener noreferrer">
                    <img
                        src="/icons/lin.png"
                        alt="LinkedIn"
                        className="w-8 h-8 hover:opacity-80 transition"
                    />
                </a>

            </div> */}
            <p className="text-center text-gray-400 mt-4 text-sm">
                &copy; {new Date().getFullYear()} Laura Gavilán Sabiote
            </p>
        </footer>
    );
};
