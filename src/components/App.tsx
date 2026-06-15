import { I18nProvider } from "../i18n";
import SystemPageWrapper from "./SystemPageWrapper";
import HeroSection from "./HeroSection";
import NetworkSection from "./NetworkSection";
import Footer from "./Footer";

export default function App() {
  return (
    <SystemPageWrapper>
      <I18nProvider>
        <HeroSection />
        <NetworkSection />
        <Footer />
      </I18nProvider>
    </SystemPageWrapper>
  );
}
