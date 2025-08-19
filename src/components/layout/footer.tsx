// @ts-ignore
import GithubIcon from "../../assets/github-icon.svg";
// @ts-ignore
import LinkedinIcon from "../../assets/linkedin-icon.svg";
// @ts-ignore
import EmailIcon from "../../assets/mail-icon.svg";
// @ts-ignore
import BackToTop from "../../assets/arrow.svg";
// @ts-ignore
import GithubFooter from "../../assets/githubFooter.svg";
// @ts-ignore
import LinkedinFooter from "../../assets/linkedinFooter.svg";
// @ts-ignore
import EmailFooter from "../../assets/mailFooter.svg";

const Footer = () => {

    const YearDate = new Date().getFullYear();
    const CurrentDate = new Date().getMonth();

    return(
        <>
            <div className="flex flex-col items-center gap-4 bg-[#111827] p-8">

                <a href="/#top" className="flex flex-row gap-1">
                    <img className="text-xl animate-bounce hover:text-[#2463EB]" src={BackToTop} alt="back to top"/>
                    <span className="text-white text-md md:text-xl hover:text-[#2463EB]">Back to Top</span>
                </a>
                <div className="flex flex-row gap-4">
                    <a href="https://github.com/ike005">
                        <img className="size-6 md:size-8 cursor-pointer" src={GithubFooter} />
                    </a>
                    <a href="https://www.linkedin.com/in/anyiam-chibuike">
                        <img className="size-6 md:size-8 cursor-pointer" src={LinkedinFooter} />
                    </a>
                    <a href="mailto:anyiamchibuike3@gmail.com">
                        <img className="size-6 md:size-8 cursor-pointer" src={EmailFooter} />
                    </a>
                </div>
                <span className="text-white text-md md:text-xl">&copy; Chibuike Anyiam {YearDate}</span>
            </div>
        </>
    );
}

export default Footer;