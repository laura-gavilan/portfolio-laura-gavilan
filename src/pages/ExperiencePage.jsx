import { SkillsSection } from "../components/SkillsSection";

export const ExperiencePage = () => {
    const experienceData = [
        {
            title: "Frontend Developer",
            period: "Mayo 2024 - actualmente",
            company: "Rocket418",
            responsabilities: [
                "Tecnologías: React, Typescript, HTML, CSS, JavaScript",
                "Scrum y Agile",
                "Arquitectura Hexagonal",
                "GitHub"
            ]
        },

        {
            title: "Terapeuta Ocupacional",
            period: "2015 - 2024",
            company: "Fundación Pilares, Grupo 5, Cruz Roja, Adespro, Stima, Fundación Sageco. Recursos sociosanitarios (salud mental y mayores)",
            responsabilities: [
                "Liderazgo y coordinación de equipos multidisciplinares",
                "Desarrollo de planes de intervención personalizados mediante el modelo de Atención integral y Centrada en la Persona (AICP)",
                "Promoción de la autonomía, participación y calidad de vida de las personas y su entorno",
                "Gestión de comunicación entre profesionales, usuarios y familiares "
            ]
        }
    ];

    return (
        <div className="flex flex-col items-center p-8 w-full bg-gray-900 text-gray-100 min-h-screen">
            <div className="flex justify-center items-center w-full max-w-4xl">
                <h1 className="text-[60px] font-bold">Experiencia</h1>
            </div>

            <div className="flex flex-col justify-center items-center w-full max-w-4xl mt-6">

                <div className="mt-4 w-full">
                    {experienceData.map((exp, index) => (
                        <div
                            key={index}
                            className="mb-6 p-6 border border-gray-700 rounded-xl shadow-md hover:shadow-lg transition-shadow bg-gray-800"
                        >
                            <h3 className="text-xl font-semibold text-teal-400">{exp.title}</h3>
                            <h4 className="text-md text-gray-400">{exp.company}</h4>
                            <p className="text-sm text-gray-500">{exp.period}</p>
                            <ul className="mt-3 list-disc list-inside space-y-1">
                                {exp.responsabilities.map((resp, i) => (
                                    <li key={i}>{resp}</li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>

            <div className="mt-12 w-full max-w-4xl">
                <h2 className="uppercase text-lg mb-4 text-teal-400">Skills</h2>
                <SkillsSection />
            </div>
        </div>
    );
};
