// src/utils/guardian.js

// List of suspicious keywords in English and Hindi
const suspiciousKeywords = [
  'lottery', 'prize', 'winner', 'claim', 'free', 'gift', 'lucky draw',
  'kyc', 'update', 'verify', 'account', 'suspend', 'deactivate',
  'otp', 'password', 'pin', 'bank', 'credit card',
  'लॉटरी', 'पुरस्कार', 'विजेता', 'दावा', 'मुफ्त', 'उपहार',
  'केवाईसी', 'अपडेट', 'सत्यापित', 'खाता', 'निलंबित',
  'ओटीपी', 'पासवर्ड', 'पिन', 'बैंक', 'क्रेडिट कार्ड'
];

// This is the main function that will check the user's message
export const analyzeText = (text) => {
  const lowerCaseText = text.toLowerCase();

  // 1. Check for suspicious keywords
  for (const keyword of suspiciousKeywords) {
    if (lowerCaseText.includes(keyword)) {
      return {
        isSuspicious: true,
        warning: `This message contains the word "${keyword}", which is often used in scams. Please be very careful and do not share personal information or click on any links.`
      };
    }
  }

  // 2. Check for suspicious links (a simple check for now)
  // A more advanced check could look for shortened URLs or IP addresses
  if (lowerCaseText.includes('http')) {
     return {
        isSuspicious: true,
        warning: `This message contains a link. Never click on links from unknown senders. Please verify the source before proceeding.`
      };
  }


  // If no threats are found, return a non-suspicious result
  return {
    isSuspicious: false,
    warning: null
  };
};