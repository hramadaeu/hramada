import { I18nProvider } from "../i18n";
import SystemPageWrapper from "./SystemPageWrapper";
import HeroSection from "./HeroSection";

export default function App() {
  return (
    <SystemPageWrapper>
      <I18nProvider>
        <HeroSection />
      </I18nProvider>
    </SystemPageWrapper>
  );
}
