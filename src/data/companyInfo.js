// Single source of truth for company details shown across the site.
// Keep the matching values in index.html (structured data) in step with this.

export const COMPANY = {
  legalName: "ZeGenX Solutions Pvt. Ltd.",
  email: "info@zegenx.com",
  phone: "+917235878241",
  phoneDisplay: "+91 7235878241",
  whatsapp: "917235878241",
  xUrl: "https://x.com/zegenx",
  addressLines: [
    "204, Royal Enclave, Parsi Panchayat Road,",
    "Ambawadi Marg, Andheri East,",
    "Mumbai - 400069",
  ],
};

export const COMPANY_ADDRESS = COMPANY.addressLines.join(" ");
