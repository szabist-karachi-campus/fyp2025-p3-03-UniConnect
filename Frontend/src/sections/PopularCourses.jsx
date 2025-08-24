import { useRef } from "react";
import { register } from "swiper/element/bundle";
import { courses } from "../constants";
import { Course, SectionHeader } from "../components";
import "swiper/css";
import { useEffect } from "react";

register();

const PopularCourses = () => {
  const sliderRef = useRef(null);
  const swiperParams = {
    spaceBetween: 16,
    grabCursor: true,
    breakpoints: {
      0: {
        slidesPerView: 1,
      },
      992: {
        slidesPerView: 2,
      },
      1200: {
        slidesPerView: 3,
      },
    },
  };

  useEffect(() => {
    sliderRef.current && Object.assign(sliderRef.current, swiperParams);
  }, []);

  return (
    <section id="popular">
      <div className="container">
        <div className="flex flex-col gap-y-4 my-20">
          <SectionHeader
            title="Explore the most Popular Universities"
            link="#"
          />
          <div className="flex flex-col gap-y-4">
            <swiper-container ref={sliderRef}>
              {courses.map((course) => {
                if (course.rating >= 4.8) {
                  return (
                    <swiper-slide key={course.id}>
                      <Course
                        id={course.id}
                        title={course.title}
                        category={course.category}
                        thumbnail={course.thumbnail}
                        rating={course.rating}
                      />
                    </swiper-slide>
                  );
                }
              })}
            </swiper-container>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PopularCourses;
