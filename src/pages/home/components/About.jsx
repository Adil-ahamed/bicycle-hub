import React from "react";

import { Container, Grid, Stack, Typography, Box } from "@mui/material";

function About() {
  return (
    <Box className="gray-bg">
      <Container maxWidth="lg">
        <Grid container spacing={2} px={1} py={{ xs: 2, sm: 4, md: 10 }}>
          <Grid size={{ xs: 12 }} px={{ xs: 0, sm: 0, md: 3 }}>
            <Typography variant="h5" fontWeight={500} className="gray-txt">
              About us
            </Typography>
          </Grid>
          <Grid size={{ xs: 0, sm: 0, md: 3 }} />

          <Grid size={{ xs: 12, sm: 12, md: 9 }}>
            <Typography
              variant="h4"
              fontSize={{ xs: 20, sm: 30, md: 40 }}
              className="gray-txt manrope-txt-family"
              fontWeight={{ xs: 400, sm: 400, md: 500 }}
              sx={{ lineHeight: 1.4 }}
            >
              <span className="black-txt">
                {" "}
                We offer a complete cycle experience{" "}
              </span>{" "}
              for casual riders, commuters, and enthusiasts alike. Whether it’s
              a new ride or a quick tune-up,
              <span className="black-txt">
                {" "}
                123 Cycle Hub delivers quality with every spin.
              </span>
            </Typography>

            <Stack direction="row" gap={4} mt={4}>
              <Grid container spacing={2}>
                <Grid size={{ xs: 6 }}>
                  <img src="/images/about-1.png" style={{ width: "100%" }} />
                </Grid>
                <Grid size={{ xs: 6 }}>
                  <img src="/images/about-2.png" style={{ width: "100%" }} />
                </Grid>
              </Grid>
            </Stack>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}

export default About;
