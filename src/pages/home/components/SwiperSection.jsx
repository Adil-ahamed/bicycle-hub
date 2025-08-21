import React from "react";
import { Box } from "@mui/material";

const swiperItems = ["Hero", "Hercules", "BSA", "Cospro"];

function SwiperSection() {
  return (
    <Box my={5}>
      <Box className="dark-bg">
        <div className="swiper-container">
          <div className="swiper-wrapper">
            {swiperItems.map((item, index) => (
              <div key={index} className="swiper-item">
                <img src="/images/swiper-star.png" width={48} height={48} />
                {item}
              </div>
            ))}
            {/* Duplicate the items to enable the infinite loop */}
            {swiperItems.map((item, index) => (
              <div key={`duplicate-${index}`} className="swiper-item">
                <img src="/images/swiper-star.png" width={48} height={48} />
                {item}
              </div>
            ))}
          </div>
        </div>
      </Box>
    </Box>
  );
}

export default SwiperSection;   