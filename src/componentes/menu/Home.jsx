import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

const Home = () => {
    return (
        <div className="container mt-10">
            <Swiper
                spaceBetween={50}
                slidesPerView={1}
            >
                <SwiperSlide>
                    <div className="bg-orange-400 text-white p-10 text-center text-2xl">
                        Slide 1
                    </div>
                </SwiperSlide>

                <SwiperSlide>
                    <div className="bg-orange-500 text-white p-10 text-center text-2xl">
                        Slide 2
                    </div>
                </SwiperSlide>

                <SwiperSlide>
                    <div className="bg-orange-600 text-white p-10 text-center text-2xl">
                        Slide 3
                    </div>
                </SwiperSlide>
            </Swiper>
        </div>
    );
};

export default Home;