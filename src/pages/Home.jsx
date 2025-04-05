import { motion } from "framer-motion";
import TypewriterText from '../components/TypewriterText.jsx';
import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';
import Experience from '../components/Experience.jsx';
import Project from '../components/Project.jsx';
import ComputerTable from '../components/ComputerTable.jsx';
import CameraControl from '../components/CameraControl.jsx';
import CanvasLoader from '../components/CanvasLoader.jsx';
import TaskAltIcon from '@mui/icons-material/TaskAlt';
import TimelineIcon from '@mui/icons-material/Timeline';
import { Canvas } from "@react-three/fiber";
import { PerspectiveCamera } from "@react-three/drei";
import { Suspense } from "react";
import { useMediaQuery } from "@mui/material";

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
        imgUrl: 'remote-browser-isolation.png',
        role: 'Frontend Engineer, Security Engineer',
        description: 'Protects organizations from web and email-based malware by applying a Zero Trust security approach. This proactive strategy directs all web traffic through a cloud-based enterprise browser.',
        tags: [
            'C++',
            'Javascript',
            'HTML5',
            'CSS3',
            'Chromium',
            'Websockets',
            'Canvas Web API'
        ]
    },
    {
        date: {
            start: '4/2023',
            end: 'Present'
        },
        title: 'Safety Industry',
        imgUrl: 'microservices.png',
        role: 'Backend Engineer',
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
    const isMobile = useMediaQuery('(max-width:768px)');

    const fadeInUp = {
        hidden: { opacity: 0, y: 80 },
        visible: { opacity: 1, y: 0, transition: { duration: 1, ease: "easeOut" } }
    };

    return (
        <div className='w-screen min-h-screen flex flex-col gap-y-8 bg-[#0a192f]'>
            <div className='fixed top-0 left-0 w-full z-10'>
                <Header />
            </div>
            <div className='flex flex-col h-[100%] mt-[180px]'>
                <div className='flex flex-col justify-center items-center w-full h-full pl-4'>
                    <div className='basis-1/2 flex p-6 w-full sm:w-[80%] justify-center'>
                        <div className='text-3xl sm:text-4xl md:text-6xl font-bold text-[#e6f1ff]'>
                            <p>
                                Hi. I'm
                                <span className='text-[#a8b2d1]'>
                                    <TypewriterText text=" Thinh Nguyen." speed={100} />
                                </span>
                            </p>
                            <p className="text-center">
                                <TypewriterText text="A Software engineer." speed={100} delay={1800} />
                            </p>
                        </div>
                    </div>
                    <div className='basis-1/2 w-full sm:w-[70%] md:w-[50%] flex justify-center mt-6'>
                        <div className='text-[#8892b0] px-6 text-center text-base md:text-lg font-light'>
                            <p>I am a full-stack software engineer with 3 years of experience specializing in Node.js (JavaScript, TypeScript). I excel in backend development, APIs, databases, and system design, with experience in ReactJS, AWS, MQTT, Debezium and Kafka.</p>
                        </div>
                    </div>
                </div>
                <div className='h-[500px] sm:h-[700px] flex justify-center items-center pt-6'>
                    {/* <img
                        className="h-[300px] w-[300px] md:h-[400px] md:w-[400px] transition-transform duration-300 ease-in-out transform hover:scale-110 hover:shadow-2xl rounded-lg"
                        src="avatar.jfif"
                        alt="Avatar"
                    /> */}
                    <Canvas className="w-full h-full">
                        <Suspense fallback={<CanvasLoader />}>
                            <PerspectiveCamera makeDefault position={[0, 0, 30]} />
                            <CameraControl isMobile={isMobile}>
                                <ComputerTable rotation={[0.15, 0, 0]} scale={isMobile ? 0.08 : 0.09 } position={[0, -3.6, 0]} />
                            </CameraControl>
                            <ambientLight intensity={1.5}/>
                            <directionalLight position={[10, 10, 20]} intensity={2.2}/>
                        </Suspense>
                    </Canvas>
                </div>
            </div>
            <div className='flex flex-col items-center gap-y-6'>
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