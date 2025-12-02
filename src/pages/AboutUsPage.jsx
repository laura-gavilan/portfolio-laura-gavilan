export const AboutUsPage = () => {
    return (
        <div className="flex flex-col items-center p-8 w-full">
            <div className="flex justify-between items-center w-full max-w-4xl">
                <h1 className="text-[60px]">Sobre mí</h1>
                <img 
                src="/src/media/images/foto2.jpeg" 
                alt="Foto de Laura"
                className="w-[200px] h-auto rounded-lg object-cover"/>
            </div>

            <div className="flex flex-col justify-between items-start w-full max-w-4xl mt-6">
                <h1 className="text-[20px]">Soy Laura Gavilán Sabiote. Desarroladora Frontend.</h1>
                <p className="mt-2">Tengo experiencia en React, TypeScript y JavaScript, orientada a crear interfaces web accesibles y centradas en
la experiencia del usuario. Apasionada por el aprendizaje continuo y la implementación de buenas prácticas de código.</p>
            </div>
        </div>
    );
};