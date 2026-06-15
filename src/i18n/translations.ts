export type Locale = "en" | "be" | "pl" | "ru" | "fr" | "es" | "de";

export const locales: Locale[] = ["en", "be", "pl", "ru", "fr", "es", "de"];

export interface Translation {
  nav: {
    logo: string;
  };
  hero: {
    heading: string;
    subheading: string;
    cta: string;
  };
  network: {
    title: string;
    partnerItems: { title: string; text: string }[];
    orgs: { name: string; desc: string }[];
    statusActive: string;
    statusInactive: string;
  };
  solidarity: {
    cities: string[];
    poetry: string;
  };
  footer: {
    github: string;
    email: string;
  };
}

export const translations: Record<Locale, Translation> = {
  en: {
    nav: { logo: "FOUNDATION HRAMADA" },
    hero: {
      heading: "Building the Infrastructure of Solidarity",
      subheading: "We unite Belarusian progressive and social-democratic initiatives into a sustainable global network for mutual aid, resource sharing, and joint development.",
      cta: "Connect",
    },
    network: {
      title: "THE NETWORK",
      partnerItems: [
        { title: "Belarusian Organizational Partners", text: "A coalition of independent media, human rights organizations, and cultural initiatives united in advancing democratic values and civil society across borders." },
        { title: "Mutual Aid and Solidarity", text: "A distributed support framework enabling resource sharing, legal assistance, and grassroots funding between organizations across the network." },
        { title: "Shared Infrastructure", text: "Common digital tools, communication protocols, and knowledge repositories that lower barriers to entry and amplify collective impact." },
      ],
      orgs: [
        { name: "Maladaja Hramada", desc: "Youth civic movement building democratic engagement and community leadership across Belarus." },
        { name: "Future", desc: "Think tank developing policy research and strategic foresight for post-authoritarian transition." },
        { name: "Business by Queers", desc: "Entrepreneurial network fostering inclusive economic opportunities and LGBTQ+ business community." },
        { name: "Progressive Media", desc: "Independent media collective producing investigative journalism and cultural coverage." },
        { name: "Youth Hub", desc: "Community space coordinating workshops, cultural events, and youth-led initiatives." },
      ],
      statusActive: "active // connected",
      statusInactive: "inactive // private",
    },
    solidarity: {
      cities: ["Warsaw", "Brest", "Minsk", "Vitebsk", "Vilnius", "Lublin"],
      poetry: "*IF THE PATH BE BEAUTIFUL LET US NOT ASK WHERE IT LEADS",
    },
    footer: {
      github: "GitHub",
      email: "info",
    },
  },
  be: {
    nav: { logo: "FOUNDATION HRAMADA" },
    hero: {
      heading: "Будуем інфраструктуру салідарнасці",
      subheading: "Мы аб'ядноўваем беларускія прагрэсіўныя і сацыял-дэмакратычныя ініцыятывы ў ўстойлівую глабальную сетку для ўзаемадапамогі, абмену рэсурсамі і сумеснага развіцця.",
      cta: "Сувязь",
    },
    network: {
      title: "СЕТКА",
      partnerItems: [
        { title: "Беларускія арганізацыйныя партнёры", text: "Кааліцыя незалежных СМІ, праваабарончых арганізацый і культурных ініцыятыў, аб'яднаных у прасоўванні дэмакратычных каштоўнасцяў і грамадзянскай супольнасці праз межы." },
        { title: "Узаемадапамога і салідарнасць", text: "Размеркаваная структура падтрымкі, якая забяспечвае абмен рэсурсамі, юрыдычную дапамогу і грамадскае фінансаванне паміж арганізацыямі ў сетцы." },
        { title: "Агульная інфраструктура", text: "Агульныя лічбавыя інструменты, камунікацыйныя пратаколы і базы ведаў, якія зніжаюць бар'еры ўваходу і ўзмацняюць калектыўны ўплыў." },
      ],
      orgs: [
        { name: "Maladaja Hramada", desc: "Моладзевы грамадскі рух, які будуе дэмакратычны ўдзел і лідэрства ў грамадстве па ўсёй Беларусі." },
        { name: "Future", desc: "Аналітычны цэнтр, які распрацоўвае палітычныя даследаванні і стратэгічнае прадбачанне для пост-аўтарытарнага пераходу." },
        { name: "Business by Queers", desc: "Прадпрымальніцкая сетка, якая спрыяе інклюзіўным эканамічным магчымасцям і LGBTQ+ бізнес-супольнасці." },
        { name: "Progressive Media", desc: "Незалежны медыя-калектыў, які стварае журналісцкія расследаванні і культурныя рэпартажы." },
        { name: "Youth Hub", desc: "Грамадская прастора для каардынацыі майстар-класаў, культурных мерапрыемстваў і моладзевых ініцыятыў." },
      ],
      statusActive: "актыўны // звязаны",
      statusInactive: "неактыўны // прыватны",
    },
    solidarity: {
      cities: ["Варшава", "Брэст", "Мінск", "Віцебск", "Вільнюс", "Люблін"],
      poetry: "*КАЛІ ШЛЯХ ПРЫГОЖЫ НЕ СПЫТВАЙ КУДЫ ЁН ВЯДЗЕ",
    },
    footer: {
      github: "GitHub",
      email: "кантакты",
    },
  },
  pl: {
    nav: { logo: "FOUNDATION HRAMADA" },
    hero: {
      heading: "Budujemy infrastrukturę solidarności",
      subheading: "Łączymy białoruskie inicjatywy progresywne i socjaldemokratyczne w trwałą globalną sieć wzajemnej pomocy, wymiany zasobów i wspólnego rozwoju.",
      cta: "Kontakt",
    },
    network: {
      title: "SIEĆ",
      partnerItems: [
        { title: "Białoruscy partnerzy organizacyjni", text: "Koalicja niezależnych mediów, organizacji praw człowieka i inicjatyw kulturalnych zjednoczonych w promowaniu wartości demokratycznych i społeczeństwa obywatelskiego ponad granicami." },
        { title: "Wzajemna pomoc i solidarność", text: "Rozproszone ramy wsparcia umożliwiające dzielenie się zasobami, pomoc prawną i finansowanie oddolne między organizacjami w sieci." },
        { title: "Wspólna infrastruktura", text: "Wspólne narzędzia cyfrowe, protokoły komunikacyjne i repozytoria wiedzy, które obniżają bariery wejścia i wzmacniają zbiorowy wpływ." },
      ],
      orgs: [
        { name: "Maladaja Hramada", desc: "Młodzieżowy ruch obywatelski budujący zaangażowanie demokratyczne i przywództwo społeczne na Białorusi." },
        { name: "Future", desc: "Think tank opracowujący badania polityczne i prognozy strategiczne dla transformacji postautorytarnej." },
        { name: "Business by Queers", desc: "Sieć przedsiębiorczości wspierająca inkluzywne możliwości gospodarcze i społeczność LGBTQ+." },
        { name: "Progressive Media", desc: "Niezależny kolektyw medialny tworzący dziennikarstwo śledcze i relacje kulturalne." },
        { name: "Youth Hub", desc: "Przestrzeń społeczna koordynująca warsztaty, wydarzenia kulturalne i inicjatywy młodzieżowe." },
      ],
      statusActive: "aktywny // połączony",
      statusInactive: "nieaktywny // prywatny",
    },
    solidarity: {
      cities: ["Warszawa", "Brześć", "Mińsk", "Witebsk", "Wilno", "Lublin"],
      poetry: "*JEŚLI DROGA JEST PIĘKNA NIE PYTAJ DOKĄD PROWADZI",
    },
    footer: {
      github: "GitHub",
      email: "kontakt",
    },
  },
  ru: {
    nav: { logo: "FOUNDATION HRAMADA" },
    hero: {
      heading: "Строим инфраструктуру солидарности",
      subheading: "Мы объединяем беларусские прогрессивные и социал-демократические инициативы в устойчивую глобальную сеть для взаимопомощи, обмена ресурсами и совместного развития.",
      cta: "Связаться",
    },
    network: {
      title: "СЕТЬ",
      partnerItems: [
        { title: "Беларусские организационные партнёры", text: "Коалиция независимых СМИ, правозащитных организаций и культурных инициатив, объединённых в продвижении демократических ценностей и гражданского общества через границы." },
        { title: "Взаимопомощь и солидарность", text: "Распределённая структура поддержки, обеспечивающая обмен ресурсами, юридическую помощь и общественное финансирование между организациями в сети." },
        { title: "Общая инфраструктура", text: "Общие цифровые инструменты, коммуникационные протоколы и базы знаний, которые снижают барьеры входа и усиливают коллективное влияние." },
      ],
      orgs: [
        { name: "Maladaja Hramada", desc: "Молодёжное гражданское движение, строящее демократическое участие и лидерство в сообществе по всей Беларуси." },
        { name: "Future", desc: "Аналитический центр, разрабатывающий политические исследования и стратегическое прогнозирование для пост-авторитарного перехода." },
        { name: "Business by Queers", desc: "Предпринимательская сеть, способствующая инклюзивным экономическим возможностям и LGBTQ+ бизнес-сообществу." },
        { name: "Progressive Media", desc: "Независимый медиа-коллектив, создающий журналистские расследования и культурные репортажи." },
        { name: "Youth Hub", desc: "Общественное пространство для координации мастер-классов, культурных мероприятий и молодёжных инициатив." },
      ],
      statusActive: "активный // связан",
      statusInactive: "неактивный // частный",
    },
    solidarity: {
      cities: ["Варшава", "Брест", "Минск", "Витебск", "Вильнюс", "Люблин"],
      poetry: "*ЕСЛИ ПУТЬ ПРЕКРАСЕН НЕ СПРАШИВАЙ КУДА ОН ВЕДЁТ",
    },
    footer: {
      github: "GitHub",
      email: "контакты",
    },
  },
  fr: {
    nav: { logo: "FOUNDATION HRAMADA" },
    hero: {
      heading: "Construire l'infrastructure de la solidarité",
      subheading: "Nous unissons les initiatives progressistes et sociales-démocrates biélorusses dans un réseau mondial durable d'entraide, de partage des ressources et de développement commun.",
      cta: "Contact",
    },
    network: {
      title: "LE RÉSEAU",
      partnerItems: [
        { title: "Partenaires organisationnels biélorusses", text: "Une coalition de médias indépendants, d'organisations de droits humains et d'initiatives culturelles unis pour promouvoir les valeurs démocratiques et la société civile au-delà des frontières." },
        { title: "Entraide et solidarité", text: "Un cadre de soutien distribué permettant le partage de ressources, l'assistance juridique et le financement participatif entre les organisations du réseau." },
        { title: "Infrastructure partagée", text: "Des outils numériques communs, des protocoles de communication et des bases de connaissances qui abaissent les barrières à l'entrée et amplifient l'impact collectif." },
      ],
      orgs: [
        { name: "Maladaja Hramada", desc: "Mouvement civique de jeunesse construisant l'engagement démocratique et le leadership communautaire à travers la Biélorussie." },
        { name: "Future", desc: "Think tank développant la recherche politique et la prospective stratégique pour la transition post-autoritaire." },
        { name: "Business by Queers", desc: "Réseau entrepreneurial favorisant des opportunités économiques inclusives et la communauté d'affaires LGBTQ+." },
        { name: "Progressive Media", desc: "Collectif médiatique indépendant produisant du journalisme d'investigation et des reportages culturels." },
        { name: "Youth Hub", desc: "Espace communautaire coordonnant des ateliers, des événements culturels et des initiatives de jeunesse." },
      ],
      statusActive: "actif // connecté",
      statusInactive: "inactif // privé",
    },
    solidarity: {
      cities: ["Varsovie", "Brest", "Minsk", "Vitebsk", "Vilnius", "Lublin"],
      poetry: "*SI LE CHEMIN EST BEAU NE DEMANDE PAS OÙ IL MÈNE",
    },
    footer: {
      github: "GitHub",
      email: "contact",
    },
  },
  es: {
    nav: { logo: "FOUNDATION HRAMADA" },
    hero: {
      heading: "Construyendo la infraestructura de la solidaridad",
      subheading: "Unimos las iniciativas progresistas y socialdemócratas bielorrusas en una red global sostenible de ayuda mutua, intercambio de recursos y desarrollo conjunto.",
      cta: "Contacto",
    },
    network: {
      title: "LA RED",
      partnerItems: [
        { title: "Socios organizativos bielorrusos", text: "Una coalición de medios independientes, organizaciones de derechos humanos e iniciativas culturales unidas para promover los valores democráticos y la sociedad civil a través de las fronteras." },
        { title: "Ayuda mutua y solidaridad", text: "Un marco de apoyo distribuido que permite el intercambio de recursos, asistencia legal y financiación de base entre organizaciones en la red." },
        { title: "Infraestructura compartida", text: "Herramientas digitales comunes, protocolos de comunicación y repositorios de conocimiento que reducen las barreras de entrada y amplifican el impacto colectivo." },
      ],
      orgs: [
        { name: "Maladaja Hramada", desc: "Movimiento cívico juvenil que construye compromiso democrático y liderazgo comunitario en toda Bielorrusia." },
        { name: "Future", desc: "Think tank que desarrolla investigación política y previsión estratégica para la transición post-autoritaria." },
        { name: "Business by Queers", desc: "Red empresarial que fomenta oportunidades económicas inclusivas y la comunidad empresarial LGBTQ+." },
        { name: "Progressive Media", desc: "Colectivo mediático independiente que produce periodismo de investigación y cobertura cultural." },
        { name: "Youth Hub", desc: "Espacio comunitario que coordina talleres, eventos culturales e iniciativas juveniles." },
      ],
      statusActive: "activo // conectado",
      statusInactive: "inactivo // privado",
    },
    solidarity: {
      cities: ["Varsovia", "Brest", "Minsk", "Vitebsk", "Vilna", "Lublin"],
      poetry: "*SI EL CAMINO ES HERMOSO NO PREGUNTES A DÓNDE LLEVA",
    },
    footer: {
      github: "GitHub",
      email: "contacto",
    },
  },
  de: {
    nav: { logo: "FOUNDATION HRAMADA" },
    hero: {
      heading: "Die Infrastruktur der Solidarität aufbauen",
      subheading: "Wir vereinen belarussische progressive und sozialdemokratische Initiativen in einem nachhaltigen globalen Netzwerk für gegenseitige Hilfe, Ressourcenaustausch und gemeinsame Entwicklung.",
      cta: "Kontakt",
    },
    network: {
      title: "DAS NETZWERK",
      partnerItems: [
        { title: "Belarussische Organisationspartner", text: "Eine Koalition unabhängiger Medien, Menschenrechtsorganisationen und kultureller Initiativen, die gemeinsam demokratische Werte und Zivilgesellschaft über Grenzen hinweg fördern." },
        { title: "Gegenseitige Hilfe und Solidarität", text: "Ein verteiltes Unterstützungssystem, das Ressourcenaustausch, Rechtshilfe und Basisfinanzierung zwischen Organisationen im Netzwerk ermöglicht." },
        { title: "Gemeinsame Infrastruktur", text: "Gemeinsame digitale Werkzeuge, Kommunikationsprotokolle und Wissensdatenbanken, die Einstiegsbarrieren senken und die kollektive Wirkung verstärken." },
      ],
      orgs: [
        { name: "Maladaja Hramada", desc: "Jugendbürgerbewegung, die demokratisches Engagement und Führung in Gemeinden in ganz Belarus aufbaut." },
        { name: "Future", desc: "Denkfabrik, die politische Forschung und strategische Vorausschau für den post-autoritären Übergang entwickelt." },
        { name: "Business by Queers", desc: "Unternehmerisches Netzwerk, das inklusive wirtschaftliche Möglichkeiten und die LGBTQ+-Wirtschaftsgemeinschaft fördert." },
        { name: "Progressive Media", desc: "Unabhängiges Medienkollektiv, das investigativen Journalismus und Kulturberichterstattung produziert." },
        { name: "Youth Hub", desc: "Gemeinschaftsraum zur Koordination von Workshops, kulturellen Veranstaltungen und Jugendinitiativen." },
      ],
      statusActive: "aktiv // verbunden",
      statusInactive: "inaktiv // privat",
    },
    solidarity: {
      cities: ["Warschau", "Brest", "Minsk", "Witebsk", "Wilna", "Lublin"],
      poetry: "*WENN DER WEG SCHÖN IST FRAGE NICHT WOHIN ER FÜHRT",
    },
    footer: {
      github: "GitHub",
      email: "kontakt",
    },
  },
};
