import { Link, useLocation } from "react-router-dom";

export const SectionsHome = () => {
    const location = useLocation();

    const links = [
        {
            name: "Sobre mí",
            href: "/aboutUs",
        },
        {
            name: "Experiencia",
            href: "/experience",
        },
        {
            name: "Proyectos",
            href: "/projects",
        },
        {
            name: "Contacto",
            href: "/contact",
        },
    ];

    return (
        <div className="flex justify-around text-[16px] gap-5 font-bold uppercase">
                {links.map((link) => {
                    const isActive = location.pathname === link.href;
                    return (
                        <Link
                            key={link.href}
                            to={link.href}
                            className={`no-underline, text-lg, transition-all duration-200, ${isActive ? "font-bold" : "text-black"} hover:text-purple-400`}
                        >
                            {link.name}
                        </Link>
                    );
                })}
            </div> 
    );
};