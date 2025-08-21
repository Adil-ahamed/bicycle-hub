import React from "react";

import { Box, Container, Grid, Typography } from "@mui/material";

function MoreThanCycle() {
  return (
    <Box py={3}>
      <Container maxWidth="xl" sx={{ px: 3 }}>
        <Typography
          sx={{
            fontSize: {
              xs: "1.5rem",
              sm: "2.5rem",
              md: "3rem",
            },
          }}
          variant="h2"
          gutterBottom
          className="lime-txt"
          fontWeight={600}
        >
          More Than Just a
          <br />
          Cycle Shop
        </Typography>

        <Grid container spacing={2} mt={{xs:4,sm:6,md:10}}>
          <Grid size={{ xs: 12, sm: 6, md: 5 }}>
            <Box py={{xs:1,sm:2,md:4}} px={{xs:1,sm:4,md:8}} className="dark-bg">
              <img
                src="/images/jus-shop-2.png"
                width={"100%"}
                height={"auto"}
              />

              <Typography my={2} variant="h6">
                Workshop & Repairs
              </Typography>
              <Typography
                my={2}
                variant="subtitle1"
                className="gray-txt manrope-txt-family"
                fontWeight={300}
              >
                Experts cycle maintenance, tune-ups, and full serving handled
                with care and precision. Our trained technicians ensure your
                ride stays smooth and safe whether it’s a quick fix or a full
                overhaul.
              </Typography>
              <button className="btn-contact">Contact Us</button>
            </Box>
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 3.5 }}>
            <Box py={0} px={{xs:1,sm:2,md:4}}>
              <img
                src="/images/jus-shop-1.png"
                width={"100%"}
                height={"auto"}
              />
              <Typography
                mt={7}
                variant="subtitle1"
                className="gray-txt manrope-txt-family"
                fontWeight={300}
              >
                From helmets and lights to baskets, bottle holders, and locks we
                offer a wide range of accessories to upgrade your cycling
                experience. Designed for safety, style, and function, our gear
                helps you ride smarter and safer.
              </Typography>
            </Box>
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 3.5 }}>
            <Box py={0} px={{xs:1,sm:2,md:4}}>
              <img src="/images/about-2.png" width={"100%"} height={"auto"} />

              <Typography
                mt={7}
                variant="subtitle1"
                className="gray-txt manrope-txt-family"
                fontWeight={300}
              >
                Join our cycling community for weekly group rides, training
                camps, and local events. Whether you’re a beginner or a seasoned
                rider, we create experiences that connect, inspire, and energize
                riders of all levels.
              </Typography>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}

export default MoreThanCycle;
