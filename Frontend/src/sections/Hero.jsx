import { motion } from "framer-motion";
import { leftSideVariants, rightSideVariants } from "../constants/motion";
import { hero01, hero02, hero03, roundedText } from "../constants/images";
import { useNavigate } from "react-router-dom";

const Hero = () => {
  const navigate = useNavigate();
  
  return (
    <section id="home" className="flex items-center">
      <div className="container flex items-center justify-center">
        <div className="flex justify-between items-center flex-col-reverse lg:flex-row pt-[70px] lg:pt-0 gap-8">
          {/*Left side */}
          <motion.div
            variants={leftSideVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-col gap-y-8 items-center lg:items-start text-center lg:text-start"
          >
            <div className="flex flex-col gap-y-4">
              <h2 className="section-title-before section-title-after text-h1 text-gray-10">
                One stop solution for Students
              </h2>
              <p className="text-base font-medium text-gray-60">
                UniConnect is here to make your university selection journey
                smoother, faster, and tailored just for you. With personalized
                recommendations based on your grades, interests, and goals, we
                help you explore top universities that fit you best—all in one
                place. Say goodbye to the stress of endless research; with
                UniConnect, you get easy access to the information and guidance
                you need to make confident decisions about your future. Explore
                your potential, discover new opportunities, and take the next
                step in achieving your dreams with UniConnect. Join us today and
                take the first step towards building the future you’ve
                envisioned!
              </p>
            </div>
            <button
              type="button"
              className="bg-primaryColor text-white px-6 py-3 rounded-full font-bold hover:bg-primaryColor-dark transition duration-300 z-50"
              onClick={() => navigate("/signup")}
            >
              Get Started!
            </button>
          </motion.div>
          {/*Right side */}
          <motion.div
            variants={rightSideVariants}
            initial="hidden"
            animate="visible"
            className="relative"
          >
            <div className="grid grid-cols-[minmax(70px,_230px)_minmax(70px,_250px)] grid-rows-[auto_auto] sm:grid-cols-[240px_270px] sm:grid-rows-[220px_220px] xl:grid-cols-[270px_300px] xl:grid-rows-[250px_250px] gap-4">
              <img src={hero01} className="rounded-4xl"></img>
              <img src={hero02} className="row-span-2 rounded-4xl"></img>
              <img src={hero03} className="rounded-4xl"></img>
            </div>
            <div className="hidden sm:block w-[120px] h-[120px] absolute top-1/2 -translate-x-1/2 -translate-y-1/2 left-[calc(50%-15px)]">
              <img src={roundedText} alt="Explore More"></img>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
