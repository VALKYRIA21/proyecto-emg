import {
  AboutSection,
  //ContactSection,
  FooterSection,
  HeaderSection,
  ServicesSection,
} from "./components";
import "./css/global.css";

import { useScrollReveal } from "./hooks/useScrollReveal";

function App() {
  useScrollReveal();
  return (
    <>
      <HeaderSection />
      <ServicesSection />
      <div className="bottom-gradient-wrapper">
        <AboutSection />
        {/* <ContactSection /> */}
        <FooterSection />
      </div>
    </>
  );
}

export default App;
