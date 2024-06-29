import * as React from "react";
import { styled, createTheme, ThemeProvider } from "@mui/material/styles";
import FacebookRoundedIcon from "@mui/icons-material/FacebookRounded";
import InstagramIcon from "@mui/icons-material/Instagram";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import CodeIcon from "@mui/icons-material/Code";
import BrushIcon from "@mui/icons-material/Brush";
import "../css/footer.css";

const customTheme = createTheme({
  palette: {
    secondary: {
      main: "#a5e5c0", // Color secundario para el hover
    },
  },
});

const StyledFacebookIcon = styled(FacebookRoundedIcon)`
  ${({ theme }) => `
  cursor: pointer;
  color: white;
  font-size: 50px;
  transition: ${theme.transitions.create(["color", "transform"], {
    duration: theme.transitions.duration.standard,
  })};
  &:hover {
    color: ${theme.palette.secondary.main};
    transform: scale(1.3);
  }
  `}
`;

const StyledInstagramIcon = styled(InstagramIcon)`
  ${({ theme }) => `
  cursor: pointer;
  color: white;
  font-size: 50px;
  transition: ${theme.transitions.create(["color", "transform"], {
    duration: theme.transitions.duration.standard,
  })};
  &:hover {
    color: ${theme.palette.secondary.main};
    transform: scale(1.3);
  }
  `}
`;

const StyledWhatsAppIcon = styled(WhatsAppIcon)`
  ${({ theme }) => `
  cursor: pointer;
  color: white;
  font-size: 50px;
  transition: ${theme.transitions.create(["color", "transform"], {
    duration: theme.transitions.duration.standard,
  })};
  &:hover {
    color: ${theme.palette.secondary.main};
    transform: scale(1.3);
  }
  `}
`;

export const FooterSection = () => {
  return (
    <ThemeProvider theme={customTheme}>
      <footer className="footer">
        <div className="footer-container">
          <div className="footer-column">
            <img
              src={require("../assets/img/logo.webp")}
              alt="Logo"
              className="footer-logo"
            />
          </div>
          <div className="footer-column">
            <p>SÍGUENOS EN NUESTRAS REDES!</p>
          </div>
          <div className="footer-column">
            <div className="social-icons">
              <a href="/">
                <StyledFacebookIcon />
              </a>
              <a href="/">
                <StyledInstagramIcon />
              </a>
              <a href="/">
                <StyledWhatsAppIcon />
              </a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <div className="credit-section">
            <div className="credit-item">
              <div className="credit-icons">
                <BrushIcon sx={{ fontSize: 50 }} />
              </div>
              <p>
                <span>
                  <a
                    href="https://www.behance.net/araefe"
                    className="link-social"
                  >
                    araefe
                  </a>
                </span>
              </p>
            </div>
            <div className="credit-item">
              <div className="credit-icons">
                <CodeIcon sx={{ fontSize: 50 }} />
              </div>
              <p>
                <span>
                  <a
                    href="https://github.com/VALKYRIA21"
                    className="link-social"
                  >
                    Fernando Berrio
                  </a>
                </span>
              </p>
            </div>
          </div>
          <p>Proyectos EMC© 2024. Todos los derechos reservados.</p>
        </div>
      </footer>
    </ThemeProvider>
  );
};
