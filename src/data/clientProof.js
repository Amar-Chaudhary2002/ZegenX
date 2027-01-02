import vnk from "../assets/vnk.webp";
import flowrich from "../assets/flowrich.webp";
import taviar from "../assets/taviar.webp";
import qrchats from "../assets/qrchats.webp";
import redeemfly from "../assets/redeemfly.webp";
import vnkScreen1 from "../assets/case-study/1-VNK.webp";
import vnkScreen2 from "../assets/case-study/2-VNK.webp";
import vnkScreen3 from "../assets/case-study/3-VNK.webp";
import vnkScreen4 from "../assets/case-study/4-VNK.webp";
import vnkScreen5 from "../assets/case-study/5-VNK.webp";
import redeemflyScreen1 from "../assets/case-study/1-Redeemfly.webp";
import redeemflyScreen2 from "../assets/case-study/2-Redeemfly.webp";
import redeemflyScreen3 from "../assets/case-study/3-Redeemfly.webp";
import redeemflyScreen4 from "../assets/case-study/4-Redeemfly.webp";
import vahanSetuScreen1 from "../assets/case-study/1-vahan-setu.webp";
import vahanSetuScreen2 from "../assets/case-study/2-vahan-setu.webp";
import vahanSetuScreen3 from "../assets/case-study/3-vahan-setu.webp";
import vahanSetuScreen4 from "../assets/case-study/4-vahan-setu.webp";

// ============================================================
// CLIENTS, CASE STUDIES, TESTIMONIALS AND TEAM
// ============================================================
//
// Rule: real, approved information only. Anything left empty stays hidden on
// the site, so nothing unfinished or invented is ever published.
//
// To publish a case study, fill in `caseStudy` for a client:
//
//   caseStudy: {
//     order: 1,              // optional, position on the Work page
//     title: "Heading",      // optional, defaults to the client name
//     label: "Short note",   // optional, shown above the heading
//     overview: "Short intro",         // optional
//     problem: "What the client needed to fix",
//     solution: "What ZeGenX built",
//     features: ["Feature one"],       // optional
//     result: "The outcome the client has confirmed",
//     screenshot: importedImage, // optional, one wide image
//     screenshots: [             // optional, several images, first 3 shown first
//       { src: importedImage, alt: "What it shows", width: 1080, height: 2400 },
//     ],
//     url: "https://...",        // optional live link
//     summary: { problem, solution, result }, // short text for the Our Story
//                            // card, `result` above is used if left out
//   },
//
// For a longer write-up, use `content` instead of overview, problem, solution,
// features and result. It is a list of blocks, shown in order. **Text** is bold:
//
//     content: [
//       { heading: "Section heading" },
//       { subheading: "Smaller heading" },
//       "A paragraph with **bold** text.",
//       { lines: ["One line", "Next line"] },
//       { list: ["Bullet one", "Bullet two"] },
//       { table: { head: ["A", "B"], rows: [["1", "2"]] } },
//     ],

export const clients = [
  {
    name: "VNK",
    logo: vnk,
    caseStudy: {
      order: 2,
      title: "VNK: wellness shopping made simple",
      label: "Client work",
      summary: {
        problem:
          "VNK needed to present its range clearly and put shopping and information in one place.",
        solution:
          "We built a shopping experience that is easy to browse. Products are grouped for men, women and kids, with search and filters to narrow the choice.",
      },
      overview:
        "VNK (Very Naturally Known) is a wellness brand. Its mobile app and website help people discover products and learn about them.",
      problem:
        "People choosing wellness products often want to know what is in them before buying. VNK needed to present its range clearly and put shopping and information in one place.",
      solution:
        "We built a shopping experience that is easy to browse. Products are grouped for men, women and kids, with search and filters to narrow the choice. Product details and ingredient information help users decide, and the cart shows the price and savings before payment.",
      features: [
        "Categories for men, women and kids",
        "Product search and filters",
        "Product details and ingredient information",
        "Wishlist and shopping cart",
        "Offers and savings shown on the order",
        "Wellness articles and push notifications",
      ],
      result:
        "Users can discover products, learn about them and shop from one easy-to-use app.",
      screenshots: [
        {
          src: vnkScreen1,
          alt: "VNK app home screen with All, Men, Women and Kids categories, a product banner and best sellers",
          width: 1080,
          height: 2400,
        },
        {
          src: vnkScreen2,
          alt: "VNK cart screen showing a selected product, its price and quantity, and a Proceed to Pay button",
          width: 1080,
          height: 2400,
        },
        {
          src: vnkScreen4,
          alt: "VNK All Products page with a search bar, filter button and product cards with Add to Cart buttons",
          width: 1080,
          height: 2400,
        },
        {
          src: vnkScreen3,
          alt: "VNK product panel open over the All Products page, with the price and an Add button",
          width: 1080,
          height: 2400,
        },
        {
          src: vnkScreen5,
          alt: "VNK home screen showing women's wellness products with prices and Add to Cart buttons",
          width: 1080,
          height: 2400,
        },
      ],
    },
  },
  { name: "FlowRich", logo: flowrich, caseStudy: null },
  { name: "Taviar", logo: taviar, caseStudy: null },
  { name: "QRChats", logo: qrchats, caseStudy: null },
  {
    name: "RedeemFly",
    logo: redeemfly,
    caseStudy: {
      order: 1,
      title: "RedeemFly: earn coins, redeem game rewards",
      label: "Our product",
      summary: {
        problem:
          "Mobile players want in-game items, such as Free Fire diamonds and PUBG UC, but many can't or don't want to spend money on them.",
        solution:
          "We built one app where playing and earning are connected. Users can see their coin balance, find ways to earn more and browse available codes in a few taps.",
      },
      overview:
        "RedeemFly is an Android rewards app that brings games and rewards together. Users earn coins in the app and exchange them for redeem codes.",
      problem:
        "Mobile players want in-game items, such as Free Fire diamonds and PUBG UC, but many can't or don't want to spend money on them. They need a simple way to earn these rewards. The experience also has to be easy to understand and enjoyable enough to bring users back.",
      solution:
        "We built one app where playing and earning are connected. Users can see their coin balance, find ways to earn more and browse available codes in a few taps. A web admin dashboard helps our team manage codes and track expenses.",
      features: [
        "Games hub with Snake, Memory Match, 15 Puzzle, Car Race, Arrow Maze and Jigsaw Puzzle",
        "Online multiplayer Tic-Tac-Toe",
        "Coin balance and rewards in one place",
        "Extra coins through referrals and follow-and-earn tasks",
        "A dedicated screen for redeeming codes",
      ],
      result: "RedeemFly has about 150,000 users in more than 20 countries.",
      screenshots: [
        {
          src: redeemflyScreen1,
          alt: "RedeemFly Redeem screen listing Movies & TV, Music and Google One codes with their coin prices",
          width: 1080,
          height: 2400,
        },
        {
          src: redeemflyScreen2,
          alt: "RedeemFly Redeem Coins screen showing the coin balance, reward categories and game codes",
          width: 1080,
          height: 2400,
        },
        {
          src: redeemflyScreen3,
          alt: "RedeemFly games hub listing Fruit Slice, Tic-Tac-Toe and Balloon Pop",
          width: 1080,
          height: 2400,
        },
        {
          src: redeemflyScreen4,
          alt: "RedeemFly home screen showing the coin balance and ways to earn: Spin Wheel, Daily Quiz, Daily Bonus and Referrals",
          width: 1080,
          height: 2400,
        },
      ],
    },
  },
];

// Case studies for projects that are not in the client logo grid.
const otherProjects = [
  {
    name: "Vahan Setu",
    caseStudy: {
      order: 3,
      title:
        "Transforming Fleet & Tanker Operations Through a Unified Digital Management Platform",
      label: "Client work",
      summary: {
        problem:
          "When fleet processes rely on disconnected records, spreadsheets, and manual coordination, maintaining accurate information becomes increasingly difficult.",
        solution:
          "ZeGenX designed and developed a centralized fleet and tanker management platform to bring these essential operations into one digital environment.",
        result:
          "A more organized and digitally accessible approach to tanker fleet management.",
      },
      content: [
        {
          lines: [
            "**Project:** Vahan Setu",
            "**Industry:** Transportation, Logistics & Petroleum Distribution",
            "**Solution:** Custom Fleet Management & Tanker Operations Platform",
          ],
        },
        { heading: "The Challenge: Managing Fleet Operations Through Fragmented Processes" },
        "Managing a commercial tanker fleet involves much more than tracking vehicles. Businesses must coordinate vehicle documentation, regulatory compliance, tax payments, driver activities, and daily transportation records.",
        "When these processes rely on disconnected records, spreadsheets, and manual coordination, maintaining accurate information becomes increasingly difficult.",
        "The business faced several operational challenges:",
        {
          list: [
            "**Fragmented vehicle information:** Important vehicle details and records were difficult to manage through a centralized system.",
            "**Document management complexity:** RC, insurance, permits, fitness certificates, PUC, and specialized explosive-related documents required organized storage and tracking.",
            "**Compliance visibility:** Monitoring document validity, upcoming renewals, and vehicle-related tax obligations required manual attention.",
            "**Tax tracking difficulties:** Tracking different obligations, including Danda Tax and Green Tax, alongside other vehicle-related charges made financial record management more complicated.",
            "**Manual tanker reporting:** Daily tanker operations involved recording transportation and financial information, including RTKM, freight, fuel consumption, HSD rates, and related expenses.",
            "**Limited operational visibility:** Administrators needed a reliable way to oversee vehicles, drivers, documentation, and daily operations from one place.",
          ],
        },
        "The core problem was not simply the absence of software. It was the lack of a unified operational system connecting fleet information, compliance records, and tanker reporting.",
        { heading: "The Solution: One Platform for Fleet and Tanker Management" },
        "ZeGenX designed and developed a centralized fleet and tanker management platform to bring these essential operations into one digital environment.",
        "The platform connects vehicle management, document handling, tax tracking, driver workflows, and daily tanker reporting through a role-based application.",
        "The Master uploads and manages data from the website. The Admin uses the Android app to view and update it.",
        { subheading: "1. Centralized Vehicle Management" },
        "Every vehicle has a dedicated digital profile containing its essential information and operational records.",
        "Administrators can manage vehicle information centrally, reducing dependency on scattered records and repeated manual data entry.",
        { subheading: "2. Unified Document Management" },
        "The platform brings vehicle documentation into one document management module.",
        "It supports records such as:",
        {
          list: [
            "Registration Certificate (RC)",
            "Insurance",
            "Permits",
            "Fitness Certificates",
            "Pollution Under Control (PUC)",
            "Explosive licenses and authorizations",
            "PESO-related certificates",
            "Safety certificates",
            "Other vehicle-specific documents",
          ],
        },
        "Documents can be uploaded and associated with individual vehicles, with relevant validity and expiry information available for tracking.",
        "Specialized explosive-related documentation is incorporated into the existing document workflow rather than requiring a separate management module.",
        { subheading: "3. Vehicle Tax and Compliance Tracking" },
        "A dedicated tax and charges module organizes vehicle-related financial obligations.",
        "It accommodates different tax categories, including:",
        {
          list: [
            "Road and motor vehicle taxes",
            "Danda Tax",
            "Green Tax",
            "Additional vehicle taxes",
            "Other applicable vehicle taxes",
          ],
        },
        "The system also supports government charges, challan records, payment information, receipts, and FASTag details.",
        "This provides administrators with a structured way to maintain payment histories, monitor due dates, and identify outstanding or expired records.",
        { subheading: "4. Digital Tanker Daily Reporting" },
        "One of the key components is the tanker daily reporting workflow.",
        "Instead of depending entirely on manual spreadsheet-based reporting, the platform provides a structured digital process for recording daily tanker operations.",
        "Relevant operational and financial information includes:",
        {
          list: [
            "Reporting date",
            "Loading and unloading points",
            "RTKM (Running Truck Kilometres)",
            "Freight and applicable rates",
            "Fuel consumption",
            "HSD rates and amounts",
            "Khuraki and other operational expenses",
          ],
        },
        "This creates more organized daily records and makes historical reporting easier to access and review.",
        { subheading: "5. Role-Based Admin and Driver Access" },
        "The platform provides separate experiences for administrators and drivers.",
        "**Administrators** can oversee fleet records, manage vehicles and drivers, review documentation, monitor tax obligations, and access operational reports.",
        "**Drivers** can access their relevant workflows and submit vehicle-related information and documents according to their assigned permissions.",
        "This keeps operational responsibilities organized while maintaining centralized administrative control.",
        { heading: "The Business Impact: What Problems Does It Address?" },
        "The platform is designed to address operational inefficiencies at multiple levels.",
        {
          table: {
            head: ["Before", "With the platform"],
            rows: [
              ["Vehicle records spread across different sources", "Centralized vehicle profiles"],
              ["Manual document organization", "Structured digital document management"],
              ["Difficult expiry monitoring", "Document validity and expiry tracking"],
              ["Disconnected tax records", "Organized vehicle tax and payment records"],
              ["Spreadsheet-dependent tanker reporting", "Structured digital daily reports"],
              ["Manual coordination between administrators and drivers", "Role-based workflows"],
              ["Limited visibility into outstanding compliance items", "Centralized compliance overview"],
            ],
          },
        },
        { subheading: "Key Business Benefits" },
        "**Improved operational visibility:** Administrators have a centralized view of vehicles, drivers, documents, and tanker records.",
        "**Better compliance organization:** Vehicle documents and tax obligations can be monitored through structured records and validity information.",
        "**Reduced administrative overhead:** Digital workflows reduce reliance on scattered records and repetitive manual coordination.",
        "**More reliable historical records:** Vehicle documents, tax payments, and tanker reports can be maintained in an organized digital environment.",
        "**A scalable operational foundation:** The platform establishes a foundation for further automation, reporting, notifications, and fleet intelligence.",
        { heading: "The Outcome" },
        "The project addresses a fundamental challenge in commercial fleet operations: managing vehicles, compliance, and daily transportation activities as disconnected processes.",
        "By bringing these workflows into one platform, ZeGenX created a more organized and digitally accessible approach to tanker fleet management.",
        "The result is a centralized operational foundation that helps businesses move away from fragmented recordkeeping and toward more structured, technology-driven fleet operations.",
        { heading: "ZeGenX: Engineering Solutions for Real-World Business Challenges" },
        "At ZeGenX, we build software around actual business workflows, not just technology requirements.",
        "This project demonstrates how custom software engineering can connect operational processes, simplify complex record management, and establish a foundation for smarter logistics operations.",
        "**From fragmented fleet records to connected digital operations — built by ZeGenX.**",
      ],
      screenshots: [
        {
          src: vahanSetuScreen1,
          alt: "Vahan Setu fleet dashboard showing active vehicles and document compliance status",
          width: 1080,
          height: 2400,
        },
        {
          src: vahanSetuScreen2,
          alt: "Vahan Setu vehicle list with truck, trailer and tanker filters, private details blurred",
          width: 1080,
          height: 2400,
        },
        {
          src: vahanSetuScreen3,
          alt: "Vahan Setu Financials and Log Book screen with an income and expense overview, private details blurred",
          width: 1080,
          height: 2400,
        },
        {
          src: vahanSetuScreen4,
          alt: "Vahan Setu admin menu with Vehicles, Expenses, Taxes, Documents, Tanker Reports and Audit Logs",
          width: 1080,
          height: 2400,
        },
      ],
    },
  },
];

export const caseStudies = [...clients, ...otherProjects]
  .filter(
    ({ caseStudy }) =>
      caseStudy?.content?.length > 0 ||
      (caseStudy?.problem && caseStudy?.solution && caseStudy?.result),
  )
  .sort((a, b) => (a.caseStudy.order ?? 99) - (b.caseStudy.order ?? 99));

// {
//   quote, name,
//   role, company,        // optional
//   photo: importedImage, // optional, initials are shown without it
//   rating: 5,            // optional, 1 to 5, stars are hidden without it
//   permission: true,     // the client agreed to be quoted
// }
// The Our Story page only shows entries with a company and `permission: true`.
// Shown on the homepage. Entries with `placeholder: true` only show in
// development, and the section stays hidden on the live site when there are no
// real entries. Only add genuine, approved client feedback.
const testimonialEntries = [
  {
    quote:
      "I was skeptical at first, but the results were both reliable and impressive. We have been using it daily and it has helped immensely.",
    name: "Oliver Davis",
  },
  {
    quote:
      "Working with the team was seamless. The quality of delivery and attention to detail exceeded our expectations across the board.",
    name: "Charlotte King",
  },
  {
    quote:
      "Their approach is my go-to for growth. The strategy is sharp, and it is great for building long-term brand value.",
    name: "Isabella Moore",
  },
  {
    quote:
      "As a long-time client, I could not be happier with the support. The team targets the right goals and delivers every time.",
    name: "Sophia Parker",
  },
];

export const testimonials = testimonialEntries.filter(
  ({ name, quote, placeholder }) =>
    name && quote && (import.meta.env.DEV || !placeholder),
);

// { name, role, bio (optional), photo (optional), linkedin (optional) }
// Shown on the Our Story page once there is an entry.
export const team = [];
