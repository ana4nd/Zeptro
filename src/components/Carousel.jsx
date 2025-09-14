import React, { useContext, useEffect } from "react";
import { DataContext } from "../ContextApi/ContextApi";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import Category from "./Category";
import Loading from "../assets/Loading4.webm";

const Carousel = () => {
  const { fetchAllProducts, data } = useContext(DataContext);
  console.log(data);
  useEffect(() => {
    fetchAllProducts();
  }, []);

  var settings = {
    dots: false,
    autoplay: true,
    autoplaySpeed: 2000,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    pauseOnHover: false,
    pauseOnFocus: false,
  };

  return (
    <div>
      {data?.length ? (
        <Slider {...settings}>
          {data?.slice(0, 7)?.map((item, index) => (
            <div
              key={index}
              className="bg-gradient-to-r from-[#0f0c29] via-[#302b63] to-[#24243e]
                -z-10"
            >
              <div className="flex flex-col md:flex-row my-20 md:my-0 gap-10 justify-center h-[600px] items-center px-4">
                <div className="md:space-y-6 space-y-3">
                  <h3 className="text-red-500 font-semibold text-sm">
                    Powering Your World with the Best in Beauty
                  </h3>
                  <h4 className="md:text-4xl text-xl font-bold uppercase line-clamp-3 md:w-[500px] text-white">
                    {item.title}
                  </h4>
                  <p className="md:w-[500px] line-clamp-3 text-gray-400 pr-7">
                    {item.description}
                  </p>
                  <button className="bg-red-500 hover:bg-red-600 text-white font-semibold py-2 px-4 md:py-3 md:px-6 rounded-lg transition duration-300">
                    Shop Now
                  </button>
                </div>
                <div>
                  <img
                    src={item.images}
                    alt={item.title}
                    className="md:w-[400px] w-[300px] hover:scale-105 transition-all shadow-[20px] shadow-red-300 "
                  />
                </div>
              </div>
            </div>
          ))}
        </Slider>
      ) : (
        <div className="flex items-center justify-center h-[400px]">
          <video muted autoPlay loop>
            <source src={Loading} type="video/webm" />
          </video>
        </div>
      )}
      <Category />
    </div>
  );
};

export default Carousel;
