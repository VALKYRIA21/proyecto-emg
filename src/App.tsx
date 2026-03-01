import {
  AboutSection,
  //ContactSection,
  FooterSection,
  HeaderSection,
  ServicesSection,
} from "./components";
import "./css/global.css";

function App() {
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
