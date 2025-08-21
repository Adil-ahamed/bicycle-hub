import React from "react";

import { Avatar, Box, Container, Grid, Stack, Typography } from "@mui/material";

function Testimonials() {
  return (
    <Box my={5} className="dark-bg">
      <Container>
        <Grid container spacing={{xs:1.5,sm:3,md:5}} px={3} py={8} alignItems={"center"}>
          <Grid size={{ xs: 12 }}>
            <Typography
              variant="h5"
              sx={{
                fontSize: {
                  xs: "1.2rem",
                  sm: "1.4rem",
                  md: "1.5rem",
                },
              }}
              fontWeight={500}
              className="gray-txt"
            >
              Testimonials
            </Typography>
          </Grid>
          <Grid size={{ xs: 12, sm: 12, md: 4 }}>
            <Typography
              variant="h2"
              gutterBottom
              sx={{
                fontSize: {
                  xs: "2rem",
                  sm: "2.5rem",
                  md: "3rem",
                },
              }}
              fontWeight={600}
              className="lime-txt"
            >
              What our
              <br /> Client Say
            </Typography>

            <Box>
              <img
                src="/images/wide-1.png"
                width={"100%"}
                height={250}
                style={{ objectFit: "cover" }}
              />
            </Box>
          </Grid>
          <Grid size={{ xs: 12, sm: 12, md: 8 }} alignItems={"center"}>
            <Stack
              direction={{ xs: "column", sm: "column", md: "row" }}
              justifyContent={{
                xs: "center",
                sm: "center",
                md: "space-around",
              }}
              gap={3}
            >
              <Box>
                <Typography
                  variant="h6"
                  component="blockquote"
                  fontWeight={500}
                  className="manrope-txt-family"
                  sx={{ mb: 2 }}
                >
                  “ The service is top-notch and the staff truly know bikes.”
                </Typography>
                <Stack direction="row" alignItems="center" gap={3}>
                  <Box
                    sx={{
                      width: 48,
                      height: 48,
                      bgcolor: "grey.700",
                      borderRadius: "50%",
                    }}
                  />
                  <Box>
                    <Typography variant="h6">Aarav Nair</Typography>
                    <Typography variant="body1" fontWeight={300} className="gray-txt">
                      Malappuram
                    </Typography>
                  </Box>
                </Stack>
              </Box>
              <Box>
                <Typography
                  variant="h6"
                  component="blockquote"
                  fontWeight={500}
                  className="manrope-txt-family"
                  sx={{ mb: 2 }}
                >
                  “ Love the vibe and the bikes are awesome. Highly
                  recommended.”
                </Typography>
                <Stack direction="row" alignItems="center" gap={3}>
                  <Box
                    sx={{
                      width: 48,
                      height: 48,
                      bgcolor: "grey.700",
                      borderRadius: "50%",
                    }}
                  />
                  <Box>
                    <Typography variant="h6">Rohan D</Typography>
                    <Typography variant="body1" fontWeight={300} className="gray-txt">
                      Calicut
                    </Typography>
                  </Box>
                </Stack>
              </Box>
            </Stack>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}

export default Testimonials;
