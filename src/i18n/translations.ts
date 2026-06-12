export type Locale = "en" | "be" | "pl" | "ru" | "fr" | "es" | "de";

export const locales: Locale[] = ["en", "be", "pl", "ru", "fr", "es", "de"];

export interface Translation {
  nav: {
    logo: string;
    lang: string;
  };
  hero: {
    heading: string;
    subheading: string;
    cta: string;
  };
}

export const translations: Record<Locale, Translation> = {
  en: {
    nav: { logo: "FOUNDATION HRAMADA", lang: "En / By" },
    hero: {
      heading: "Building the Infrastructure of Solidarity",
      subheading:
        "We unite Belarusian progressive and social-democratic initiatives into a sustainable global network for mutual aid, resource sharing, and joint development.",
      cta: "Join the Network",
    },
  },
  be: {
    nav: { logo: "FOUNDATION HRAMADA", lang: "En / By" },
    hero: {
      heading: "Будуем інфраструктуру салідарнасці",
      subheading:
        "Мы аб'ядноўваем беларускія прагрэсіўныя і сацыял-дэмакратычныя ініцыятывы ў ўстойлівую глабальную сетку для ўзаемадапамогі, абмену рэсурсамі і сумеснага развіцця.",
      cta: "Далучыцца да сеткі",
    },
  },
  pl: {
    nav: { logo: "FOUNDATION HRAMADA", lang: "En / By" },
    hero: {
      heading: "Budujemy infrastrukturę solidarności",
      subheading:
        "Łączymy białoruskie inicjatywy progresywne i socjaldemokratyczne w trwałą globalną sieć wzajemnej pomocy, wymiany zasobów i wspólnego rozwoju.",
      cta: "Dołącz do sieci",
    },
  },
  ru: {
    nav: { logo: "FOUNDATION HRAMADA", lang: "En / By" },
    hero: {
      heading: "Строим инфраструктуру солидарности",
      subheading:
        "Мы объединяем беларусские прогрессивные и социал-демократические инициативы в устойчивую глобальную сеть для взаимопомощи, обмена ресурсами и совместного развития.",
      cta: "Присоединиться к сети",
    },
  },
  fr: {
    nav: { logo: "FOUNDATION HRAMADA", lang: "En / By" },
    hero: {
      heading: "Construire l'infrastructure de la solidarité",
      subheading:
        "Nous unissons les initiatives progressistes et sociales-démocrates biélorusses dans un réseau mondial durable d'entraide, de partage des ressources et de développement commun.",
      cta: "Rejoindre le réseau",
    },
  },
  es: {
    nav: { logo: "FOUNDATION HRAMADA", lang: "En / By" },
    hero: {
      heading: "Construyendo la infraestructura de la solidaridad",
      subheading:
        "Unimos las iniciativas progresistas y socialdemócratas bielorrusas en una red global sostenible de ayuda mutua, intercambio de recursos y desarrollo conjunto.",
      cta: "Únete a la red",
    },
  },
  de: {
    nav: { logo: "FOUNDATION HRAMADA", lang: "En / By" },
    hero: {
      heading: "Die Infrastruktur der Solidarität aufbauen",
      subheading:
        "Wir vereinen belarussische progressive und sozialdemokratische Initiativen in einem nachhaltigen globalen Netzwerk für gegenseitige Hilfe, Ressourcenaustausch und gemeinsame Entwicklung.",
      cta: "Dem Netzwerk beitreten",
    },
  },
};
