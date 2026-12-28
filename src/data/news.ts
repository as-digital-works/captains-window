/**
 * Aviator's Corner — add an article by adding an object to `posts`.
 * Articles are shown in `order` (lowest first); the home page shows the first 3.
 *
 * `content` is plain text: separate paragraphs with a blank line, start a line with
 * "## " for a sub-heading, or "- " for a bullet point.
 * `coverImage` is a path under /public (ideally a 1600px .webp — see scripts/optimize-media.ps1);
 * `coverPosition` keeps the important part of the photo in frame when it's cropped.
 */
export const NEWS_BASE = "/aviators-corner";
export const NEWS_TITLE = "Aviator's Corner";

export type NewsPost = {
  slug: string;
  title: string;
  order: number;
  /** Optional ISO date, e.g. "2026-11-18". Shown on the card only when set. */
  date?: string;
  /** Short description shown on cards (2 lines) and used as the page's meta description. */
  excerpt: string;
  coverImage: string;
  coverPosition?: string;
  /** Show the cover at 16:9 on the article page instead of 4:3. */
  coverWide?: boolean;
  content: string;
  /** Marks sample posts. Shows a "Sample post" tag until the client replaces it. */
  placeholder?: boolean;
};

const posts: NewsPost[] = [
  {
    slug: "captains-window-aag-philippines",
    title: "A New Pathway for Aspiring Pilots: Captains' Window Partners with AAG, Philippines",
    order: -1,
    excerpt: "Captains' Window India Pvt. Ltd., Gurugram, is now an Authorised Programme Partner of AAG, Philippines, for Ground School Training.",
    coverImage: "/images/aviators-corner/aag-agreement-handshake.webp",
    coverPosition: "object-[40%_center]",
    coverWide: true,
    content: `We have big news for future pilots. Captains' Window India Pvt. Ltd., Gurugram, is now an Authorised Programme Partner of AAG, Philippines, for Ground School Training under its IndiGo Cadet Pilot Programme.

Ground school is where every pilot's journey begins. It builds the knowledge and discipline that cadets carry into flight training and the cockpit.

![Signing the agreement between Captains' Window and AAG, Philippines](/images/aviators-corner/aag-agreement-signing.webp)

## Thinking about becoming a pilot?
Speak to our Gurugram team about the programme and whether it is right for you.

- Call: +91 70345 16000 / +91 70344 16000
- Email: info.gurgaon@captainswindow.in`,
  },
  {
    slug: "future-of-aviation-in-india",
    title: "The Future of Aviation in India: A New Era of Growth and Opportunities",
    order: 0,
    excerpt:
      "With 1,700 aircraft on order, India may need 25,000 to 30,000 more pilots. Here's what the coming decade could mean for aspiring pilots.",
    coverImage: "/images/aviators-corner/future-of-aviation-india.webp",
    coverPosition: "object-[center_60%]",
    content: `India's aviation industry is preparing for a major transformation over the next decade. With airlines expanding their fleets, increasing passenger traffic and growing investment in aviation infrastructure, the country is set to witness significant growth in the coming years.

According to Union Civil Aviation Minister K. Ram Mohan Naidu, India may require an additional 25,000 to 30,000 pilots to operate the 1,700 aircraft currently on order with Boeing and Airbus. This highlights the scale of expansion expected in India's aviation sector over the coming years.

India currently has approximately 8,000 pilots for a fleet of 834 aircraft, although 2,000 to 3,000 pilots are not actively flying. The Minister also highlighted that operating a single aircraft on a regular schedule requires around 10 to 15 pilots, making workforce expansion an important priority.

## Strengthening India's Pilot Training Ecosystem
As the aviation industry grows over the next 10 years, strengthening India's pilot training infrastructure will become increasingly important. Expanding Flying Training Organisations (FTOs), improving training facilities and developing skilled aviation professionals will be essential to meeting future requirements.

The Minister emphasised the need to build a stronger domestic training ecosystem to prepare the next generation of aviation professionals.

## A Promising Future for Aspiring Pilots
India is already witnessing remarkable growth in air travel, with approximately 4.8 lakh passengers travelling by air every day. As more aircraft join airline fleets and connectivity continues to improve, the demand for qualified pilots is expected to rise.

For aspiring pilots, the coming decade could bring significant opportunities to enter the aviation industry. With the right training, preparation and guidance, they can become part of India's next chapter of aviation growth.

The next 10 years could shape a new era for Indian aviation, and today's aspiring pilots could be tomorrow's professionals leading this transformation.`,
  },
  {
    slug: "conventional-vs-cadet-pilot-programme",
    title: "Conventional vs Cadet Pilot Programme",
    order: 1,
    excerpt:
      "Conventional or Cadet Pilot Programme? Both can lead to an airline career, but they differ in structure, investment, selection procedures and career pathways.",
    coverImage: "/images/aviators-corner/conventional-vs-cadet.webp",
    coverPosition: "object-[center_56%]",
    content: `Choosing the right training pathway is one of the most important decisions an aspiring pilot will make. While both the Conventional and Cadet Pilot Programmes can lead to a career as a commercial airline pilot, they differ in structure, investment, selection procedures and career pathways.

## Conventional Pilot Programme
Offers students the flexibility to choose their flying school, training location and pace of training. Upon obtaining their Commercial Pilot Licence (CPL), candidates can apply independently for airline recruitment opportunities.

## Cadet Pilot Programme
An airline-associated, structured training pathway where candidates typically undergo a selection process before commencing training. The programme is designed around the airline's training requirements, with progression subject to successful completion and applicable airline conditions.

Understanding the advantages and challenges of both pathways can help aspiring pilots choose a programme that aligns with their financial capabilities, personal preferences and long-term career aspirations.`,
  },
  {
    slug: "financial-journey-of-becoming-a-pilot",
    title: "Financial Journey of Becoming a Pilot",
    order: 2,
    excerpt:
      "Becoming a pilot is a significant financial commitment. Here's what students and their families should plan for beyond flying training fees.",
    coverImage: "/images/aviators-corner/financial-journey.webp",
    coverPosition: "object-[center_3%]",
    content: `Becoming a pilot is not only a career aspiration but also a significant financial commitment. Understanding the overall investment involved in pilot training is essential for both students and their families.

Beyond flying training fees, aspiring pilots must consider expenses such as ground school, medical examinations, licensing examinations, accommodation, licence conversion, additional flying hours and type rating, where applicable.

Exploring education loans, financing options, payment structures and maintaining a contingency fund can help students prepare financially and avoid unexpected challenges during their training journey.

Proper financial planning is an important step towards a smoother and more sustainable aviation career.`,
  },
  {
    slug: "choosing-the-right-flying-school",
    title: "Choosing the Right Flying School",
    order: 3,
    excerpt:
      "Your choice of flying school shapes the quality, duration and overall experience of your training. Look beyond price and location before you decide.",
    coverImage: "/images/aviators-corner/choosing-flying-school.webp",
    coverPosition: "object-[center_35%]",
    content: `Selecting a flying training organisation is a crucial decision that can significantly influence the quality, duration and overall experience of pilot training.

Rather than making a decision based solely on attractive pricing or geographical location, aspiring pilots should evaluate several important factors:

- Regulatory approvals and licensing requirements
- Aircraft fleet size and serviceability
- Instructor qualifications and student-to-instructor ratio
- Safety standards and maintenance practices
- Weather conditions and flying opportunities
- Average training completion timelines
- Transparency in pricing and refund policies
- Accommodation and student support services
- Licence conversion requirements for overseas training

A well-informed decision can help students minimise unnecessary delays, additional expenses and complications throughout their flying journey.`,
  },
  {
    slug: "aviation-medicals-are-you-fit-to-fly",
    title: "Aviation Medicals – Are You Fit to Fly?",
    order: 4,
    excerpt:
      "Medical fitness is a fundamental requirement for a commercial pilot. Understand the DGCA Class 1 and Class 2 medicals before you commit to training.",
    coverImage: "/images/aviators-corner/aviation-medicals.webp",
    coverPosition: "object-[center_31%]",
    content: `Medical fitness is a fundamental requirement for pursuing a career as a commercial pilot. Aspiring pilots must meet the medical standards prescribed by the Directorate General of Civil Aviation (DGCA) in India.

Understanding the difference between Class 1 and Class 2 medical examinations, along with requirements relating to vision, hearing, cardiovascular health and overall physical fitness, is essential before committing to pilot training.

Contrary to popular belief, wearing spectacles does not automatically disqualify an individual from becoming a pilot, provided they meet the prescribed medical standards.

Obtaining the appropriate medical clearance early in the training journey can help candidates identify potential concerns before making a substantial financial investment.`,
  },
  {
    slug: "life-beyond-the-cockpit",
    title: "Life Beyond the Cockpit",
    order: 5,
    excerpt:
      "A pilot's career goes far beyond flying an aircraft — from responsibility and continuous learning to lifestyle realities and growth towards Captain.",
    coverImage: "/images/aviators-corner/life-beyond-cockpit.webp",
    coverPosition: "object-center",
    content: `A career as a pilot offers exciting opportunities, global exposure and immense professional satisfaction. However, the profession extends far beyond flying an aircraft.

Pilots are responsible for flight planning, weather assessment, operational decision-making, crew coordination and, above all, passenger safety.

Their careers require continuous learning, recurrent training, periodic medical examinations and proficiency assessments.

Aspiring pilots should also understand the realities of irregular working hours, time away from family, fatigue management and the importance of maintaining physical and mental well-being.

From beginning a career as a First Officer to progressing towards becoming a Captain, Training Captain or Examiner, aviation offers numerous opportunities for professional growth.

Becoming a pilot is not simply about earning your wings; it is about embracing a lifelong commitment to professionalism, discipline and excellence.`,
  },
];

export const newsPosts: NewsPost[] = [...posts].sort((a, b) => a.order - b.order);

export function getNewsPost(slug: string) {
  return newsPosts.find((p) => p.slug === slug);
}

export function newsHref(slug: string) {
  return `${NEWS_BASE}/${slug}`;
}

export function formatNewsDate(iso: string) {
  return new Date(`${iso}T00:00:00`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
}
