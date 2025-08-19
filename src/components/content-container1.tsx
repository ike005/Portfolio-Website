

type SkillItem = {
    title: string;
    content: string[];
}

type ProjectItem = {
    title: string;
    description: string;
    stack: string[];
    linkto: string[];
    link: string[];
}

const Container1: SkillItem[] =[
    {
        title: "Programming Languages",
        content: ["Python", "Javascript", "Java", "C"]
    },
    {
        title: "Web Technologies",
        content: ["React", "HTML/CSS", "MongoDB", "Flask"]
    },
    {
        title: "Tools & Frameworks",
        content: ["Intellij", "VS Code", "Figma", "Anaconda"]
    },
]

const Container2: ProjectItem[] =[
    {
        title: "Eco-Life",
        description: "Web application used to calculate the users carbon footprint and provide recommendations on how to reduce their carbon footprint. it also displays the carbon emission based on country.",
        stack: ["HTML/CSS", "Chart.js", "Javascript"],
        linkto: ["Github"],
        link: ["https://github.com/ike005/Eco-Life"],
    },
    {
        title: "Theme Park Explorer",
        description: "It allows users to explore theme parks by viewing ride names, wait times, and reviews. It features an interactive map where selecting a ride or restaurant from the sidebar highlights its location, making park navigation more engaging.",
        stack: ["Java", "JavaFX", "HTML/CSS", "Javascript", "Gradle"],
        linkto: ["Github"],
        link: ["https://github.com/ike005/CS222-Final-Project"],
    },
    {
        title: "Road Racer Game",
        description: "Road Racer” is a basic 2D arcade game where the player(racer) tries to avoid the incoming cars and get as many coins.",
        stack: ["Python", "Pygame"],
        linkto: ["Github"],
        link: ["https://github.com/ike005/Car-racing"],
    },
    {
        title: "ENG104 (Genre-Blended Film) Study",
        description: "Built a responsive website using HTML and CSS to showcase a research project on cinematographic techniques in genre-blended films.",
        stack: ["HTML/CSS"],
        linkto: ["Github", "Live View"],
        link: ["https://github.com/ike005/ENG-104-Project", "https://eng104project.netlify.app/"]
    },
]


const ContentContainer1 = () => {
    return(
        <>

            {Container1.map(
                ({title, content}, index) => (
                    <div className="flex flex-col gap-2  p-8 bg-white rounded-lg shadow-md hover:shadow-xl w-full lg:w-[25rem] duration-300 ease-in-out" key={index}>
                        <h2 className="text-lg md:text-xl font-semibold">{title}</h2>
                        <ul className="list-disc pl-6 text-sm md:text-lg">
                            {content.map(
                                (content, index) => (
                                    <li key={index}>{content}</li>
                                )
                            )}
                        </ul>

                    </div>
                ))}

        </>
    );
}

const ContentContainer2 = () => {
    return(
        <>
            {Container2.map(
                ({title, description, stack, linkto, link}, index) => (
                    <div key={index} className="bg-[#F7F9FC] flex flex-col gap-1 p-8 rounded-lg shadow-md hover:shadow-xl w-full lg:w-[25rem] duration-300 ease-in-out">
                        <h2 className="text-lg md:text-xl font-semibold">{title}</h2>
                        <p className="text-sm md:text-lg">{description}</p>
                        <div className="flex flex-row flex-wrap gap-2 my-2">
                            {stack.map(
                                (stack, index) => (
                                    <div className="px-3 py-1 bg-[#DBEAFE] text-[#2463EB] w-fit rounded-full" key={index}>
                                        <p className="text-sm md:text-md">{stack}</p>
                                    </div>
                                )
                            )}
                        </div>

                        <div className="flex flex-row gap-4">
                            {linkto.map(
                                (linkto, index) => {
                                    const href = link[index];
                                    if (!href) return null;
                                    return(
                                        <button className="text-black hover:text-[#2463EB] cursor-pointer border-2 px-2 py-1 rounded-full" key={index}>
                                            <a href={href}>
                                                {linkto}
                                            </a>
                                        </button>
                                    )
                                }


                            )}
                        </div>
                    </div>
                )
            )}

        </>
    )
}

export {ContentContainer1, ContentContainer2};