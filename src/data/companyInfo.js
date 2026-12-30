// Single source of truth for company details shown across the site.
// Keep the matching values in index.html (structured data) in step with this.

export const COMPANY = {
  legalName: "ZeGenX Solutions Pvt. Ltd.",
  email: "info@zegenx.com",
  phone: "+917235878241",
  phoneDisplay: "+91 7235878241",
  whatsapp: "917235878241",
  addressLines: [
    "Nawadih, 8 Lane Road,",
    "near Birsa Munda Park,",
    "Dhanbad - 826001, Jharkhand",
  ],
};

export const COMPANY_ADDRESS = COMPANY.addressLines.join(" ");
