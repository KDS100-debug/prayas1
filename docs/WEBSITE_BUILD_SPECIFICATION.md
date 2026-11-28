# Prayas Adhyayan Chakra Website — Build Specification

## 1. Product overview

Prayas Adhyayan Chakra (PACB) is a static, multi-page educational and cultural organization website with a connected school portal and several operational tools. The public-facing experience presents the organization’s mission, history, schools, cultural initiatives, publications, and learning programs. The private or semi-private experience adds login-gated authority tools, school administration screens, student-record management, payment workflows, admit-card generation, marksheet generation, and department fund management.

The site should feel like a community institution rather than a corporate SaaS dashboard: editorial storytelling, red/white/black branding, large image-led sections, direct language, compact responsive layouts, and clear paths into school services.

The current implementation is a plain HTML/CSS/JavaScript application. It does not require a frontend framework. Each feature is composed of an HTML page, a page-specific CSS file where needed, and one or more JavaScript files. The shared visual layer is `assets/css/advanced-theme.css`, and the shared responsive behavior is `assets/js/responsive-site.js`.

## 2. Repository and runtime model

The application is served as static files. Relative links must work from folders with spaces in their names, so route generation must preserve the existing directory names or use URL-safe renamed routes consistently across the whole app.

### Main entry points

| Route | Purpose |
|---|---|
| `index.html` | Public PACB landing page and organization overview |
| `pages/school/school.html` | School portal with notifications, gallery, school records, fee payment, rankers, and About Us |
| `bokakhat-chitrakala-bidyalay/chitrakala.html` | Chitrakala fee/payment page |
| `book-rally/bookrally.html` | Book Rally balance/payment page |
| `computer-education/computer.html` | Computer education information page |
| `kabya-kanan/kabya-kanan.html` | Kabya Kanan fee and Google Sheet page |
| `sangeet-kala-academy/sangeet.html` | Sangeet Kala Academy fee and Google Sheet page |
| `publications/publications.html` | Publications listing and book details |
| `amar-pathar/amarpathar.html` | Amar Pathar party-balance page |
| `departments/department.html` | Internal department fund request/transfer system |
| `confidential.html` | Confidential/protected destination after successful confidential login |
| `payment-verify.html` | Payment-verification utility page |
| `school/admit-card-template-1.html` | Bokakhat admit-card generator |
| `school/admit-card-template-2.html` | Brahmaputra admit-card generator |
| `school/admit-card-template-3.html` | Mohuramukh admit-card generator |
| `school/marksheet.html` | Marksheet generation utility |
| `school-fund-management/school-management.html` | School fund-management interface |

## 3. Brand and visual direction

### Color system

The visual language is a light editorial theme built from three core colors:

- Red: primary action, brand accent, borders, section markers, button fills, active states, and focus rings.
- White: primary page surface, cards, content panels, modal surfaces, and button text on red controls.
- Black/dark charcoal: body text, headings, metadata, table text, and operational UI text.

Recommended tokens:

```css
:root {
  --red-950: #3b0505;
  --red-900: #6e0707;
  --red-800: #8f0000;
  --red-700: #b80000;
  --red-accent: #c1121f;
  --red-600: #d40000;
  --red-100: #ffe8e8;
  --red-050: #fff6f6;
  --ink: #111111;
  --muted: #3f3f3f;
  --paper: #ffffff;
  --line: rgba(184, 0, 0, 0.2);
  --radius: 8px;
  --max: 1180px;
}
```

The current page uses subtle radial red lighting, pale red alternate sections, red borders, dark red footer/navigation areas on some pages, and white content cards. Decorative effects must never reduce text contrast.

### Typography

Use a bold rounded sans-serif or Nunito ExtraBold-style face for headings and a readable serif such as PT Serif, Georgia, or Elena-style fallback for long body copy. If Mija Bold and Elena Regular are licensed and available, use them; otherwise use local/system fallbacks.

Suggested roles:

```css
--editorial-headline: "Nunito ExtraBold", Nunito, Arial, sans-serif;
--editorial-body: "PT Serif", Georgia, "Times New Roman", serif;
```

Featured headings should use `clamp()` and scale approximately from 32px on mobile to 44–58px on desktop. Body copy should generally be 18–20px with a 1.6 line height and a readable maximum width around 65ch. Compact cards may reduce their copy below that range on small screens, but never allow text to become unreadably small.

### Shape and depth

- Use medium rounded corners, normally 8–18px.
- Use thin red borders for content cards.
- Use soft black/red shadows, not large opaque black blocks.
- Use red vertical bars beside major section headings.
- Use pale red backgrounds for alternate sections.
- Keep interactive controls visibly distinct from non-interactive cards.

## 4. Public homepage specification

The homepage is `index.html`. It contains a sticky navigation bar, a hero, an image showcase, four narrative/content sections, school cards, eight initiative cards, gated authority areas, modals, and a multi-part footer.

### 4.1 Sticky navigation

The navigation is a `<nav class="navbar">` with:

- PAC logo at the left, linking to `#`.
- Links to About, Journey, Schools, and Initiatives.
- A School Portal route to `pages/school/school.html`.
- A Login link with an inline login SVG icon and the `adminLoginLink` ID.
- Sticky positioning at the top of the viewport.
- A mobile menu button injected by `assets/js/responsive-site.js`.

Desktop navigation is horizontal. On narrow screens, the shared responsive script injects a menu toggle, assigns an ID to the menu, controls `aria-expanded`, and closes the menu when a link is selected or Escape is pressed. The mobile menu must be keyboard reachable and must not create horizontal overflow.

Navigation links use black text on the light theme, red hover underlines, visible keyboard focus outlines, and a white translucent backdrop with blur.

### 4.2 Hero section

The hero is a full-width visual introduction with:

- Small kicker: “Founded in 1996 in Bokakhat, Assam”.
- Main heading: “Prayas Adhyayan Chakra: Fostering Social Justice Through Education and Cultural Preservation”.
- A long organizational summary describing PACB as a non-profit, non-governmental organization founded in Bokakhat, Assam.
- Two primary actions: “Explore Our Schools” linking to `#schools` and “About PACB” linking to `#about-us`.
- A background made from PAC imagery with a light red/white overlay.
- A white content panel with a red accent bar, rounded corners, and a soft shadow.

The hero is intentionally editorial: the title is large, the summary is readable, and the actions are direct. The content panel and text remain stationary while background and decorative effects may animate.

### 4.3 PAC image showcase

The showcase follows the hero and uses the `[data-prayas-showcase]` hook. It contains four images:

1. PAC logo (`assets/images/Prayas/logo.jpg`)
2. Prayas Book Rally image
3. PAC community program image (`prayas.jpeg`)
4. PAC education program image (`prayas2.jpeg`)

Each slide is an image with an accessible alt label. Four dot buttons provide direct navigation. The active slide has `is-active` and `aria-current="true"`.

JavaScript behavior:

- The initial slide is the logo.
- A slide rotates automatically approximately every 3.5 seconds.
- Clicking a dot activates that slide and resets the rotation timer.
- `prefers-reduced-motion: reduce` disables automatic rotation.
- Dots must be real buttons, not clickable decorative elements.

### 4.4 About section

The About section has the ID `about-us` and contains:

- Heading: “Prayas Adhyayan Chakra”.
- Lead paragraph explaining PACB’s beginning as a grassroots study circle serving rural communities.
- Two-column layout on desktop:
  - “Our Mission” story panel with two paragraphs about cultural preservation, marginalized communities, socio-economic improvement, and heritage.
  - “Current Initiatives” highlight panel with a list and a longer summary.
- Four stat cards:
  - 3 Schools
  - 5 Cultural programs
  - 1996 Founded
  - 28+ Years of service

On mobile, the two columns stack and the statistics use a compact 2×2 arrangement. Cards should retain readable spacing and align the numbers consistently.

### 4.5 Journey section

The Journey section has the ID `journey` and presents PACB as a timeline. It contains four timeline entries:

1. 1996 — PACB begins as a grassroots study circle.
2. Early Work — awareness campaigns and textbook distribution.
3. 2004 — establishment of Bokakhat Jatiya Bidyalay near Kaziranga National Park.
4. Today — schools serve remote and riverine communities using scientific and evidence-based educational practices.

Desktop uses a multi-column timeline/card layout. Mobile collapses it to a vertical flow. The year/phase label should be visually prominent in red, while the description remains dark text on a white or pale-red card.

### 4.6 Flagship institution section

The flagship block is an image-and-copy layout for Bokakhat Jatiya Bidyalay:

- Large campus image: `assets/images/SCHOOLS/s1l.png`.
- Heading: “Bokakhat Jatiya Bidyalay: Our Flagship Institution”.
- Three paragraphs describing the school’s location, education levels, academic streams, labs, residential facilities, arts programs, competitions, and higher-education outcomes.

Desktop places the image and copy side by side. Mobile stacks them. The image uses rounded corners and the same tilted media treatment when it is an interactive or linked image.

### 4.7 Our Schools section

The Schools section has the ID `schools` and introduces three school cards:

#### Bokakhat Jatiya Bidyalay

- Image: `assets/images/SCHOOLS/s1l.png`.
- Metadata: Est. 2004; Pre-primary to XII.
- Summary: flagship school with streams, labs, residential support, and co-curricular learning.
- Button: “Open school profile”.
- Data key: `bokakhat`.

#### Mohuramukh Jatiya Bidyalay

- Image: `assets/images/SCHOOLS/s3l.jpg`.
- Metadata: Est. 2015; Pre-primary to X.
- Summary: school founded for the Mohuramukh region with community-focused teaching.
- Button: “Open school profile”.
- Data key: `mohuramukh`.

#### Brahmaputra Jatiya Bidyalay

- Image: `assets/images/SCHOOLS/s2l.png`.
- Metadata: Est. 2006; Pre-primary to X.
- Summary: school along the Dhansiri River serving the local community.
- Button: “Open school profile”.
- Data key: `brahmaputra`.

Interaction design:

- Each image is inside a `.tilted-media` frame.
- The frame has a thick red border, rounded corners, and a default -11deg rotation around the bottom-left corner.
- The child image is rotated 11deg and scaled to 1.2 so the subject remains upright and fills the frame.
- Hover or keyboard focus on the card sets both rotations to 0deg while retaining image scale.
- The clickable button opens the school-detail modal, not a new route.

The three cards appear in a compact horizontal/grid arrangement on mobile. The current requirement is that all three are visible at once at narrow widths, so card image heights and copy sizes are intentionally reduced.

### 4.8 Education, Arts, Literature, Community section

The section has the ID `initiatives` and is a showcase grid containing eight cards:

1. Schools — “Explore the schools” → `pages/school/school.html`
2. Bokakhat Chitrakala Bidyalay — “Explore visual arts” → `bokakhat-chitrakala-bidyalay/chitrakala.html`
3. Prayas Book Rally — “Browse the book rally” → `book-rally/bookrally.html`
4. Computer Education Center — “Open computer learning” → `computer-education/computer.html`
5. Sangeet Kala Academy — “Discover music learning” → `sangeet-kala-academy/sangeet.html`
6. Publications — “Read the publications” → `publications/publications.html`
7. Amar Pathar — “Visit Amar Pathar” → `amar-pathar/amarpathar.html`
8. Prayas Kabya Kanon — “Enter the poetry space” → `kabya-kanan/kabya-kanan.html`

Each card contains:

- A tilted logo frame.
- Initiative title.
- One-sentence summary.
- A named action link with an arrow/launch icon.

Layout:

- Desktop: four columns by two rows.
- Tablet: two columns.
- Mobile: two columns by four rows.

The section uses a pale red editorial background with subtle geometric decoration. Cards are white, rounded, red-bordered, shadowed, and interactive. On hover or focus they lift, strengthen the border, and reveal a faint red overlay. The section heading includes a red vertical marker and uses large responsive type.

## 5. Homepage authority and administration

The homepage includes hidden or login-controlled areas after the public content.

### User Authority

`#userAuthoritySection` is initially hidden or non-visible. After successful user-authority authentication, it displays authority content and access tools.

### Admin Access

`#adminAccessSection` is initially hidden or non-visible. After successful admin authentication, the script renders a role-specific access grid. Accounts include:

- Super Admin
- Bokakhat school admin
- Mohuramukh school admin
- Brahmaputra school admin

Each account has allowed links such as admit-card templates, marksheet generation, and student details. School admins should only see their school’s permitted tools. Super Admin can access cross-school tools.

### Student details

`#admin-student-details-section` is hidden until an authorized admin login. The section includes:

- School selector
- Student-name search
- Class search
- Caste search
- Search, Clear, Reload, and Download CSV buttons
- Record count
- Status text
- Responsive data table

Student data is fetched from published Google Sheets CSV endpoints. The code parses CSV manually, escapes HTML, turns URLs into safe “Open Link” anchors, filters rows, renders results, and exports filtered rows as CSV. Production copies should move credentials and data-source configuration out of client-side JavaScript.

## 6. Authentication and protected flows

`assets/js/authority-login.js` controls the three main login flows.

### Admin login

1. User clicks the header Login link.
2. A modal opens.
3. User selects Login Type.
4. Department login redirects to `departments/department.html`.
5. Admin login reveals the account selector and password input.
6. The chosen account is checked.
7. On success, a role-scoped access grid is rendered and an admin session is stored in localStorage.
8. On failure, the modal displays an error message and selects the password field.

### User authority login

The footer “user-authority” control opens a password modal. Successful authentication reveals the User Authority section. Escape, cancel, and backdrop clicks close the modal, and focus returns to the triggering link.

### Confidential login

The footer Confidential control opens a separate modal. Successful authentication navigates to `confidential.html`. Invalid passwords display an inline error. The modal supports Enter and Escape.

Important security note: the current static implementation contains password logic in browser JavaScript. An exact visual copy can reproduce the flow, but a production implementation must use a server-side authentication service, hashed secrets, sessions, access control, and protected data endpoints.

## 7. School portal specification

`pages/school/school.html` is a separate portal-oriented interface. It uses `school.css`, the shared `assets/css/advanced-theme.css`, `school.js`, and `assets/js/responsive-site.js`.

The portal includes:

- Header with PAC branding and navigation.
- Home/dashboard section.
- Notifications panel populated from Google Sheets.
- Image gallery.
- Schools section with school selection and data-driven content.
- Fee payment section.
- Rankers section populated from CSV data.
- About Us section.
- Footer with quick links, school links, support links, social icons, and login controls.

### School data model

The school JavaScript configuration has three school keys:

- `bokakhat`
- `brahmaputra`
- `mohuramukh`

Each school can define:

- Display name
- Published Google Sheet iframe URL
- Published CSV URL
- Payment-history CSV URL
- Google Form payment URL
- Google Form prefill keys for class, amount, and fee type

The portal reads fee rows, extracts classes, displays monthly/yearly fee values, builds prefilled payment-form URLs, reads previous payment history, and displays ranker data.

### Fee payment behavior

The user selects a school, class, fee type, and amount/details. The app builds a Google Forms URL with prefilled query parameters. Fee amounts should be read from the configured CSV rather than hard-coded in the interface.

### Rankers behavior

Rankers are read from a published CSV. A year selector filters the rows. The renderer supports arbitrary CSV headers and should keep table output safe by escaping values.

## 8. Initiative subpages

### Chitrakala Bidyalay

A fee-payment page with a title, fee structure, fee amount area, and payment interaction. The page uses its own `chitrakala.css` and `chitrakala.js` plus the shared theme and responsive script.

### Book Rally

A publication/reading initiative page with a “Publication Party Balances” table or data panel. It uses `pages/book-rally/book-rally.css` and `pages/book-rally/book-rally.js`.

### Computer Education Center

A content-led program page with:

- Hero headline about computer education and a confident digital generation.
- “What the Center Will Support” section.
- Four support cards: Foundational Skills, Computer Lab Learning, Digital Awareness, Future Pathways.
- “Development Roadmap” with three stages: prepare the learning space, install systems/tools, launch student programs.

### Kabya Kanan

A fee-structure page with monthly fee details and a Google Sheet view. Data is loaded by `kabya-kanan.js`.

### Sangeet Kala Academy

A fee page with live fee details and Google Sheet view. Data is loaded by `sangeet.js`.

### Publications

A publications page with a title, available books section, Prayas Publications content, and dynamic data controlled by `publications.js`.

### Amar Pathar

A party-balance page with a balances table and data controlled by `pages/amar-pathar/amar-pathar.js`.

## 9. Department fund-management system

`departments/department.html` is an internal operational app. It has a login form and role-specific panels.

Head/admin panels include:

- All Requests
- Pending Approvals Queue
- Add Funds to Department
- Assign Payer
- All Transactions
- Global Ledger
- Global Audit Logs

Department-user panels include:

- Create Fund Request
- My Requests
- Transactions I Must Pay
- Transactions I Must Confirm
- My Ledger
- My Audit Logs

The interface uses forms, tables, status labels, approvals, payer assignment, transaction records, ledger views, and audit logs. The system can optionally generate PDFs using jsPDF and jsPDF AutoTable, which are loaded from jsDelivr.

## 10. Admit-card and marksheet tools

The three admit-card HTML files are school-specific generators. They should share a consistent form and print layout while changing the school name and identity details. The expected experience is:

1. Open the generator from the admin access grid.
2. Enter student details.
3. Generate or preview the admit card.
4. Print or save the result.

The marksheet utility follows the same operational pattern for academic-result output.

## 11. Shared responsive behavior

`assets/js/responsive-site.js` is loaded on the homepage and most subpages. It is responsible for:

- Injecting or enhancing mobile navigation toggles.
- Adding `aria-controls` and `aria-expanded` behavior.
- Closing navigation after link selection.
- Closing navigation with Escape.
- Wrapping wide tables in responsive containers.
- Normalizing images and iframes for small screens.
- Increasing form-control usability.
- Applying small text corrections and accessibility normalization.

Required responsive rules:

- No horizontal page overflow at 360px, 390px, 768px, or desktop widths.
- Navigation collapses below approximately 900px.
- The homepage school cards remain visible in a compact 3-card mobile layout.
- The eight initiative cards use two columns on mobile.
- Footer links wrap horizontally as compact pills on mobile.
- Social icons remain in one horizontal row.
- Tables become horizontally scrollable inside a contained wrapper rather than widening the page.
- Images use `max-width: 100%` and maintain appropriate aspect ratios.
- Touch targets should generally be at least 40–44px unless a dense card layout requires a smaller visual label with adequate surrounding clickable area.

## 12. Interaction and accessibility requirements

- Every functional action must use a real `<button>` or `<a>`.
- Every image needs meaningful `alt` text unless it is decorative and explicitly marked `aria-hidden`.
- Modals need `role="dialog"`, `aria-modal="true"`, and a labelled heading.
- Escape closes open modals and menus.
- Focus returns to the triggering control when a modal closes.
- Keyboard focus must be visible with a red or high-contrast outline.
- Reduced motion disables slideshow rotation, tilt transitions, entrance animation, orbiting borders, and smooth scrolling.
- External links should use `target="_blank" rel="noopener noreferrer"` when appropriate.
- Content links should state the next action, such as “Explore the schools” or “Read the publications”.

## 13. Tilted image interaction

For school portraits, initiative logos, and linked project thumbnails:

```css
.tilted-media {
  overflow: hidden;
  border: 8px solid var(--red-accent);
  border-radius: 14px;
  transform: rotate(-11deg);
  transform-origin: bottom left;
  transition: transform 200ms ease-out;
}

.tilted-media > img,
.tilted-media > .initiative-logo-rotator {
  display: block;
  transform: rotate(11deg) scale(1.2);
  transform-origin: center;
  transition: transform 200ms ease-out;
}

.school-card:hover .tilted-media,
.school-card:focus-within .tilted-media,
.initiative-card:hover .tilted-media,
.initiative-card:focus-within .tilted-media {
  transform: rotate(0deg);
}

.school-card:hover .tilted-media > img,
.school-card:focus-within .tilted-media > img,
.initiative-card:hover .tilted-media > img,
.initiative-card:focus-within .tilted-media > img {
  transform: rotate(0deg) scale(1.2);
}
```

The frame and image are separate transform layers. The headline, description, and clickable area remain stationary. Under reduced motion, both transforms must be set to `none` and transitions disabled.

## 14. Footer specification

The homepage footer has four functional areas:

1. Brand/logo and PACB description.
2. Explore links: About, Journey, Schools, Initiatives.
3. Institutions and Connect links.
4. Follow Us social icons.

The bottom row contains copyright, creator attribution, user-authority access, and Confidential access.

Desktop uses a multi-column footer. Mobile uses:

- Compact brand row with a square logo.
- Short description.
- Horizontally wrapping pill-style link groups.
- A single horizontal social icon row.
- Two equal-width authority buttons.
- A darkened copyright strip.

The footer should remain visually dense but readable, with no exposed scrollbar and no horizontal overflow.

## 15. Data and security implementation notes

The current app consumes published Google Sheets CSV/HTML and Google Forms URLs. A rebuild should isolate data-source configuration in one module, for example:

```js
const schoolSources = {
  bokakhat: {
    feeCsvUrl: "...",
    paymentHistoryCsvUrl: "...",
    paymentFormUrl: "...",
    paymentFields: {
      className: "entry....",
      amount: "entry....",
      feeType: "entry...."
    }
  }
};
```

Use `fetch()` with `cache: "no-store"` for live CSV data where freshness matters. Parse quoted CSV values correctly, escape all rendered values, and convert only validated URLs into links.

Do not reproduce client-side passwords in a production rebuild. Replace them with server-side authentication, role-based authorization, secure cookies, CSRF protection, rate limiting, and protected APIs.

## 16. Exact-copy implementation order

1. Create the static route structure and shared asset directory.
2. Build the homepage HTML skeleton and footer.
3. Add the global token system and shared typography.
4. Build hero, showcase, About, Journey, flagship, Schools, and Initiatives sections.
5. Add the tilted-media interaction.
6. Implement the school detail modal and slideshow.
7. Add the responsive navigation script.
8. Build the school portal and connect its page-specific JavaScript.
9. Add initiative pages and their fee/balance data panels.
10. Add authority/admin modals and role-scoped access rendering.
11. Add student CSV filtering and download behavior.
12. Add department fund-management screens.
13. Add admit-card and marksheet generators.
14. Verify all relative links from every nested folder.
15. Test 360px, 390px, 768px, 1024px, and 1440px viewports.
16. Test keyboard navigation, Escape behavior, first-tap links, modal focus return, reduced motion, table overflow, and print output.

## 17. Acceptance checklist

- Homepage loads from `index.html` without a build step.
- All public navigation links resolve to the intended section or page.
- Hero actions scroll to the correct sections.
- Showcase dots switch images and respect reduced motion.
- School cards open the correct detailed modal.
- Initiative cards link to the correct subpages on first tap.
- All eight initiatives are visible in the required desktop/mobile grid.
- Footer links and icons are horizontal/compact on mobile.
- School portal renders notifications, school data, fees, payment links, rankers, and About content.
- Admin and authority modals open, close, and restore focus correctly.
- Student records remain hidden until authorized.
- CSV values are escaped and safe to render.
- Wide tables do not cause page-level horizontal scrolling.
- No viewport tested has horizontal overflow.
- Focus indicators are visible.
- Reduced-motion mode makes images stationary and disables decorative animation.
- Sensitive authentication is moved server-side before production deployment.
