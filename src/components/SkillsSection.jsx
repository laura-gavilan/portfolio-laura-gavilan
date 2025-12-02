import html5 from "/icons/html5.png";
import css3 from "/icons/css3.png";
import js from "/icons/js.png";
import react from "/icons/react.png";
import vscode from "/icons/vscode.png";
import github from "/icons/github.png";

export const SkillsSection = () => {
    return (
        <section className="w-full max-w-4xl mx-auto p-6 bg-gray-800 rounded-xl shadow-md">
            <h2 className="text-2xl font-bold text-teal-400 mb-6">HARD & SOFT SKILLS</h2>

            {/* Lenguajes */}
            <div className="mb-6">
                <h3 className="text-xl font-semibold text-gray-200 mb-3">Lenguajes de programación</h3>
                <div className="flex flex-wrap gap-4">
                    {[{icon: html5, name: "HTML5"}, {icon: css3, name: "CSS3"}, {icon: js, name: "JavaScript"}].map((skill, i) => (
                        <div key={i} className="flex flex-col items-center p-4 bg-gray-700 rounded-lg shadow hover:scale-105 transition-transform">
                            <img src={skill.icon} alt={skill.name} className="w-12 h-12 mb-2"/>
                            <p className="text-gray-100 font-medium">{skill.name}</p>
                        </div>
                    ))}
                </div>
            </div>

            <div className="mb-6">
                <h3 className="text-xl font-semibold text-gray-200 mb-3">Librerías</h3>
                <div className="flex gap-4">
                    <div className="flex flex-col items-center p-4 bg-gray-700 rounded-lg shadow hover:scale-105 transition-transform">
                        <img src={react} alt="React" className="w-12 h-12 mb-2"/>
                        <p className="text-gray-100 font-medium">React</p>
                    </div>
                </div>
            </div>

            <div className="mb-6">
                <h3 className="text-xl font-semibold text-gray-200 mb-3">Herramientas</h3>
                <div className="flex flex-wrap gap-4">
                    {[{icon: vscode, name: "VSCode"}, {icon: github, name: "GitHub"}].map((tool, i) => (
                        <div key={i} className="flex flex-col items-center p-4 bg-gray-700 rounded-lg shadow hover:scale-105 transition-transform">
                            <img src={tool.icon} alt={tool.name} className="w-12 h-12 mb-2"/>
                            <p className="text-gray-100 font-medium">{tool.name}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Soft Skills */}
            <div className="mb-6">
                <h3 className="text-xl font-semibold text-teal-400 mb-3">SOFT SKILLS</h3>
                <ul className="list-disc list-inside text-gray-100 space-y-1">
                    <li>Trabajo en equipo</li>
                    <li>Comunicación efectiva</li>
                    <li>Resolución de problemas</li>
                    <li>Adaptabilidad</li>
                    <li>Pensamiento analítico</li>
                    <li>Planificación</li>
                </ul>
            </div>
        </section>
    );
};
