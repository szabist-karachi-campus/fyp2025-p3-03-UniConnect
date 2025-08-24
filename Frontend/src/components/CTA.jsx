import logo from "../assets/UniConnect-logo.png";

const CTA = () => {
    return <div className="py-[70px]">
        <div className="container h-[400px]">
            <div className="flex flex-col justify-center items-center gap-y-8 w-full h-full px-4 bg-[url('src/assets/cta-bg.png')] border border-solid border-gray-10 rounded-4xl">
                <img src={logo} alt="UniConnect Logo" className="w-72 h-72" />
                <h2 className="relative section-title-after text-h2 text-gray-10">
                    Join Our Community
                </h2>
            </div>
        </div>
    </div>;
};

export default CTA;
