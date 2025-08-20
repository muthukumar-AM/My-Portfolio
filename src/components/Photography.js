import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Autoplay, Pagination, Navigation } from "swiper/modules";


const Photography=()=>{
    return(
        <>
        {/* Photography Section */}
<section
  id="photography"
  className="py-16 px-6 bg-gray-100 dark:bg-gray-900"
  data-aos="zoom-in"
>
  <h2 className="text-3xl font-semibold mb-8 text-center text-indigo-600 dark:text-indigo-400">
    My Photography
  </h2>

  <div className="max-w-5xl mx-auto">
    <Swiper
      modules={[Autoplay, Pagination, Navigation]}
      autoplay={{ delay: 2500, disableOnInteraction: false }}
      
      navigation={false}
      spaceBetween={20}
      slidesPerView={1}
      breakpoints={{
        640: { slidesPerView: 1 },
        768: { slidesPerView: 2 },
        1024: { slidesPerView: 3 },
      }}
      loop={true}
      className="rounded-lg"
    >
      {/* Replace with your photos */}
      <SwiperSlide>
        <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow">
          <img src="/photos/photo1.jpg" alt="Photography 1" className="rounded-lg mb-3" />
          <p className="text-gray-600 dark:text-gray-300">Nature Photography</p>
        </div>
      </SwiperSlide>

      <SwiperSlide>
        <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow">
          <img src="/photos/photo2.jpg" alt="Photography 2" className="rounded-lg mb-3" />
          <p className="text-gray-600 dark:text-gray-300">Street Photography</p>
        </div>
      </SwiperSlide>

      <SwiperSlide>
        <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow">
          <img src="/photos/photo3.jpg" alt="Photography 3" className="rounded-lg mb-3" />
          <p className="text-gray-600 dark:text-gray-300">Portraits</p>
        </div>
      </SwiperSlide>

      <SwiperSlide>
        <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow">
          <img src="/photos/photo4.jpg" alt="Photography 3" className="rounded-lg mb-3" />
          <p className="text-gray-600 dark:text-gray-300">Portraits</p>
        </div>
      </SwiperSlide>

      <SwiperSlide>
        <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow">
          <img src="/photos/photo5.jpg" alt="Photography 3" className="rounded-lg mb-3" />
          <p className="text-gray-600 dark:text-gray-300">Portraits</p>
        </div>
      </SwiperSlide>

      <SwiperSlide>
        <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow">
          <img src="/photos/photo6.jpg" alt="Photography 3" className="rounded-lg mb-3" />
          <p className="text-gray-600 dark:text-gray-300">Devotional</p>
        </div>
      </SwiperSlide>

      {/* Add more SwiperSlide as needed */}
    </Swiper>
  </div>
</section>

        </>
    )
}

export default Photography;