export type Language = 'en' | 'zu';

export interface TranslationDictionary {
  langLabel: string;
  nav: {
    about: string;
    whatWeDo: string;
    getInvolved: string;
    news: string;
    contact: string;
    joinUs: string;
    donate: string;
    home: string;
  };
  hero: {
    kicker: string;
    headline: string;
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
    locationLabel: string;
    founderBadge: string;
  };
  home: {
    welcomeEyebrow: string;
    welcomeTitle: string;
    welcomeBody: string;
    readFounderLetter: string;
    pillarsEyebrow: string;
    pillarsTitle: string;
    pillarsIntro: string;
    viewAllWork: string;
    parentsEyebrow: string;
    parentsTitle: string;
    parentsQuote: string;
    parentsBody: string;
    registerYoungPerson: string;
    involvedEyebrow: string;
    involvedTitle: string;
    involvedIntro: string;
    contactStripTitle: string;
    contactStripSubtitle: string;
  };
  pillars: {
    safeSpaces: {
      title: string;
      shortDesc: string;
      fullDesc: string;
    };
    school: {
      title: string;
      shortDesc: string;
      fullDesc: string;
    };
    skills: {
      title: string;
      shortDesc: string;
      fullDesc: string;
    };
    leadership: {
      title: string;
      shortDesc: string;
      fullDesc: string;
    };
  };
  involvementCards: {
    parents: { title: string; desc: string; cta: string };
    volunteers: { title: string; desc: string; cta: string };
    partners: { title: string; desc: string; cta: string };
    donors: { title: string; desc: string; cta: string };
  };
  common: {
    whatsappChat: string;
    callUs: string;
    emailUs: string;
    openMap: string;
    skipToContent: string;
    menuOpen: string;
    menuClose: string;
    zuluNotice: string;
  };
  footer: {
    tagline: string;
    quickLinks: string;
    safeguardingLinks: string;
    privacyPolicy: string;
    childSafeguarding: string;
    rightsNote: string;
  };
}

export const translations: Record<Language, TranslationDictionary> = {
  en: {
    langLabel: 'English',
    nav: {
      home: 'Home',
      about: 'About',
      whatWeDo: 'What We Do',
      getInvolved: 'Get Involved',
      news: 'Updates',
      contact: 'Contact',
      joinUs: 'Join Us',
      donate: 'Support Our Youth',
    },
    hero: {
      kicker: 'Umlazi, U Section · Durban, KwaZulu-Natal',
      headline: 'Guiding, protecting, and building our youth together.',
      subheadline:
        'A community-led non-profit founded by Miss NY Shabalala to keep young people safe from drugs, crime, and bad influences while building discipline, respect, confidence, and practical skills.',
      primaryCta: 'Join Us',
      secondaryCta: 'Support Our Youth',
      locationLabel: 'Serving families in Umlazi U Section & surrounding Durban communities',
      founderBadge: 'Founder & Chairman: Miss NY Shabalala',
    },
    home: {
      welcomeEyebrow: 'From Our Founder',
      welcomeTitle: '“I stand before you not as a stranger, but as your sister, your daughter, and a mother of this community.”',
      welcomeBody:
        'Black Youth Empowerment was started out of deep love for our young people—seeing their pain, their talent, and their potential. Our intention is pure and good: to give our children a better future.',
      readFounderLetter: 'Read the full founder message',
      pillarsEyebrow: 'Our Focus',
      pillarsTitle: 'How we walk beside young people',
      pillarsIntro:
        'Everything we do rests on listening first, guiding with love rather than punishment, and opening doors to learning and work.',
      viewAllWork: 'Explore what we do',
      parentsEyebrow: 'A Message to Parents & Guardians',
      parentsTitle: 'Trust us with your children. We will protect them like our own.',
      parentsQuote: '“We will guide them with love, not punishment. We will listen to them and walk with them.”',
      parentsBody:
        'Raising young people takes a whole community. Parents and guardians are always welcome to speak with us directly, ask questions, and walk alongside their children every step of the way.',
      registerYoungPerson: 'Register a young person',
      involvedEyebrow: 'Stand With Umlazi Youth',
      involvedTitle: 'Every neighbour, parent, and partner has a place here',
      involvedIntro:
        'Whether you are a parent looking for safe mentorship, a neighbour willing to give your time, a school or church wanting to partner, or a donor helping sustain this work—welcome.',
      contactStripTitle: 'Reach Miss NY Shabalala Directly',
      contactStripSubtitle: 'Have a question as a parent, neighbour, or potential partner? Call, email, or message on WhatsApp.',
    },
    pillars: {
      safeSpaces: {
        title: 'Safe Spaces & Mentorship',
        shortDesc: 'Keeping young people safe from drugs, crime, and bad influences through steady, loving guidance.',
        fullDesc:
          'We create an encouraging space where young people are heard, protected like our own children, and guided away from drugs, crime, and harmful peer pressure—with love, never punishment.',
      },
      school: {
        title: 'Staying in School',
        shortDesc: 'Encouraging discipline, confidence, and commitment so learners stay focused on their education.',
        fullDesc:
          'Education opens doors. We walk alongside learners and their families to nurture self-discipline, mutual respect, and the everyday confidence needed to remain in school and keep striving.',
      },
      skills: {
        title: 'Skills & Jobs',
        shortDesc: 'Building practical life and work skills that help young people find employment and stand on their own.',
        fullDesc:
          'We focus on teaching practical skills, personal responsibility, and readiness for the workplace so young people can seek honest jobs and build their own future.',
      },
      leadership: {
        title: 'Leadership',
        shortDesc: 'Nurturing young people to rise from setbacks, take responsibility, and lead positively in their community.',
        fullDesc:
          'True to our motto—we fall, we rise, and we move stronger and wiser together—we help youth see their own worth so they can become positive role models and leaders in Umlazi and beyond.',
      },
    },
    involvementCards: {
      parents: {
        title: 'Parents & Youth',
        desc: 'Register interest for a young person to join our community guidance and mentorship.',
        cta: 'Register Interest',
      },
      volunteers: {
        title: 'Volunteers',
        desc: 'Share your time, care, or practical skills with youth in Umlazi U Section.',
        cta: 'Offer to Volunteer',
      },
      partners: {
        title: 'Partners & Sponsors',
        desc: 'Schools, churches, local businesses, government, and fellow NPOs working together.',
        cta: 'Partner With Us',
      },
      donors: {
        title: 'Donors',
        desc: 'Help keep safe community youth support open and accessible for local families.',
        cta: 'Support Our Youth',
      },
    },
    common: {
      whatsappChat: 'Chat on WhatsApp',
      callUs: 'Call 064 011 2941',
      emailUs: 'Email Us',
      openMap: 'View Umlazi U Section on Map',
      skipToContent: 'Skip to main content',
      menuOpen: 'Open navigation menu',
      menuClose: 'Close navigation menu',
      zuluNotice: 'English / isiZulu view available',
    },
    footer: {
      tagline: 'We Fall, We Rise and We Move Stronger and Wiser Together.',
      quickLinks: 'Explore',
      safeguardingLinks: 'Governance & Care',
      privacyPolicy: 'Privacy Policy (POPIA Draft)',
      childSafeguarding: 'Child Safeguarding Policy (Draft)',
      rightsNote: 'Black Youth Empowerment · Umlazi, U Section, Durban, KwaZulu-Natal.',
    },
  },
  zu: {
    langLabel: 'isiZulu',
    nav: {
      home: 'Ikhaya',
      about: 'Ngathi',
      whatWeDo: 'Esikwenzayo',
      getInvolved: 'Zibandakanye',
      news: 'Izindaba',
      contact: 'Xhumana Nathi',
      joinUs: 'Joyina Thina',
      donate: 'Sekela Intsha Yethu',
    },
    hero: {
      kicker: 'Umlazi, U Section · eThekwini, KwaZulu-Natal',
      headline: 'Sihola, sivikela, futhi sakha intsha yethu ndawonye.',
      subheadline:
        'Inhlangano yomphakathi engenzi nzuzo eyasungulwa nguMiss NY Shabalala ukuvikela intsha ezidakamizweni, ebugebengwini nasemathonjeni amabi, kuyilapho yakha ukuziphatha, inhlonipho, ukuzethemba namakhono.',
      primaryCta: 'Joyina Thina',
      secondaryCta: 'Sekela Intsha Yethu',
      locationLabel: 'Sisebenzela imindeni yaseMlazi e-U Section nakwimiphakathi eseduze yaseThekwini',
      founderBadge: 'Umsunguli noSihlalo: Miss NY Shabalala',
    },
    home: {
      welcomeEyebrow: 'Izwi Lomsunguli',
      welcomeTitle: '“Ngimi phambi kwenu ngingeyena umfokazi, kodwa njengodadewenu, indodakazi yenu, nomama walo mphakathi.”',
      welcomeBody:
        'I-Black Youth Empowerment yaqalwa ngothando olujulile ngentsha yethu—sibona ubuhlungu bayo, ithalente layo, namandla ayo. Inhloso yethu ihlanzekile futhi inhle: ukunika izingane zethu ikusasa elingcono.',
      readFounderLetter: 'Funda umyalezo ogcwele womsunguli',
      pillarsEyebrow: 'Okugxilwe Kukho',
      pillarsTitle: 'Indlela esihamba ngayo nentsha',
      pillarsIntro:
        'Konke esikwenzayo kusekelwe ekulaleleni kuqala, ekuholeni ngothando hhayi ngokujezisa, nasekuvuleni iminyango yemfundo nemisebenzi.',
      viewAllWork: 'Bona esikwenzayo',
      parentsEyebrow: 'Umyalezo Oya Kubazali Nababheki',
      parentsTitle: 'Sithembeni ngezingane zenu. Sizozivikela njengezethu.',
      parentsQuote: '“Sizozihola ngothando, hhayi ngokujezisa. Sizozilalela futhi sihambe nazo.”',
      parentsBody:
        'Ukukhulisa intsha kudinga umphakathi wonke. Abazali nababheki bamukelekile ngaso sonke isikhathi ukukhuluma nathi ngokuqondile, babuze imibuzo, bahambe nezingane zabo kuzo zonke izinyathelo.',
      registerYoungPerson: 'Bhalisa umuntu omusha',
      involvedEyebrow: 'Yima Nentsha YaseMlazi',
      involvedTitle: 'Wonke umakhelwane, umzali, kanye nozakwethu unendawo lapha',
      involvedIntro:
        'Kungakhathaliseki ukuthi ungumzali ofuna ukwelulekwa okuphephile, umakhelwane ofisa ukunikela ngesikhathi sakho, isikole noma isonto elifuna ukubambisana, noma umnikeli—wamukelekile.',
      contactStripTitle: 'Xhumana Ngqo NoMiss NY Shabalala',
      contactStripSubtitle: 'Unombuzo njengomzali, umakhelwane, noma ozakwethu? Shayela, thumela i-imeyili, noma uthinte nge-WhatsApp.',
    },
    pillars: {
      safeSpaces: {
        title: 'Izindawo Eziphephile Nokwelulekwa',
        shortDesc: 'Ukuvikela intsha ezidakamizweni, ebugebengwini nasemathonjeni amabi ngothando nokuqondiswa okufudumele.',
        fullDesc:
          'Sakha indawo ekhuthazayo lapho intsha ilalelwa khona, ivikelwe njengezingane zethu, futhi iqondiswe kude nezidakamizwa nobugebengu—ngothando, hhayi ngokujezisa.',
      },
      school: {
        title: 'Ukuhlala Esikoleni',
        shortDesc: 'Ukukhuthaza ukuziphatha, ukuzethemba nokuzimisela ukuze abafundi bagxile emfundweni yabo.',
        fullDesc:
          'Imfundo ivula iminyango. Sihamba nabafundi nemindeni yabo ukuze sakhe ukuziphatha okuhle, inhlonipho, nokuzethemba okudingekayo ukuze baqhubeke nesikole.',
      },
      skills: {
        title: 'Amakhono Nemisebenzi',
        shortDesc: 'Ukwakha amakhono empilo nawomsebenzi asiza intsha ithole imisebenzi futhi izimele.',
        fullDesc:
          'Sigxila ekufundiseni amakhono asebenzayo, ukuzimela, nokulungela umsebenzi ukuze intsha ikwazi ukufuna imisebenzi ehloniphekile futhi izakhele ikusasa layo.',
      },
      leadership: {
        title: 'Ubuholi',
        shortDesc: 'Ukukhulisa intsha ukuba ivuke lapho iwe khona, ithwale umthwalo wemfanelo, futhi ihole kahle emphakathini.',
        fullDesc:
          'Ngokwesiqubulo sethu—siyawa, sivuke, sihambe ngamandla nangokuhlakanipha ndawonye—sisiza intsha ibone ukubaluleka kwayo ukuze ibe abaholi abahle eMlazi nangale kwayo.',
      },
    },
    involvementCards: {
      parents: {
        title: 'Abazali Nentsha',
        desc: 'Bhalisa isifiso somuntu omusha ukuze ajoyine ukwelulekwa nomphakathi wethu.',
        cta: 'Bhalisa Isifiso',
      },
      volunteers: {
        title: 'Amavolontiya',
        desc: 'Yabelana ngesikhathi sakho, uthando, noma amakhono nentsha yaseMlazi U Section.',
        cta: 'Volontiya Nathi',
      },
      partners: {
        title: 'Ozakwethu Nabaxhasi',
        desc: 'Izikole, amasonto, amabhizinisi endawo, uhulumeni, nezinye izinhlangano ezisebenzisanayo.',
        cta: 'Bambisana Nathi',
      },
      donors: {
        title: 'Abanikeli',
        desc: 'Siza ukuze ukwesekwa kwentsha emphakathini kuhlale kuvulelekile emindenini yendawo.',
        cta: 'Sekela Intsha Yethu',
      },
    },
    common: {
      whatsappChat: 'Xoxa nge-WhatsApp',
      callUs: 'Shayela 064 011 2941',
      emailUs: 'Thumela i-Imeyili',
      openMap: 'Bona i-Umlazi U Section kuMephu',
      skipToContent: 'Yeqela kokuqukethwe okuyinhloko',
      menuOpen: 'Vula imenyu',
      menuClose: 'Vala imenyu',
      zuluNotice: 'Ukuhunyushwa kwesiZulu kulindelwe ukuqinisekiswa okugcwele ngumphakathi',
    },
    footer: {
      tagline: 'Siyawa, Sivuke, Sihambe Ngamandla Nangokuhlakanipha Ndawonye.',
      quickLinks: 'Hlola',
      safeguardingLinks: 'Ukuvikelwa Nokuphathwa',
      privacyPolicy: 'Inqubomgomo Yobumfihlo (POPIA)',
      childSafeguarding: 'Inqubomgomo Yokuvikela Izingane',
      rightsNote: 'Black Youth Empowerment · Umlazi, U Section, eThekwini, KwaZulu-Natal.',
    },
  },
};
