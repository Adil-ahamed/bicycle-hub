import React from "react";
import { Typography, Box, Container, Grid, Stack, IconButton } from "@mui/material";
import Header from "../../../layout/Header";
import { Icon } from "@iconify/react";

function Hero() {
  return (
    <>
      <Container maxWidth="lg">
        <Header />
        <Box
          sx={{
            background: "url(/images/hero-bg.png)",
            backgroundPosition: "center",
            position: "relative",

            height: "100vh",
            overflow: "hidden",
            backgroundRepeat: "no-repeat",
          }}
        >
          <Grid
            container
            spacing={0}
            height={"100%"}
            alignItems={"end"}
            sx={{ pb: { xs: 2, sm: 4, md: 8 } }}
          >
            <Grid size={{ xs: 0, sm: 0, md: 5.5 }} />
            <Grid size={{ xs: 12, sm: 12, md: 5.6 }}>
              <Typography
                gutterBottom
                variant="h2"
                fontWeight={700}
                sx={{ fontSize: { xs: 36, sm: 36, md: 52, lg: 60 } }}
                className="lime-txt"
              >
                Ride into a New
                <br />
                Adventure
              </Typography>
              <Typography
                gutterBottom
                variant="h2"
                fontWeight={500}
                sx={{ fontSize: { xs: 16, sm: 16, md: 24 } }}
                className="manrope-txt-family"
              >
                We offer a great cycling experience for all ages with quality
                bikes, expert servicing, and hassle free booking
              </Typography>
              <Stack mt={3} direction='row' gap={2}>
                <button className="btn-contact">WhatsApp Us</button>

                 <IconButton sx={{ width: 40 }} className="social-links">
                  <Icon
                    icon="fa7-brands:instagram"
                    style={{ color: "black" }}
                  />
                </IconButton>
                <IconButton sx={{ width: 40 }} className="social-links">
                  <Icon
                    icon="fa7-brands:x-twitter"
                    style={{ color: "black" }}
                  />
                </IconButton>
                <IconButton sx={{ width: 40 }} className="social-links">
                  <Icon
                    icon="fa7-brands:facebook-f"
                    style={{ color: "black" }}
                  />
                </IconButton>
              </Stack>
            </Grid>
          </Grid>
        </Box>
      </Container>

      <Box className="dark-bg" sx={{ py: 3 }}>
        <Container maxWidth="lg">
          <Grid container spacing={2} alignItems="center">
            <Grid size={{ xs: 12, sm: 6, md: 7 }}>
              <Typography variant="h5" fontWeight="bold">
                Build for Riders.
              </Typography>
              <Typography variant="h5" fontWeight="bold">
                Trusted by the Community.
              </Typography>
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 5 }}>
              <Typography variant="subtitle1" className="manrope-txt-family">
                From first time riders to daily commuters, 123 bicycle hubs your
                go to destination for quality cycles, expert repairs, and a
                cycling lifestyle that moves with you
              </Typography>
            </Grid>
          </Grid>
        </Container>
      </Box>
    </>
  );
}

export default Hero;
