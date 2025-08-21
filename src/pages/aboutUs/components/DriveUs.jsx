import React from "react";

import { Box, Container, Grid, Typography } from "@mui/material";

function DriveUs() {
  return (
    <Box py={{ xs: 2, sm: 3, md: 5 }} className="dark-bg">
      <Container maxWidth="lg">
        <Grid container spacing={2} alignItems={'center'}>
          <Grid size={{ xs: 12, sm: 12, md: 7 }}>
            <Box mb={{ xs: 3, sm: 4, md: 8 }}>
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
                What Drives Us
              </Typography>
            </Box>
            <Typography
              sx={{
                fontSize: {
                  xs: "1rem",
                  sm: "1.5rem",
                  md: "2rem",
                },
              }}
              variant="h2"
              mb={2}
              gutterBottom
              fontWeight={500}
            >
              Passion for Performance
            </Typography>
            <Typography
              sx={{
                fontSize: {
                  xs: "0.7rem",
                  sm: "0.9rem",
                  md: "1.3rem",
                },
              }}
              variant="h2"
              className="gray-txt"
              mb={2}
              gutterBottom
              fontWeight={200}
            >
              We treated every cycle like our own.
            </Typography>
            <Typography
              sx={{
                fontSize: {
                  xs: "1rem",
                  sm: "1.5rem",
                  md: "2rem",
                },
              }}
              variant="h2"
              mb={2}
              gutterBottom
              fontWeight={500}
            >
              Community First
            </Typography>
            <Typography
              sx={{
                fontSize: {
                  xs: "0.7rem",
                  sm: "0.9rem",
                  md: "1.3rem",
                },
              }}
              variant="h2"
              className="gray-txt"
              mb={2}
              gutterBottom
              fontWeight={200}
            >
              We ride together, grow together.
            </Typography>
            <Typography
              sx={{
                fontSize: {
                  xs: "1rem",
                  sm: "1.5rem",
                  md: "2rem",
                },
              }}
              variant="h2"
              mb={2}
              gutterBottom
              fontWeight={500}
            >
              Honest Service
            </Typography>
            <Typography
              sx={{
                fontSize: {
                  xs: "0.7rem",
                  sm: "0.9rem",
                  md: "1.3rem",
                },
              }}
              variant="h2"
              className="gray-txt"
              mb={2}
              gutterBottom
              fontWeight={200}
            >
              No shortcuts. Just skilled hands and solid work.
            </Typography>
          </Grid>
          <Grid size={{ xs: 12, sm: 12, md: 4 }}>
            <img src="/images/wide-1.png" width={'100%'}/>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}

export default DriveUs;
