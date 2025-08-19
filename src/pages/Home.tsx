import {ContentContainer1, ContentContainer2} from "../components/content-container1";

// @ts-ignore
import GithubIcon from "../assets/github-icon.svg";
// @ts-ignore
import LinkedinIcon from "../assets/linkedin-icon.svg";
// @ts-ignore
import LocationIcon from "../assets/location-icon.svg";
// @ts-ignore
import EmailIcon from "../assets/mail-icon.svg";
// @ts-ignore
import PhoneIcon from "../assets/phone-icon.svg";
// @ts-ignore
import Resume from "../assets/resumeImage.jpg";
// @ts-ignore
import ResumePDF from "../assets/resume.pdf";




const Home = () => {
    return(
        <>
            <div className="flex flex-col justify-center items-center gap-6 bg-[#F7F9FC] h-[80vh] md:h-[100vh] px-4 md:px-8 py-30">
                <h1 className="text-4xl md:text-7xl text-center font-bold">Chibuike Anyiam</h1>
                <p className="text-center text-md md:text-xl">Passionate about discovering new technologies and collaborating to work on realworld projects.</p>
                <div className="flex flex-row gap-4">
                    <button className="bg-[#2463EB] text-white text-sm md:text-lg px-4 py-3 rounded-md cursor-pointer">
                        <a href="mailto:anyiamchibuike3@gmail.com">
                            Contact Me
                        </a>
                    </button>
                    <button className="bg-white hover:bg-[#F5F8FE] text-[#2463EB] text-sm md:text-lg border-2 border-[#2463EB] px-4 py-3 rounded-md cursor-pointer">
                        <a href={ResumePDF}>
                            Download Resume
                        </a>
                    </button>
                </div>
                <div className="flex flex-row gap-4">
                    <a href="http://www.linkedin.com/in/anyiam-chibuike/">
                        <img className="size-6 md:size-8 cursor-pointer" src={GithubIcon} alt="github icon" />
                    </a>

                    <a href="https://github.com/ike005">
                        <img className="size-6 md:size-8 cursor-pointer" src={LinkedinIcon} alt="linkedin icon" />
                    </a>
                </div>
            </div>

            <div className="bg-white h-fit px-10 lg:px-[10%] py-16">
                <h1 className="text-xl md:text-3xl font-bold text-center pb-16">About Me</h1>

                <div className="flex flex-col md:flex-row items-center gap-12">
                    <div className="flex flex-col gap-6 w-full md:w-1/2">
                        <div className="text-sm md:text-lg flex flex-col gap-6">
                            <p>I'm a passionate <strong>Computer Science</strong> student at <strong>Ball State University</strong>, currently in my Sophomore year. I enjoy exploring new technologies and creating solutions that tackle real-world problems in the ever-evolving world of tech.</p>
                            {/*<p>My journey in programming began right after secondary school, driven by curiosity about how robots, websites, and apps work. A friend introduced me to C++, and I even built a simple password checker — a huge milestone at the time. I then taught myself HTML through online resources, and my curiosity for programming has only grown since. Today, I continue learning and building projects to expand my skills.</p>*/}
                        </div>

                        <div>
                            <ul className="flex flex-col gap-2 text-sm md:text-lg ">
                                <li className="flex flex-row gap-1">
                                    <img src={LocationIcon} className="size-4 md:size-6"/>
                                    <p>Muncie, Indiana</p>
                                </li>
                                <li className="flex flex-row gap-1">
                                    <img src={EmailIcon} className="size-4 md:size-6"/>
                                    <p>anyiamchibuike3@gmail.com</p>
                                </li>
                                <li className="flex flex-row gap-1">
                                    <img src={PhoneIcon} className="size-4 md:size-6"/>
                                    <p>+1 2409238823</p>
                                </li>
                            </ul>
                        </div>
                    </div>

                    <div className="flex flex-col gap-2 bg-[#F7F9FC] p-8 rounded-lg shadow-sm w-full md:w-[60%]">
                        <h2 className="text-lg md:text-xl font-semibold">Fun Facts About Me</h2>
                        <ul className="list-disc pl-6 text-sm md:text-lg">
                            <li>I helped managed my families poultry business when i was back in Nigeria.</li>
                            <li>I enjoy barbering and styling men’s hair in my free time.</li>
                            <li>I played the Clarinet.</li>
                            <li>I enjoy watching Anime and playing games.</li>
                        </ul>

                    </div>
                </div>
            </div>


            <div className="flex flex-col items-center bg-[#F7F9FC] h-fit px-10 pb-18 lg:px-[10%]">
                <h1 className="text-xl md:text-3xl font-bold py-16">Skills & Technologies</h1>

                <div className="flex flex-wrap justify-center flex-col lg:flex-row gap-12 w-full">
                    <ContentContainer1 />
                </div>
            </div>

            <div className="flex flex-col items-center bg-white h-fit px-10 pb-18 lg:px-[10%]">
                <h1 className="text-xl md:text-3xl font-bold py-16">Featured Projects</h1>

                <div className="flex flex-wrap justify-center flex-col lg:flex-row gap-12 w-full">
                    <ContentContainer2 />
                </div>
            </div>

            {/*<div className="flex flex-col items-center bg-[#F7F9FC] h-fit px-10 pb-18 lg:px-[10%]">*/}
            {/*    <h1 className="text-3xl font-bold py-16">Certificates & Achievements</h1>*/}

            {/*    <div className="flex flex-wrap justify-center flex-col lg:flex-row gap-12 w-full">*/}

            {/*    </div>*/}
            {/*</div>*/}

            <div className="flex flex-col items-center bg-[#F7F9FC] h-fit px-0 sm:px-10 pb-18 lg:px-[10%]">
                <h1 className="text-3xl font-bold py-16">Resume</h1>

                <div className="flex flex-col items-center gap-4 w-full md:w-[60%] p-8 rounded-lg shadow-xl bg-white">
                    <a href={ResumePDF} className="px-6 py-2 bg-[#2463EB] text-white text-md md:text-xl rounded-lg cursor-pointer">Download Resume</a>

                    <div className="flex items-center justify-center w-full h-full">
                        <img src={Resume} />
                    </div>
                </div>


            </div>
        </>
    )
}

export default Home;

