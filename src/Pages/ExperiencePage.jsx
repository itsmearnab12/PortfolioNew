import { Experiencecard } from "../Components/Experiencecard";
import { Techstack } from "../Components/Techstack";
import Compylogo from "../assets/compylogo.png"
import Company2logo from "../assets/Company2logo.jpg"
import "./Experiencepage.css"

export function ExperiencePage() {
    return (
        <>
            <div className="Experiencepage">
                <div className="exphead">
                    <h5>- Experience</h5>
                    <h2>My Work Experience</h2>
                </div>
                <div className="timeline-item">
                    <div className="experience">
                        <div className="timeline-entry">
                            <Experiencecard
                                image={Company2logo}
                                role="Full Stack Developer"
                                cpyname="MaMo Technolabs"
                                type="Intership"
                                date="Dec 2026 -  Mar 2027"
                                desc="Currently working as a Full Stack Developer Intern, gaining hands-on experience in developing web applications, working with frontend and backend technologies, building REST APIs, managing databases, and implementing authentication and authorization. Collaborating with team members to develop scalable, efficient, and user-friendly solutions while strengthening my full-stack development skills."
                                tech={["React.js", "JavaScript", "Express.js", "Node.js", "MongoDB.js", "PostgreSQL", "REST APIs", "Tailwind.css", "JWT Authentication", "RBAC", "Git", "GitHub", "Postman"]}
                            />
                        </div>
                        <div className="timeline-entry">
                            <Experiencecard
                                image={Compylogo}
                                role="Web Developer"
                                cpyname="Syntecxhub"
                                type="Intership"
                                date="Mar 2026 -  Apr 2026"
                                desc="Worked as a Developer Intern, building scalable web applications using the MERN stack. Developed and integrated RESTful APIs, managed MongoDB databases, and applied modern JavaScript practices to enhance application performance and functionality."
                                tech={["React.js", "Express.js", "Node.js", "MongoDB.js", "Tailwind.css"]}
                            />
                        </div>
                    </div>
                </div>
                <div className="techstack">
                    <Techstack />
                </div>
            </div>
        </>
    );
}