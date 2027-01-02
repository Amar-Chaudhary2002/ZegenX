export default [
  {
    type: "h2",
    text: "Introduction",
  },
  {
    type: "p",
    text: "A business website is often the first place customers go to understand a company, compare services, or make an enquiry. But a website can unintentionally make these tasks difficult for people who use screen readers, navigate with a keyboard, have low vision, experience hearing loss, or need a more predictable layout.",
  },
  {
    type: "p",
    text: "When important information or actions are difficult to access, potential customers may leave without completing their task.",
  },
  {
    type: "p",
    text: "Website accessibility means designing and developing digital experiences that people with different abilities can use. It is not just a visual feature or a final checklist item. It affects content, navigation, colour contrast, forms, images, interactions, and how a website behaves across devices.",
  },
  {
    type: "p",
    text: "For Indian businesses investing in digital growth, accessibility is also a practical quality issue. Clear layouts, descriptive links, readable text, useful error messages, and keyboard-friendly navigation can make a site easier for many visitors.",
  },
  {
    type: "p",
    text: "ZeGenX views web development and UI/UX design as connected parts of a useful digital experience. This guide explains how businesses can make accessibility part of website planning and improvement.",
  },

  {
    type: "h2",
    text: "1. What Website Accessibility Means",
  },
  {
    type: "p",
    text: "An accessible website aims to remove barriers that prevent people from finding information or completing tasks. A visitor may need to zoom text, navigate using a keyboard instead of a mouse, listen to page content through a screen reader, or pause moving content to read comfortably.",
  },
  {
    type: "p",
    text: "Accessibility is often explained through four principles associated with the Web Content Accessibility Guidelines (WCAG): content should be perceivable, operable, understandable, and robust.",
  },
  {
    type: "ul",
    items: [
      "Perceivable: Users can access information through appropriate senses or alternatives.",
      "Operable: Navigation and controls can be used.",
      "Understandable: Content and behaviour are clear and predictable.",
      "Robust: The website works with a range of browsers and assistive technologies."
    ],
  },
  {
    type: "p",
    text: "Accessibility is not achieved simply by adding an accessibility widget or a statement in the footer. A widget may offer limited adjustments, but it cannot automatically correct missing form labels, confusing heading structure, inaccessible menus, or poorly coded controls.",
  },
  {
    type: "p",
    text: "The underlying website needs to be designed and tested properly.",
  },
  {
    type: "p",
    text: "The right level of conformance depends on the organisation, audience, and applicable requirements. Businesses should consult relevant standards and legal guidance rather than assuming that one checklist guarantees compliance.",
  },

  {
    type: "h2",
    text: "2. Build a Clear Structure and Navigation",
  },
  {
    type: "p",
    text: "A clear page structure helps people understand where they are and how to move through the site. Use headings in a logical order, with one clear page-level heading and subheadings that describe the content beneath them.",
  },
  {
    type: "p",
    text: "Do not choose heading levels only because their font size looks attractive.",
  },
  {
    type: "p",
    text: "Navigation labels should describe their destination. “Our Services” is usually clearer than a vague label such as “Explore.” Links should make sense when read on their own, and repeated links should have consistent names.",
  },
  {
    type: "p",
    text: "If the site has many sections, provide a clear navigation system and an easy way to return to the homepage.",
  },
  {
    type: "p",
    text: "Keyboard access is essential. Visitors should be able to move through links, buttons, menus, and form fields using the keyboard. A visible focus indicator shows which control is selected.",
  },
  {
    type: "p",
    text: "Avoid designs that hide focus outlines or require precise mouse movement to open a menu.",
  },
  {
    type: "p",
    text: "For mobile navigation, ensure the menu button has an accessible name and works with keyboard and assistive technology. Controls should be easy to activate on touchscreens.",
  },
  {
    type: "p",
    text: "Test navigation at different viewport sizes and zoom levels instead of checking only one desktop screen.",
  },

  {
    type: "h2",
    text: "3. Improve Text, Images, and Media",
  },
  {
    type: "p",
    text: "Readability begins with content. Use plain language, concise paragraphs, descriptive headings, and clear instructions. Explain technical terms when the audience may not know them.",
  },
  {
    type: "p",
    text: "Avoid placing essential instructions only inside images or using colour as the only way to communicate a status.",
  },
  {
    type: "p",
    text: "Text and background colours need sufficient contrast. Light grey text on white may look subtle but can be difficult for many visitors to read.",
  },
  {
    type: "p",
    text: "Brand colours can still be used thoughtfully; accessibility does not require abandoning a visual identity. Designers can create accessible combinations for body text, buttons, links, and secondary labels.",
  },
  {
    type: "p",
    text: "Images that convey information should have meaningful alternative text. A useful description explains the image's purpose in context rather than listing every visual detail.",
  },
  {
    type: "p",
    text: "Decorative images can usually be hidden from screen readers so they do not add unnecessary noise. Charts and diagrams may need a text summary or data alternative.",
  },
  {
    type: "p",
    text: "Videos should include captions for meaningful speech and relevant audio. Transcripts can help people who prefer reading or cannot play audio.",
  },
  {
    type: "p",
    text: "Avoid flashing content that may trigger symptoms, and provide controls for persistent animation or movement when appropriate. Do not autoplay audio unexpectedly.",
  },

  {
    type: "h2",
    text: "4. Make Forms and Calls to Action Accessible",
  },
  {
    type: "p",
    text: "Forms are often where business websites convert visitors into leads, so their accessibility matters.",
  },
  {
    type: "p",
    text: "Every input needs a clear label that remains available when the field is filled in. Placeholder text should not be the only label because it disappears during typing and may have poor contrast.",
  },
  {
    type: "p",
    text: "Explain which fields are required and provide instructions before users submit the form.",
  },
  {
    type: "p",
    text: "When an error occurs, state what went wrong and how to fix it. Do not rely only on a red border; include a text explanation and associate it with the relevant field.",
  },
  {
    type: "p",
    text: "If a form contains several errors, summarise them clearly and help users navigate to each one.",
  },
  {
    type: "p",
    text: "Buttons should use meaningful labels such as “Request a Consultation” or “Submit Enquiry.” Generic labels like “Click Here” provide little context.",
  },
  {
    type: "p",
    text: "Make sure buttons are actual interactive controls, not images styled to look clickable.",
  },
  {
    type: "p",
    text: "After submission, provide a clear success message that assistive technologies can detect.",
  },
  {
    type: "p",
    text: "Keep forms as short as practical, ask only for information the business needs, and avoid unexpected time limits.",
  },
  {
    type: "p",
    text: "Verification steps can also create barriers, so test the entire process and provide accessible alternatives when possible.",
  },

  {
    type: "h2",
    text: "5. Include Accessibility in Responsive Development",
  },
  {
    type: "p",
    text: "Responsive design is more than shrinking a desktop layout onto a mobile screen. Content should reflow without unnecessary horizontal scrolling, and users should be able to enlarge text without losing information or functionality.",
  },
  {
    type: "p",
    text: "Controls need enough space to be activated accurately, particularly on smaller devices.",
  },
  {
    type: "p",
    text: "Developers should use semantic HTML elements for their intended purpose. Native buttons, links, labels, lists, and form controls often provide useful accessibility behaviour automatically.",
  },
  {
    type: "p",
    text: "Custom controls can be necessary, but they require extra work to support keyboard interaction, focus management, names, roles, and states.",
  },
  {
    type: "p",
    text: "If a site uses JavaScript to load navigation or page content, verify that important information is available when the page loads and that dynamic updates are announced where needed.",
  },
  {
    type: "p",
    text: "Test common browsers, mobile devices, zoom settings, and keyboard navigation. A visually polished interface is not enough if controls become unusable when a visitor changes how they interact with the website.",
  },
  {
    type: "p",
    text: "Performance and accessibility are distinct concerns, but both influence the experience people have under different network and device conditions.",
  },
  {
    type: "p",
    text: "Compress images appropriately, keep pages organised, and avoid interactions that depend on one specific input method.",
  },

  {
    type: "h2",
    text: "6. Test With Tools and Real Users",
  },
  {
    type: "p",
    text: "Automated accessibility checkers can identify common issues, including some contrast failures, missing labels, and invalid markup. They are useful for finding problems early, but they cannot determine whether every page is understandable or whether a complete user journey works well.",
  },
  {
    type: "p",
    text: "Combine automated checks with manual testing.",
  },
  {
    type: "ul",
    items: [
      "Navigate the website using only a keyboard.",
      "Check focus order, open and close menus, submit forms with errors, and confirm that no control becomes unreachable.",
      "Use a screen reader to review headings, links, form labels, and status messages.",
      "Test text resizing, browser zoom, contrast, and mobile layouts.",
      "Review important user journeys rather than checking isolated components only."
    ],
  },
  {
    type: "p",
    text: "For a service business, that may mean locating a service, understanding the offer, opening a case study, and sending an enquiry.",
  },
  {
    type: "p",
    text: "For an online store, it may include finding a product, changing options, adding it to a cart, and completing checkout.",
  },
  {
    type: "p",
    text: "When possible, invite people with different access needs to test the site. Their feedback can reveal problems technical checks miss.",
  },
  {
    type: "p",
    text: "Record issues, prioritise them by severity and impact, and retest after fixes.",
  },
  {
    type: "p",
    text: "Accessibility is ongoing because websites change as new pages, features, and integrations are introduced.",
  },

  {
    type: "h2",
    text: "7. A Realistic Improvement Plan",
  },
  {
    type: "h3",
    text: "Week 1: Review Important Pages",
  },
  {
    type: "p",
    text: "Review high-value pages, including the homepage, service pages, contact form, and key blog posts. Identify navigation, contrast, text, image, and form problems.",
  },
  {
    type: "h3",
    text: "Week 2: Fix High-Impact Barriers",
  },
  {
    type: "p",
    text: "Ensure headings and labels are meaningful, keyboard focus is visible, links are descriptive, and form errors explain how to recover. Check that core actions can be completed without a mouse.",
  },
  {
    type: "h3",
    text: "Week 3: Review Media and Responsive Behaviour",
  },
  {
    type: "p",
    text: "Review media, responsive behaviour, and technical components. Add appropriate alternative text, captions, and transcripts where needed. Test zoom and mobile layouts, and check custom menus, modals, or dynamic content.",
  },
  {
    type: "h3",
    text: "Week 4: Retest and Document",
  },
  {
    type: "p",
    text: "Retest main user journeys, document changes, and create a process for checking new pages before publication. Assign an owner so accessibility issues do not disappear into an untracked backlog.",
  },
  {
    type: "p",
    text: "The exact schedule depends on website size and complexity. The goal is steady, measurable progress rather than treating accessibility as a one-time project.",
  },

  {
    type: "h2",
    text: "Conclusion",
  },
  {
    type: "p",
    text: "Accessible design helps more people use a website with confidence. It improves the clarity of navigation, content, forms, and interactions while supporting a more inclusive digital experience.",
  },
  {
    type: "p",
    text: "It also encourages teams to build with clear structure and predictable behaviour instead of relying only on visual appearance.",
  },
  {
    type: "p",
    text: "Businesses should start with the tasks that matter most to visitors, test those journeys carefully, and fix barriers in a planned order.",
  },
  {
    type: "p",
    text: "No automated tool or single widget can guarantee that a website is accessible to everyone, so ongoing testing and feedback are essential.",
  },
  {
    type: "p",
    text: "ZeGenX provides web development and digital solutions for businesses looking to build stronger online experiences. By including accessibility in design reviews, development standards, and quality assurance, companies can create websites that are more usable, resilient, and welcoming to a wider audience.",
  },

  {
    type: "cta",
    heading: "Build a More Accessible Website With ZeGenX",
    text: "Looking to improve your website's usability and inclusivity? ZeGenX can help you build clearer, more accessible digital experiences through thoughtful web development and UI/UX design.",
    buttonText: "Talk to ZeGenX",
    buttonLink: "/contact",
  },
];
