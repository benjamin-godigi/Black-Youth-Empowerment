export interface NewsItem {
  id: string;
  date: string;
  category: string;
  titleEn: string;
  titleZu: string;
  summaryEn: string;
  summaryZu: string;
  imageSrc?: string;
  imageAlt?: string;
  requiresConsentNote?: boolean;
}

export interface SiteConfig {
  organizationName: string;
  shortName: string;
  taglineEn: string;
  taglineZu: string;
  founder: {
    name: string;
    role: string;
  };
  contact: {
    phoneDisplay: string;
    phoneHref: string;
    whatsappInternational: string;
    whatsappHref: string;
    email: string;
    emailHref: string;
    locationShort: string;
    locationFull: string;
    mapsSearchUrl: string;
  };
  registration: {
    // TODO: Add official DSD NPO registration number once supplied by Miss NY Shabalala.
    // Leave empty ("") to keep hidden on public pages.
    npoNumber: string;
    // TODO: Set to true only when official SARS Section 18A approval letter is received.
    section18aApproved: boolean;
  };
  social: {
    // TODO: Add verified Facebook / Instagram / TikTok links once created by the NPO.
    facebookUrl: string;
    instagramUrl: string;
  };
  donate: {
    // Set banking.isConfigured to true only after entering verified NPO bank account details.
    banking: {
      isConfigured: boolean;
      accountName: string; // TODO: Verify exact NPO bank account name
      bankName: string; // TODO: Supply South African bank name
      accountNumber: string; // TODO: Supply NPO bank account number
      branchCode: string; // TODO: Supply universal branch code
      accountType: string; // TODO: e.g. Cheque / Current Account
      referenceHint: string;
    };
    // PayFast is automatically enabled only when VITE_PAYFAST_MERCHANT_ID and VITE_PAYFAST_MERCHANT_KEY are set.
    payfastSandbox: boolean;
  };
  assets: {
    logoPath: string;
    flyerPath: string;
  };
  newsAndUpdates: NewsItem[];
}

export const siteConfig: SiteConfig = {
  organizationName: 'Black Youth Empowerment',
  shortName: 'BYE Umlazi',
  taglineEn: 'We Fall, We Rise and We Move Stronger and Wiser Together.',
  taglineZu: 'Siyawa, Sivuke, Sihambe Ngamandla Nangokuhlakanipha Ndawonye.',
  founder: {
    name: 'Miss NY Shabalala',
    role: 'Founder & Chairman',
  },
  contact: {
    phoneDisplay: '064 011 2941',
    phoneHref: 'tel:+27640112941',
    whatsappInternational: '27640112941',
    whatsappHref:
      'https://wa.me/27640112941?text=Sawubona%20Miss%20Shabalala%2C%20I%20visited%20the%20Black%20Youth%20Empowerment%20website%20and%20would%20like%20to%20connect.',
    email: 'Snolwazi059@gmail.com',
    emailHref: 'mailto:Snolwazi059@gmail.com',
    locationShort: 'Umlazi, U Section, Durban',
    locationFull: 'Umlazi, U Section, Durban, KwaZulu-Natal, South Africa',
    mapsSearchUrl: 'https://www.google.com/maps/search/?api=1&query=Umlazi+U+Section+Durban+South+Africa',
  },
  registration: {
    npoNumber: '', // TODO: Supply DSD NPO registration number (e.g. "000-000 NPO")
    section18aApproved: false, // TODO: Set true only after official Section 18A confirmation
  },
  social: {
    facebookUrl: '', // TODO: Add verified Facebook page URL
    instagramUrl: '', // TODO: Add verified Instagram profile URL
  },
  donate: {
    banking: {
      isConfigured: false, // TODO: Change to true after filling verified bank details below
      accountName: '',
      bankName: '',
      accountNumber: '',
      branchCode: '',
      accountType: '',
      referenceHint: 'Your Name / Youth Support',
    },
    payfastSandbox: import.meta.env?.VITE_PAYFAST_SANDBOX !== 'false',
  },
  assets: {
    logoPath: '/assets/logo.png',
    flyerPath: '/assets/aistudio/brk-491657ed-9dd9-4c6e-bd2e-be25fc890265_b5b44fdb.jpg',
  },
  newsAndUpdates: [
    {
      id: 'founder-community-message',
      date: 'Community Announcement',
      category: 'Umlazi, U Section',
      titleEn: "Founder's Open Letter to the Umlazi Community",
      titleZu: 'Incwadi Evulekile Yomqambi Eya Emphakathini WaseMlazi',
      summaryEn:
        'Miss NY Shabalala shared our community flyer calling on parents, youth, and neighbours in Umlazi U Section to walk together in love, discipline, respect, and mutual protection.',
      summaryZu:
        'UMiss NY Shabalala wabelane ngencwadi yethu yomphakathi ecela abazali, intsha nomakhelwane eMlazi U Section ukuba bahambe ndawonye ngothando, ukuziphatha okuhle, inhlonipho nokuvikelana.',
      imageSrc: '/assets/aistudio/brk-491657ed-9dd9-4c6e-bd2e-be25fc890265_b5b44fdb.jpg',
      imageAlt:
        'Original Black Youth Empowerment community flyer featuring founder Miss NY Shabalala message to Umlazi parents and youth',
      requiresConsentNote: false,
    },
  ],
};

export function getPayfastConfig(): {
  enabled: boolean;
  merchantId: string;
  merchantKey: string;
  actionUrl: string;
} {
  const merchantId = (import.meta.env?.VITE_PAYFAST_MERCHANT_ID as string | undefined)?.trim() || '';
  const merchantKey = (import.meta.env?.VITE_PAYFAST_MERCHANT_KEY as string | undefined)?.trim() || '';
  const enabled = Boolean(merchantId && merchantKey);
  const actionUrl = siteConfig.donate.payfastSandbox
    ? 'https://sandbox.payfast.co.za/eng/process'
    : 'https://www.payfast.co.za/eng/process';

  return {
    enabled,
    merchantId,
    merchantKey,
    actionUrl,
  };
}
