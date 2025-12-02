import { IntroHeader } from "../components/IntroHeader";
import { SectionsHome } from "../components/SectionsHome";


export const HomePage = () => {
    return (
        <div>
            <IntroHeader />

            <SectionsHome />

            {/* <div className="grid gap-8 p-8">
                {projects.map((project, index) => (
                    <ProjectCard
                        key={index}
                        project={project}
                        showMoreButton={false}
                        small={true}
                    />
                ))}
            </div> */}
        </div>
    );
};