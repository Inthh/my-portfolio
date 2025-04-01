import { motion } from "framer-motion";
import TypewriterText from '../components/TypewriterText.jsx';
import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';
import Experience from '../components/Experience.jsx';
import Project from '../components/Project.jsx';
import TaskAltIcon from '@mui/icons-material/TaskAlt';
import TimelineIcon from '@mui/icons-material/Timeline';

const expAndEduList = [
    {
        title: 'VNUHCM - University of Science',
        description: 'Graduated with honors (GPA: 3.7/4) in Computer Science from the University of Science, Vietnam National University, Ho Chi Minh City',
        boldText: 'GPA: 3.7/4',
        tags: [
            'C++',
            'Javascript',
            'Python',
            'SQL',
            'ReactJs',
            'ExpressJs'
        ],
        date: {
            start: '9/2019',
            end: '9/2023'
        }
    },
    {
        title: 'Mid-Level Developer at TMA Solutions',
        description: 'During my work, I engage in system design for microservices as a Backend developer, finding solutions for syncing data between service databases. Additionally, I contribute to optimizing databases to improve query performance and enhance system security. I have participated in designing and implementing various types of APIs, such as RESTful APIs and gRPC.',
        boldText: 'Backend developer',
        tags: [
            'C++',
            'Javascript',
            'Python',
            'SQL',
            'ExpressJs',
            'MQTT',
            'Kafka',
            'Debezium',
            'Firebase',
            'Docker',
            'AWS'
        ],
        date: {
            start: '7/2022',
            end: 'Present'
        }
    }
];

const projects = [
    {
        date: {
            start: '7/2022',
            end: '4/2023'
        },
        title: 'Remote Browser Isolation',
        imgUrl: 'src/assets/remote-browser-isolation.png',
        role: 'Frontend Developer',
        description: 'Protects organizations from web and email-based malware by applying a Zero Trust security approach. This proactive strategy directs all web traffic through a cloud-based enterprise browser.',
        tags: [
            'C++',
            'Javascript',
            'HTML5',
            'CSS3',
            'Chromium',
            'Websockets',
            'Canva Web API'
        ]
    },
    {
        date: {
            start: '4/2023',
            end: 'Present'
        },
        title: 'Safety Industry',
        imgUrl: 'src/assets/microservices.png',
        role: 'Backend Developer',
        description: 'Build and design a microservice system for real-time features to trigger an emergency alert whenever a user is in danger while visiting a location.',
        tags: [
            'Typescript',
            'Python',
            'Kafka',
            'MQTT',
            'MySQL',
            'REST API',
            'gRPC',
            'ExpressJs',
            'Docker'
        ]
    }
];

function Home() {
    const fadeInUp = {
        hidden: { opacity: 0, y: 80 },
        visible: { opacity: 1, y: 0, transition: { duration: 1, ease: "easeOut" } }
    };

    return (
        <div className='w-screen min-h-screen flex flex-col gap-y-8 bg-[#0a192f]'>
            <div className='fixed top-0 left-0 w-full z-10'>
                <Header />
            </div>
            <div className='flex flex-col lg:flex-row h-[100%] mt-[180px]'>
                <div className='basis-1/2 flex flex-col w-full h-full pl-4'>
                    <div className='basis-1/2 flex px-6 items-center'>
                        <div className='text-4xl md:text-6xl font-bold text-[#e6f1ff]'>
                            <p>
                                Hi. I'm
                                <span className='text-[#a8b2d1]'>
                                    <TypewriterText text=" Thinh Nguyen." speed={100} />
                                </span>
                            </p>
                            <p>
                                <TypewriterText text="A Software engineer." speed={100} delay={1800} />
                            </p>
                        </div>
                    </div>
                    <div className='basis-1/2 mt-6'>
                        <div className='text-[#8892b0] px-6 text-base md:text-lg font-light'>
                            <p>I am a full-stack software engineer with 3 years of experience specializing in Node.js (JavaScript, TypeScript). I excel in backend development, APIs, databases, and system design, with experience in ReactJS, AWS, MQTT, Debezium and Kafka.</p>
                        </div>
                    </div>
                </div>
                <div className='basis-1/2 w-full h-full flex justify-center pt-6'>
                    <img
                        className="h-[300px] w-[300px] md:h-[400px] md:w-[400px] transition-transform duration-300 ease-in-out transform hover:scale-110 hover:shadow-2xl rounded-lg"
                        src="src/assets/avatar.jfif"
                        alt="Avatar"
                    />
                </div>
            </div>
            <div className='flex flex-col items-center mt-20 gap-y-6'>
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={fadeInUp}
                    className='flex flex-col items-center mt-20 gap-y-6'
                >
                    <div className='text-3xl md:text-4xl font-bold text-[#a8b2d1]'>
                        <h1 className="text-5xl font-extrabold text-center mb-16 text-[#e6f1ff] relative">
                            <TimelineIcon className="inline-block mr-2 text-[#a8b2d1] text-6xl" />
                            Education and Experience
                            <span className="absolute inset-0 bg-gradient-to-r from-[#6a82fb] to-[#fc5c7d] opacity-30 rounded-lg blur-sm"></span>
                        </h1>
                    </div>
                    <div className='flex flex-col gap-y-12 mt-12'>
                        {expAndEduList.map(expEdu => (
                            <motion.div key={expEdu.title} variants={fadeInUp}>
                                <Experience
                                    title={expEdu.title}
                                    description={expEdu.description}
                                    boldText={expEdu.boldText}
                                    tags={expEdu.tags}
                                    date={expEdu.date}
                                />
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
            <div className='flex flex-col items-center mt-20 gap-y-6'>
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={fadeInUp}
                    className='flex flex-col items-center mt-20 gap-y-6'
                >
                    <div className='text-3xl md:text-4xl font-bold text-[#a8b2d1]'>
                        <h1 className="text-5xl font-extrabold text-center mb-16 text-[#e6f1ff] relative">
                            <TaskAltIcon className="inline-block mr-2 text-[#a8b2d1] text-6xl" />
                            Projects
                            <span className="absolute inset-0 bg-gradient-to-r from-[#6a82fb] to-[#fc5c7d] opacity-30 rounded-lg blur-sm"></span>
                        </h1>
                    </div>
                    <div className='flex flex-col gap-y-12 mt-12'>
                        {projects.map(project => (
                            <motion.div key={project.title} variants={fadeInUp}>
                                <Project
                                    date={project.date}
                                    title={project.title}
                                    description={project.description}
                                    role={project.role}
                                    imgUrl={project.imgUrl}
                                    tags={project.tags}
                                />
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
            <div className='h-[120px]'>
                <Footer />
            </div>
        </div>
    );
}

export default Home;