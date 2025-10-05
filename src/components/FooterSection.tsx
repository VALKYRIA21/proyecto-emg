import * as React from "react";
import { styled, createTheme, ThemeProvider } from "@mui/material/styles";
import FacebookRoundedIcon from "@mui/icons-material/FacebookRounded";
import InstagramIcon from "@mui/icons-material/Instagram";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import CodeIcon from "@mui/icons-material/Code";
import BrushIcon from "@mui/icons-material/Brush";
// @ts-ignore
import "../css/footer.css";

const customTheme = createTheme({
  palette: {
    secondary: {
      main: "#a5e5c0",
    },
  },
  breakpoints: {
    values: {
      xs: 0,
      sm: 600,
      md: 900,
      lg: 1200,
      xl: 1536,
    },
  },
});

const StyledFacebookIcon = styled(FacebookRoundedIcon)`
  ${({ theme }) => `
  cursor: pointer;
  color: white;
  font-size: 40px;
  transition: ${theme.transitions.create(["color", "transform"], {
    duration: theme.transitions.duration.standard,
  })};
  &:hover {
    color: ${theme.palette.secondary.main};
    transform: scale(1.3);
  }

  ${theme.breakpoints.up("sm")} {
    font-size: 45px;
  }

  ${theme.breakpoints.up("md")} {
    font-size: 50px;
  }
  `}
`;

const StyledInstagramIcon = styled(InstagramIcon)`
  ${({ theme }) => `
  cursor: pointer;
  color: white;
  font-size: 40px;
  transition: ${theme.transitions.create(["color", "transform"], {
    duration: theme.transitions.duration.standard,
  })};
  &:hover {
    color: ${theme.palette.secondary.main};
    transform: scale(1.3);
  }

  ${theme.breakpoints.up("sm")} {
    font-size: 45px;
  }

  ${theme.breakpoints.up("md")} {
    font-size: 50px;
  }
  `}
`;

const StyledWhatsAppIcon = styled(WhatsAppIcon)`
  ${({ theme }) => `
  cursor: pointer;
  color: white;
  font-size: 40px;
  transition: ${theme.transitions.create(["color", "transform"], {
    duration: theme.transitions.duration.standard,
  })};
  &:hover {
    color: ${theme.palette.secondary.main};
    transform: scale(1.3);
  }

  ${theme.breakpoints.up("sm")} {
    font-size: 45px;
  }

  ${theme.breakpoints.up("md")} {
    font-size: 50px;
  }
  `}
`;

export const FooterSection = () => {
  return (
    <ThemeProvider theme={customTheme}>
      <footer className="footer">
        <div className="footer-container">
          <div className="footer-column footer-logo-column">
            <img
              src={require("../assets/img/logo.webp")}
              alt="Logo"
              className="footer-logo"
            />
          </div>
          <div className="footer-column footer-text-column">
            <p className="footer-follow-text">SÍGUENOS EN NUESTRAS REDES!</p>
          </div>
          <div className="footer-column footer-icons-column">
            <div className="social-icons">
              <a
                href="/"
                aria-label="Facebook"
              >
                <StyledFacebookIcon />
              </a>
              <a
                href="/"
                aria-label="Instagram"
              >
                <StyledInstagramIcon />
              </a>
              <a
                href="/"
                aria-label="WhatsApp"
              >
                <StyledWhatsAppIcon />
              </a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <div className="credit-section">
            <div className="credit-item">
              <div className="credit-icons">
                <BrushIcon className="credit-icon" />
              </div>
              <p>
                <span>
                  <a
                    href="https://www.behance.net/araefe"
                    className="link-social"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    araefe
                  </a>
                </span>
              </p>
            </div>
            <div className="credit-item">
              <div className="credit-icons">
                <CodeIcon className="credit-icon" />
              </div>
              <p>
                <span>
                  <a
                    href="https://github.com/VALKYRIA21"
                    className="link-social"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Fernando Berrio
                  </a>
                </span>
              </p>
            </div>
          </div>
          <p className="footer-copyright">
            Proyectos EMC© 2025. Todos los derechos reservados.
          </p>
        </div>
      </footer>
    </ThemeProvider>
  );
};
