import React from "react";

import { Box, Container, Grid, Typography } from "@mui/material";
import FaqAccordion from "./FaqAccordion";

function FAQ() {
  return (
    <Box py={{ xs: 1, sm: 3, md: 5 }}>
      <Container>
        <Grid container spacing={2}>
          <Grid size={{ xs: 12 }}>
            <Typography
              gutterBottom
              variant="h5"
              sx={{
                fontSize: {
                  xs: "1.2rem",
                  sm: "1.6rem",
                  md: "2rem",
                },
              }}
              fontWeight={500}
              className="gray-txt"
            >
              FAQs
            </Typography>
          </Grid>
          <Grid size={{ xs: 12, sm: 12, md: 5, lg: 4 }}>
            <Typography
              variant="h2"
              sx={{
                fontSize: {
                  xs: "2rem",
                  sm: "3rem",
                  md: "4rem",
                },
              }}
              fontWeight={500}
              gutterBottom
            >
              Have Questions?
            </Typography>
            <Typography
              variant="h4"
              sx={{
                fontSize: {
                  xs: "1.2rem",
                  sm: "1.6rem",
                  md: "2rem",
                },
              }}
              fontWeight={500}
              gutterBottom
            >
              Still Got Questions?
            </Typography>
            <button
              style={{
                padding: "1rem 2rem",
                fontSize: "1.1rem",
                marginTop: "1.4rem",
              }}
              className="btn-contact"
            >
              Contact Us
            </button>
          </Grid>
          <Grid size={{ xs: 12, sm: 12, md: 7, lg: 8 }}>
            <FaqAccordion />
          </Grid>
        </Grid>
        <Box my={4}>
          <Typography fontWeight={600} variant="h2" gutterBottom>
            Get In Touch!
          </Typography>
          <Typography fontWeight={100} variant="subtitle1" gutterBottom>
            Have Question or need Assistance? We’re here to help!
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}

export default FAQ;
