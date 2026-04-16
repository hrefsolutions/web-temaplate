// PagesHeader.js

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import SwiperCore, { Navigation, Pagination, Parallax } from "swiper";
import "swiper/css";
import "swiper/css/navigation";
import removeSlashFromPagination from "../../common/removeSlashpagination";
import ShopSidebar from "../Shop-sidebar/shop-sidebar";
import { DEFAULT_SITE_CONFIG, fetchSiteConfig, normalizeSiteConfig } from "../../shared/site-config";
SwiperCore.use([Navigation, Pagination, Parallax]);

const PagesHeader = () => {
  const [load, setLoad] = React.useState(true);
  const [siteConfig, setSiteConfig] = React.useState(DEFAULT_SITE_CONFIG);
  React.useEffect(() => {
    removeSlashFromPagination();
    setTimeout(() => {
      setLoad(false);
    });
  }, []);

  React.useEffect(() => {
    const cachedConfig = window.localStorage.getItem("site_config");
    if (cachedConfig) {
      setSiteConfig(normalizeSiteConfig(JSON.parse(cachedConfig)));
    }
    fetchSiteConfig().then(setSiteConfig);
  }, []);

  const navigationPrevRef = React.useRef(null);
  const navigationNextRef = React.useRef(null);
  const paginationRef = React.useRef(null);

  return (
    <header id="arch-slider" className="slider arch-slider">
      <div
        className="swiper-container parallax-slider page-header-responsive"
       
      >
        {!load ? (
          <Swiper
            speed={1000}
            parallax={true}
            navigation={{
              prevEl: navigationPrevRef.current,
              nextEl: navigationNextRef.current,
            }}
            pagination={{
              clickable: true,
              el: paginationRef.current,
            }}
            onBeforeInit={(swiper) => {
              swiper.params.navigation.prevEl = navigationPrevRef.current;
              swiper.params.navigation.nextEl = navigationNextRef.current;
              swiper.params.pagination.el = paginationRef.current;
            }}
            onSwiper={(swiper) => {
              setTimeout(() => {
                for (var i = 0; i < swiper.slides.length; i++) {
                  swiper.slides[i].childNodes[0].setAttribute(
                    "data-swiper-parallax",
                    0.75 * swiper.width
                  );
                }

                swiper.params.navigation.prevEl = navigationPrevRef.current;
                swiper.params.navigation.nextEl = navigationNextRef.current;

                swiper.params.pagination.el = paginationRef.current;

                swiper.navigation.destroy();
                swiper.navigation.init();
                swiper.navigation.update();

                swiper.pagination.destroy();
                swiper.pagination.init();
                swiper.pagination.update();
              });
            }}
            className="swiper-wrapper"
            slidesPerView={1}
          >
            <SwiperSlide className="swiper-slide">
              <div
                className="bg-img valign"
                style={{ backgroundImage: `url(${siteConfig.homeBanner})` }}
                data-overlay-dark="1"
              >
               
              </div>
            </SwiperSlide>
          </Swiper>
        ) : null}
        <div className="sidebar-container">
          <ShopSidebar />
        </div>
      </div>
    </header>
  );
};

export default PagesHeader;
