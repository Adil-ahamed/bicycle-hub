import React from "react";

import { Box, Container, Grid, Stack, Typography } from "@mui/material";

function BookingSection() {
  return (
    <Box py={{ xs: 2, sm: 3, md: 5 }}>
      {/* <Container maxWidth="lg"> */}
      {/* <Stack direction={{ xs: "row", sm: "row", md: "column" }}>
            <Box>
                <img src="/images/jus-shop-1.png" width={'100%'} height={'100%'}/>
            </Box>
            <Box>
                <img src="/images/jus-shop-1.png" width={'100%'} height={'100%'}/>
                </Box>
                </Stack> */}
      <Grid container spacing={0}>
        <Grid
          size={{ xs: 0, sm: 12, md: 6 }}
          sx={{
            display: { sm: "none", md: "none", lg: "block" },
          }}
        >
          <img src="/images/jus-shop-1.png" width={"100%"} />
        </Grid>

        <Grid
          size={{ xs: 12, sm: 12, md: 12, lg: 6 }}
          py={{ xs: 2, sm: 4, md: 8 }}
        >
          <Box sx={{ height: "100%", py: 3, px: 5 }} className="dark-bg">
            <Stack
              direction="column "
              justifyContent="center"
              height={"100%"}
              gap={2}
            >
              <Typography
                variant="h2"
                sx={{
                  fontSize: {
                    xs: "1.8rem",
                    sm: "2.5rem",
                    md: "4rem",
                  },
                }}
                fontWeight={"600"}
              >
                Effortless
                <br /> Booking for <br /> Your Next Ride
              </Typography>

              <Box sx={{ display: "flex", alignItems: "center", gap: 3 }}>
                <Typography variant="h6" fontWeight={500} className="gray-txt">
                  Exceptional Experience
                </Typography>
              </Box>

              <Grid container spacing={2}>
                <Grid size={{ xs: 12, sm: 12, md: 5 }}>
                  <button
                    style={{ padding: "1rem 2rem", fontSize: "1.1rem" }}
                    className="btn-contact"
                  >
                    Book Now
                  </button>
                </Grid>
                <Grid size={{ xs: 12, sm: 12, md: 6 }}>
                  <Typography variant="h6" fontWeight={"300"}>
                    Pick your date, choose your time, and enjoy Your Purchase
                  </Typography>
                </Grid>
              </Grid>
            </Stack>
          </Box>
        </Grid>
      </Grid>

      {/* </Container> */}
    </Box>
  );
}

export default BookingSection;
