import { RiFacebookCircleFill, RiInstagramFill, RiTwitterFill, RiLinkedinBoxFill } from "react-icons/ri";

const Footer = () => {
    return <footer className="py-[70px] bg-gray-10">
        <div className="container">
            <div>
                <div className="flex flex-col">
                    <div className="flex items-start justify-between flex-wrap gap-8">
                        <div className="footer-col">
                            <h2 className="text-h2 text-white">UniConnect.</h2>
                            <p className="text-base !leading-[normal] text-gray-80">
                            Empowering students with the tools, guidance, and insights needed to make informed choices about their academic future.
                            </p>
                            <div className="flex items-center gap-x-4">
                                <a href="#">
                                    <RiFacebookCircleFill
                                        size={32}
                                        className="social-icon"
                                    />
                                </a>
                                <a href="#">
                                    <RiInstagramFill
                                        size={32}
                                        className="social-icon"
                                    />
                                </a>
                                <a href="#">
                                    <RiTwitterFill
                                        size={32}
                                        className="social-icon"
                                    />
                                </a>
                                <a href="#">
                                    <RiLinkedinBoxFill
                                        size={32}
                                        className="social-icon"
                                    />
                                </a>
                            </div>
                        </div>
                        <div className="footer-col">
                            <p className="footer-heading">Quick Links</p>
                            <div className="flex flex-col gap-y-2">
                                <a href="#home" className="footer-link">Home</a>
                                <a href="#about" className="footer-link">About</a>
                                <a href="#popular" className="footer-link">Popular</a>
                                <a href="#" className="footer-link">Student Register</a>
                                <a href="#" className="footer-link">Login</a>
                            </div>
                        </div>
                        <div className="footer-col">
                            <p className="footer-heading">Quick Links</p>
                            <div className="flex flex-col gap-y-2">
                                <a href="#" className="footer-link">Address: Karachi, Pakistan</a>
                                <a href="tel:+921234567890" className="footer-link">Phone: +92 (123) 456-7890</a>
                                <a href="mailto:uniconnect@gmail.com" className="footer-link">Email: Uniconnect@gmail.com</a>
                            </div>
                        </div>
                        {/* <div className="footer-col">
                            <div className="footer-heading">One <br/>Stop <br/>Solution <br/>for <br/>Students!</div>
                        </div> */}
                    </div>
                    <div className="flex justify-between flex-wrap gap-4 p-10 mt-[70px] bg-gray-20 rounded-4xl">
                            <p className="text-lg text-gray-80">
                                &copy; 2024 <span className="text-[#fc7b34]">UniConnect.</span> All rights reserved.
                            </p>
                            <div className="flex items-center gap-4">
                                <a href="#" className="footer-link">Privacy Policy</a>
                                <a href="#" className="footer-link">Terms of Services</a>
                            </div>
                    </div>
                </div>
            </div>
        </div>
    </footer>;
};

export default Footer;
