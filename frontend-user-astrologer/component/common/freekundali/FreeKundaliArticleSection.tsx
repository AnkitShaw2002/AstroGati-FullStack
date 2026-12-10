const NAVAGRAHAS = [
  {
    planet: "Sun",
    meaning: "authority, confidence, father figures, leadership",
  },
  {
    planet: "Moon",
    meaning: "emotions, mental peace, feminine energy, intuition",
  },
  {
    planet: "Mars",
    meaning: "aggression, courage, discipline, action",
  },
  {
    planet: "Mercury",
    meaning: "communication, intelligence, logic, business",
  },
  {
    planet: "Jupiter",
    meaning: "wisdom, spirituality, wealth, teacher, expansion",
  },
  {
    planet: "Venus",
    meaning: "luxury, beauty, desires, relationship, romance, creativity",
  },
  {
    planet: "Saturn",
    meaning: "karma, delays, patience, responsibility",
  },
  {
    planet: "Rahu",
    meaning: "ambition, obsession, foreign influence, unconventional success",
  },
  {
    planet: "Ketu",
    meaning: "spirituality, detachment, past-life karmas, intuition",
  },
];

const COMPARISON_ROWS = [
  {
    feature: "House Representation",
    northIndian: "Houses are fixed",
    southIndian: "Zodiac signs are fixed",
  },
  {
    feature: "Chart Style",
    northIndian: "Diamond-shaped layout",
    southIndian: "Square or rectangular layout",
  },
  {
    feature: "Zodiac Signs",
    northIndian: "Move according to ascendant (lagna)",
    southIndian: "Follows a fixed position",
  },
  {
    feature: "Reading Approach",
    northIndian: "Houses are identified first",
    southIndian: "Signs are identified first",
  },
  {
    feature: "Usage",
    northIndian: "Commonly used in North India",
    southIndian: "Commonly used in South India",
  },
];

const DIVISIONAL_CHARTS = [
  "D2 (Hora): Wealth and finances",
  "D3 (Drekkana): Brothers and sisters and courage",
  "D7 (Saptamsa): Offspring and children",
  "D9 (Navamsa): Marital matters and planetary strength",
  "D10 (Dasamsa): Profession or career",
  "D12 (Dwadasamsa): Ancestry and parents",
  "D16 (Shodasamsa): Comforts and conveyances",
  "D20 (Vimsamsa): Religion and spirituality",
  "D24 (Chaturvimsamsa): Education",
  "D27 (Bhamsa): Strength and weakness",
  "D30 (Trimsamsa): Difficulties and challenges",
  "D60 (Shashtiams): Deeper karmic influences",
];

const HOUSES_LIST = [
  {
    title: "1st House (Lagna or Ascendant): Personality and Self",
    href: "/freekundli/house/first",
    linkLabel: "First house",
    body: "governs your personality, physical appearance, confidence and your life’s purpose. It shows your outlook towards life and how people perceive you in general.",
  },
  {
    title: "2nd House (Dhan Bhava): Wealth and Family",
    href: "/freekundli/house/second",
    linkLabel: "2nd house",
    body: "Everything related to your finances and family life is covered under this house, including your upbringing, speech, savings, and family lineage. A strong will bestow a person with financial health and persuasive communication.",
    afterLink: "",
  },
  {
    title: "3rd House (Sahaj Bhava): Courage and Communication",
    href: "/freekundli/house/third",
    linkLabel: "Third house",
    body: "relates to communication skills, siblings, marketing, media, and short-distance travel. Strong Mars and Mercury in the birth chart positively impact this house.",
  },
  {
    title: "4th House (Sukha Bhava): Home and Comforts",
    href: "/freekundli/house/fourth",
    linkLabel: "Forth house",
    body: "governs domestic happiness, emotional peace, vehicle, property, and mother. Moon’s placement is important for this house.",
  },
  {
    title: "5th House (Trikona or Putra Bhava): Creativity and Children",
    href: "/freekundli/house/fifth",
    linkLabel: "Fifth house",
    body: "overlooks education, creativity, romance, children, and speculative gains. Jupiter’s presence here provides academic success and wisdom.",
  },
  {
    title: "6th House (Shatru Bhava): Health and Challenges",
    href: "/freekundli/house/sixth",
    linkLabel: "Sixth house",
    body: "deals with enemies, diseases, debts, competition, and discipline. If this ‘house of suffering’ is strong in a horoscope, a person becomes resilient and successful in competitive careers.",
  },
  {
    title: "7th House (Yuvati Bhava): Marriage and Partnerships",
    href: "/freekundli/house/seventh",
    linkLabel: "Seventh house",
    body: "covers marriage, spouse, partnerships, and public relationships. The position of Venus, Jupiter, and the 7th lord will determine the strength of this house.",
  },
  {
    title: "8th House (Aayu Bhava): Transformation and Secrets",
    href: "/freekundli/house/eighth",
    linkLabel: "Eighth house",
    body: "governs research, sudden changes, hidden wealth, occult sciences, and deep transformations. With Saturn as its natural ruler, this house also symbolises karma and longevity.",
  },
  {
    title: "9th House (Bhagya or Dharma Bhava): Fortune and Dharma",
    href: "/freekundli/house/ninth",
    linkLabel: "9th house",
    body: "This is the house of luck, higher education, spirituality, father, and long-distance travel. Ruled by Jupiter, a strong protects a person during difficult times.",
  },
  {
    title: "10th House (Karma Bhava): Career and Karma",
    href: "/freekundli/house/tenth",
    linkLabel: "Tenth house",
    body: "is the most important house to understand your career, social status, public image, and authority. It is strongly governed by the Sun and Saturn.",
  },
  {
    title: "11th House (Labha Bhava): Gains and Networking",
    href: "/freekundli/house/eleventh",
    linkLabel: "Eleventh house",
    body: "represents income, financial gains, social circles, ambitions, desires, and fulfilment.",
  },
  {
    title: "12th House (Vyaya Bhava): Spirituality and Foreign Connections",
    href: "/freekundli/house/twelfth",
    linkLabel: "Twelth house",
    body: "governs spiritual liberation (moksha), expenses, foreign settlement, meditation, isolation, and sleep. It is stronger in the birth chart of people with an interest in spirituality and those working abroad.",
  },
];

const SOFTWARE_ADVANTAGES = [
  {
    bold: "Get a detailed Kundli report:",
    text: "Receive a 50+ page Kundli PDF covering different aspects of your life.",
  },
  {
    bold: "Access your Kundli for free:",
    text: "You can check out your Kundli without paying for the basic report.",
  },
  {
    bold: "Easy understanding of your chart:",
    text: "The report is designed to be comprehensive without requiring extensive knowledge of Vedic astrology.",
  },
  {
    bold: "Explore important aspects of your Kundli:",
    text: "The report covers key planetary positions, houses, yogas, and other relevant aspects of your birth chart.",
  },
  {
    bold: "Check doshas:",
    text: "You can also see if there are any Doshas in your Kundli, such as Mangal Dosha, and their impact.",
  },
  {
    bold: "Explore marriage-related factors:",
    text: "The information provided helps you understand factors related to marriage and relationships.",
  },
  {
    bold: "Navamsa (D9) Chart & Dasha Periods:",
    text: "Both are important considerations when interpreting a Kundli.",
  },
  {
    bold: "Consult an astrologer when you need personalised guidance:",
    text: "If you are stuck and want a better understanding of your birth chart, you can connect with an expert Vedic Astrologer through chat or call.",
  },
];

const REQUIRED_DETAILS = [
  {
    bold: "Date of Birth:",
    text: "Your birth date will help determine the planetary positions and their influence present at the time of your birth.",
  },
  {
    bold: "Time of Birth:",
    text: "You need your exact time of birth to calculate your Lagna/Ascendant, houses, doshas, and other key elements of your Kundli.",
  },
  {
    bold: "Place of Birth:",
    text: "Your birthplace provides the geographic coordinates and local time needed to accurately calculate and interpret your Kundli.",
  },
];

const EXPLORE_AREAS = [
  {
    bold: "Life & Personality:",
    text: "Understand your inherent nature, strengths, weaknesses, and key patterns through your horoscope.",
  },
  {
    bold: "Career & Finance:",
    text: "Analyse your career traits, business possibilities, financial trends, and periods of transformation.",
  },
  {
    bold: "Marriage & Relations:",
    text: "Learn about relationships, marriage prospects, and other relevant factors analysed through the Kundli analysis.",
  },
  {
    bold: "Health & Wellness:",
    text: "Review astrological indicators related to health and different stages of life.",
  },
  {
    bold: "Dasha & Important Life Periods:",
    text: "Learn about Dasha periods ruled by planets and how they can affect different spheres of your life.",
  },
  {
    bold: "Dosha & Remedies:",
    text: "Know the Doshas, the influences of planets in astrology, and possible remedies, prayers, or practices for them.",
  },
];

export default function FreeKundaliArticleSection() {
  return (
    <section
      aria-label="Free Kundli guide"
      className="kundli-info-section kundli-guide-section"
    >
      <div className="section-inner kundli-guide-inner">
        <div className="kundli-guide-heading">
          <span className="kundli-info-kicker">Your birth chart, explained</span>
          <h2>Make the most of your Kundli</h2>
          <p>
            Learn what you need to create your chart and the life areas it can help you explore.
          </p>
        </div>

        <section
          className="kundli-info-panel"
          aria-labelledby="kundli-details-title"
        >
          <div className="kundli-info-panel-heading">
            <span className="kundli-info-number">01</span>
            <div>
              <h3 id="kundli-details-title">What you need to generate your Kundli</h3>
              <p>Three accurate birth details help calculate your chart.</p>
            </div>
          </div>
          <ul className="kundli-info-grid kundli-info-grid-three">
            {REQUIRED_DETAILS.map((item, index) => (
              <li
                className="kundli-info-item"
                key={item.bold}
              >
                <span className="kundli-info-item-number">0{index + 1}</span>
                <div>
                  <h4>{item.bold.replace(":", "")}</h4>
                  <p>{item.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section
          className="kundli-info-panel"
          aria-labelledby="kundli-explore-title"
        >
          <div className="kundli-info-panel-heading">
            <span className="kundli-info-number">02</span>
            <div>
              <h3 id="kundli-explore-title">Areas you can explore with your Kundli</h3>
              <p>Your birth chart offers insight into life patterns and planetary influences.</p>
            </div>
          </div>
          <ul className="kundli-info-grid kundli-info-grid-three">
            {EXPLORE_AREAS.map((item) => (
              <li
                className="kundli-info-item"
                key={item.bold}
              >
                <span
                  className="kundli-info-spark"
                  aria-hidden="true"
                >
                  &#10022;
                </span>
                <div>
                  <h4>{item.bold.replace(":", "")}</h4>
                  <p>{item.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </section>
  );
}
