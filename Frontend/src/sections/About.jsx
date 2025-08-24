import { motion } from "framer-motion"
import { leftSideVariants, rightSideVariants } from "../constants/motion"
import { aboutFeaturs } from "../constants"
import { about } from "../constants/images"

const About = () => {
    return <section id="about">
        <div className="container">
            <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-8">
                {/*Left side */}
                <motion.div 
                variants={leftSideVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="flex flex-col gap-y-8 lg:w-[53%] w-auto flex-shrink-0 text-center lg:text-start">
                    <div className="flex flex-col gap-y-4">
                        <h2 className="relative section-title-after text-h2 text-gray-10">Join us to get more updates</h2>
                        <p className="text-base font-medium text-gray-60">
                        Stay connected with UniConnect to receive the newest information, updates, and insights on educational opportunities. Don’t miss out on exclusive resources and announcements tailored just for students nationwide.    
                        </p>
                    </div>
                    <div className="flex flex-wrap justify-center gap-4">
                        {aboutFeaturs.map((feature) => (
                            <div key={feature.title} className="group flex flex-col basis-[240px] flex-grow border border-solid border-gray-10 rounded-3xl p-4 text-start hover:bg-[#00afee] hover:border-[#00afee] transition-colors duration-300">
                                <p className="text-xl font-semibold text-gray-10 !leading-[normal] group-hover:text-black">{feature.title}</p>
                                <p className="text-base font-medium text-gray-60 !leading-[normal] group-hover:text-gray-10">{feature.description}</p>
                            </div>
                        ))}
                    </div>
                </motion.div>
                {/*Right side */}
                <motion.div 
                variants={rightSideVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="flex lg:w-[47%] w-full">
                    <div className="lg:max-w-[500px] max-w-none max-h-[450px] w-full rounded-4xl overflow-hidden">
                        <img src={about} alt="about" />
                    </div>
                </motion.div>
            </div>
        </div>
    </section>;
};

export default About;
