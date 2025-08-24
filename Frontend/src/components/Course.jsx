import { forwardRef } from "react";
import { RiStarFill } from "react-icons/ri"

const Course = forwardRef(({ id, title, category, thumbnail, rating }, ref) => {
    return (
        <div className="group relative h-[250px] border-[1.5px] border-solid border-transparent rounded-4xl overflow-hidden transition-colors duration-300" ref={ref} 
        data-id={id} 
        data-category={category.toLowerCase()}
        >
            <div className="w-full h-full">
                <img src={thumbnail} alt={title} />
            </div>
            <div className="absolute bottom-0 inset-x-0 h-24 p-2 m-2 bg-white border-[1.5px] border-solid border-transparent rounded-3xl transition-colors duration-300 group-hover:border-gray-10">
                <a href="#" className="flex flex-col justify-between h-full" title={title}>
                    {/*Uni Title*/}
                    <div className="flex justify-between gap-4">
                        <p className="text-lg font-medium text-gray-10 whitespace-nowrap text-ellipsis overflow-hidden">{title}</p>
                        <div className="flex items-center gap-x-2">
                            <RiStarFill className="text-primary-50" size={20}/>
                            <p className="text-base font-semibold">{rating}</p>
                        </div>
                    </div>
                </a>
            </div>
        </div>
    );
});

export default Course;
