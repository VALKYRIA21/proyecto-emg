import React from "react";
import styled from "@emotion/styled";
import FacebookRoundedIcon from "@mui/icons-material/FacebookRounded";
import InstagramIcon from "@mui/icons-material/Instagram";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import CodeIcon from "@mui/icons-material/Code";
import BrushIcon from "@mui/icons-material/Brush";
// @ts-ignore
import "../css/footer.css";

/* Wrapper circular blanco para iconos de redes sociales */
const SocialIconWrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background-color: #ffffff;
  margin: 0 8px;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.68, -0.55, 0.27, 1.55);
  &:hover {
    transform: scale(1.15) translateY(-3px);
    box-shadow: 0 6px 15px rgba(0, 0, 0, 0.25);
  }
  @media (max-width: 768px) {
    width: 36px;
    height: 36px;
    margin: 0 6px;
  }
`;

/* Iconos verdes dentro del círculo blanco */
const StyledFacebookIcon = styled(FacebookRoundedIcon)`
  color: #07ae4d !important;
  font-size: 22px !important;
`;
const StyledInstagramIcon = styled(InstagramIcon)`
  color: #07ae4d !important;
  font-size: 22px !important;
`;
const StyledWhatsAppIcon = styled(WhatsAppIcon)`
  color: #07ae4d !important;
  font-size: 22px !important;
`;

export const FooterSection = () => {
  return (
    <footer className="footer">
      <div className="footer-top-row">
        <div className="footer-top-left">
          <img
            src={require("../assets/img/logo.webp")}
            alt="Logo"
            className="footer-logo"
          />
        </div>
        <div className="footer-top-center">
          <p className="footer-follow-text">SÍGUENOS EN NUESTRAS REDES!</p>
        </div>
        <div className="footer-top-right">
          <div className="social-icons">
            <SocialIconWrapper>
              <StyledFacebookIcon />
            </SocialIconWrapper>
            <SocialIconWrapper>
              <StyledInstagramIcon />
            </SocialIconWrapper>
            <SocialIconWrapper>
              <StyledWhatsAppIcon />
            </SocialIconWrapper>
          </div>
        </div>
      </div>

      <div className="footer-bottom-row">
        <div className="footer-bottom-col left-col">
          <BrushIcon className="small-icon" /> <span>araefe</span>
        </div>
        <div className="footer-bottom-col center-col">
          <p>Proyectos EMG © 2026. Todos los derechos reservados.</p>
        </div>
        <div className="footer-bottom-col right-col">
          <CodeIcon className="small-icon" /> <span>Fernando Berrio</span>
        </div>
      </div>
    </footer>
  );
};
