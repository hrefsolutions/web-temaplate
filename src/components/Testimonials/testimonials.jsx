import React, { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import SwiperCore, { Pagination, Parallax } from "swiper";
import testimonials from "../../data/testimonials.json";

import "swiper/css";
import "swiper/css/pagination";
SwiperCore.use([Pagination, Parallax]);

const Testimonials = () => {
  const [load, setLoad] = useState(false);
  useEffect(() => {
    setLoad(true);
  }, [load]);
  const paginationRef = React.useRef(null);
  return (
    <section className="section-padding app-testim bg-gray pb-0">
      <div className="container">
        <div className="row">
          <div className="col-lg-12 pb-50">
            <h3 className="h3-ubicacion">Experiencias con Template Hospedajes</h3>
          </div>
          <div className="col-12">
            <div className="swiper-container">
              {load ? (
                <Swiper
                  slidesPerView={3}
                  spaceBetween={30}
                  speed={1000}
                  loop={true}
                  pagination={{
                    clickable: true,
                    el: paginationRef.current,
                  }}
                  className="swiper-wrapper"
                  breakpoints={{
                    320: {
                      slidesPerView: 1,
                      spaceBetween: 0,
                    },
                    640: {
                      slidesPerView: 1,
                      spaceBetween: 0,
                    },
                    767: {
                      slidesPerView: 2,
                      centeredSlides: false,
                    },
                    991: {
                      slidesPerView: 3,
                    },
                  }}
                >
                  {testimonials?.map((t, index) => (
                    <SwiperSlide
                      key={`${t.nombre}-${index}`}
                      className="swiper-slide"
                    >
                      <div className="item">
                        <div className="cont pb-10">
                          <div className="avatar-container">
                            <img
                              src="/img/iconos/avatar.png"
                              alt="Avatar"
                              className="avatar"
                            />
                          </div>
                          <div className="info">
                            <h6>{t.nombre}</h6>
                            <p style={{ fontSize: "10px" }}>
                              {" "}
                              <img
                                src="/img/iconos/argentina.png"
                                alt="bandera argentina"
                                style={{ width: "16px" }}
                              />{" "}
                              Argentina
                            </p>
                          </div>
                        </div>
                        <div className="text">
                          <p>{t.review}</p>
                        </div>
                      </div>
                    </SwiperSlide>
                  ))}
                </Swiper>
              ) : (
                ""
              )}
              <div ref={paginationRef} className="swiper-pagination"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
