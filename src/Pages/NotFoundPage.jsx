import HomeIcon from "@mui/icons-material/Home";
import SupportAgentIcon from "@mui/icons-material/SupportAgent";
import { Box, Button, Typography } from "@mui/material";
import { Link } from "react-router-dom";

const NotFoundPage = () => {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        px: 2,
        background:
          "linear-gradient(to bottom right, #f0fdfa, #ffffff, #eff6ff)",
      }}
    >
      <Box textAlign="center" maxWidth={600}>
        <Box mb={4}>
          <Link href="/" underline="none">
            <Box
              component="img"
              src="src\assets\epza-title-logo.png"
              alt="Epza logo"
              sx={{
                height: 60,
                mx: "auto",
                mb: 2,
                cursor: "pointer",
                transition: "transform 0.2s",
                "&:hover": { transform: "scale(1.05)" },
              }}
            />
          </Link>
        </Box>
        {/* 404 Number */}
        <Box sx={{ position: "relative", mb: 6 }}>
          <Typography
            variant="h1"
            sx={{
              fontSize: { xs: "6rem", md: "9rem" },
              fontWeight: "bold",
              opacity: 0.3,
              color: "#23408e",
              userSelect: "none",
            }}
          >
            404
          </Typography>
        </Box>

        {/* Message */}
        <Typography
          variant="h4"
          fontWeight="bold"
          color="text.primary"
          gutterBottom
        >
          Oops! The page you’re looking for doesn’t exist.
        </Typography>
        <Typography variant="body1" color="text.secondary" mb={4} mt={4}>
          It seems you’ve found a broken link or mistyped the address. But no
          worries — let’s get you back on track.
        </Typography>
        {/* Buttons */}
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", sm: "row" },
            gap: 2,
            justifyContent: "center",
            alignItems: "center",
            mb: 4,
            mt: 4,
          }}
        >
          <Button
            variant="contained"
            startIcon={<HomeIcon />}
            sx={{
              px: 4,
              py: 1.5,
              fontSize: "1rem",
              borderRadius: 2,
              background: "linear-gradient(to right, #23408e, #23408e)",
              "&:hover": {
                background: "linear-gradient(to right, #23408e, #23408e)",
                boxShadow: 6,
              },
            }}
          >
            Back to Home
          </Button>
          <Button
            variant="outlined"
            startIcon={<SupportAgentIcon />}
            sx={{
              px: 4,
              py: 1.5,
              fontSize: "1rem",
              borderRadius: 2,
              borderColor: "#23408e",
              color: "#23408e",
              "&:hover": {
                backgroundColor: "#f0fdfa",
                borderColor: "#23408e",
              },
            }}
          >
            Contact Support
          </Button>
        </Box>
      </Box>
    </Box>
  );
};

export default NotFoundPage;
