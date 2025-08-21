import React from "react";

import { Container, Box, Stack, Typography, Grid } from "@mui/material";

const cardsData = [
  {
    number: "01",
    title: "Trusted",
    description:
      "Our customers rely on us for quality products, honest service, and consistent performance every ride, every time.",
  },
  {
    number: "02",
    title: "Affordable",
    description:
      "Premium cycles and services that don't break the bank. We believe cycling should be accessible to everyone.",
  },
  {
    number: "03",
    title: "Friendly",
    description:
      "From first time buyers to pro riders, our team is here to support, guide, and help with a smile.",
  },
];

function FeatureCards() {
  return (
    <Container maxWidth="lg">
      <Box my={8}>
        <Box
          sx={{
            px: { xs: 2, sm: 3, md: 6 },
            py: { xs: 2, sm: 3, md: 0 },
            my: 4,
            // alignItems: "center",
            width: "100%",
            minHeight: 250,
          }}
          className="lime-bg"
        >
          <Grid container spacing={3} minHeight={250} alignItems={"center"}>
            <Grid
              sx={{ position: "relative" }}
              size={{ xs: 12, sm: 12, md: 2 }}
            >
              <Box
                sx={{
                  position: "absolute",
                  width: "100%",
                  height: 30,
                  top: "70%",
                  left: 0,
                  background: "#b6d434;",
                }}
              />
              <Typography
                variant="h1"
                sx={{
                  fontSize: {
                    xs: "3rem",
                    sm: "5rem",
                    md: "6.5rem",
                  },
                }}
                fontWeight={400}
                className="light-gray-txt"
              >
                01
              </Typography>
            </Grid>
            <Grid size={{ xs: 12, sm: 12, md: 4 }}>
              <Typography
                variant="h2"
                sx={{
                  fontSize: {
                    xs: "2rem",
                    sm: "2.5rem",
                    md: "3.5rem",
                    lg: "4rem",
                  },
                }}
                fontWeight={600}
                className="light-gray-txt "
              >
                Trusted
              </Typography>
            </Grid>
            <Grid size={{ xs: 12, sm: 12, md: 6 }}>
              <Typography
                variant="h6"
                fontWeight={400}
                className="light-gray-txt manrope-txt-family"
              >
                Our customers rely on us for quality products, honest service,
                and consistent performance every ride, every time
              </Typography>
            </Grid>
          </Grid>
        </Box>
        <Box
          sx={{
            px: { xs: 2, sm: 3, md: 6 },
            py: { xs: 2, sm: 3, md: 0 },
            my: 4,
            // alignItems: "center",
            width: "100%",
            minHeight: 250,
          }}
          className="gray-bg"
        >
          <Grid container spacing={3} minHeight={250} alignItems={"center"}>
            <Grid
              sx={{ position: "relative" }}
              size={{ xs: 12, sm: 12, md: 2 }}
            >
              <Box
                sx={{
                  position: "absolute",
                  width: "100%",
                  height: 30,
                  top: "70%",
                  left: 0,
                  background: "#cdcdcd;",
                }}
              />
              <Typography
                variant="h1"
                sx={{
                  fontSize: {
                    xs: "3rem",
                    sm: "5rem",
                    md: "6.5rem",
                  },
                }}
                fontWeight={400}
                className="light-gray-txt"
              >
                02
              </Typography>
            </Grid>
            <Grid size={{ xs: 12, sm: 12, md: 4 }}>
              <Typography
                variant="h2"
                sx={{
                  fontSize: {
                    xs: "2rem",
                    sm: "2.5rem",
                    md: "3.5rem",
                    lg: "4rem",
                  },
                }}
                fontWeight={600}
                className="light-gray-txt "
              >
                Affordable
              </Typography>
            </Grid>
            <Grid size={{ xs: 12, sm: 12, md: 6 }}>
              <Typography
                variant="h6"
                fontWeight={400}
                className="light-gray-txt manrope-txt-family"
              >
                Premium cycles and services that don't break the bank. We
                believe cycling should be accessible to everyone.
              </Typography>
            </Grid>
          </Grid>
        </Box>
        <Box
          sx={{
            py: { xs: 2, sm: 3, md: 0 },
            px: { xs: 2, sm: 3, md: 6 },
            my: 4,
            // alignItems: "center",
            width: "100%",
            minHeight: 250,
          }}
          className="lime-bg"
        >
          <Grid container spacing={3} minHeight={250} alignItems={"center"}>
            <Grid
              sx={{ position: "relative" }}
              size={{ xs: 12, sm: 12, md: 2 }}
            >
              <Box
                sx={{
                  position: "absolute",
                  width: "100%",
                  height: 30,
                  top: "70%",
                  left: 0,
                  background: "#b6d434;",
                }}
              />
              <Typography
                variant="h1"
                sx={{
                  fontSize: {
                    xs: "3rem",
                    sm: "5rem",
                    md: "6.5rem",
                  },
                }}
                fontWeight={400}
                className="light-gray-txt"
              >
                03
              </Typography>
            </Grid>
            <Grid size={{ xs: 12, sm: 12, md: 4 }}>
              <Typography
                variant="h2"
                sx={{
                  fontSize: {
                    xs: "2rem",
                    sm: "2.5rem",
                    md: "3.5rem",
                    lg: "4rem",
                  },
                }}
                fontWeight={600}
                className="light-gray-txt "
              >
                Friendly
              </Typography>
            </Grid>
            <Grid size={{ xs: 12, sm: 12, md: 6 }}>
              <Typography
                variant="h6"
                fontWeight={400}
                className="light-gray-txt manrope-txt-family"
              >
                From first time buyers to pro riders, our team is here to
                support, guide, and help with a smile.
              </Typography>
            </Grid>
          </Grid>
        </Box>
      </Box>
    </Container>
  );
}

export default FeatureCards;
