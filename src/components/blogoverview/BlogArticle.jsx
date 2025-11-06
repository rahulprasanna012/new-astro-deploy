import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

// ✅ All Blogs Data
const blogsData = [
  {
    id: "blog_001",
    title: "The Sun - Vimshottari Mahadasha",
    image_url: "https://ik.imagekit.io/iufkpclvp/Hitam-astro/Image.png",
    sections: [
      {
        heading: "Introduction",
        content: "In Vedic astrology, the Vimshottari Dasha system is one of the most widely used methods to predict the timeline of events in an individual's life. Among the planetary periods, the Sun Mahadasha is considered highly influential because the Sun is the natural significator of the soul (Atma), authority, father, government, recognition, and vitality. The Sun's Mahadasha lasts for 6 years in the Vimshottari cycle. This period can bring powerful transformations in a person's life, depending on the Sun's placement in their birth chart, its strength, house ownership, and aspects.",
      },
      {
        heading: "The Sun in Vedic Astrology",
        subsections: [
          {
            subheading: "Positive Attributes",
            content: ["Leadership qualities", "Courage and confidence", "Vitality and health", "Recognition and authority", "Spiritual awakening"],
          },
          {
            subheading: "Negative Attributes",
            content: ["Ego clashes and arrogance", "Struggles with authority or father figures", "Health problems related to eyes, heart, or bones", "Lack of confidence and low self-esteem"],
          },
        ],
      },
      {
        heading: "Duration of the Sun Mahadasha",
        content: "The Sun Mahadasha runs for 6 years in the Vimshottari Dasha cycle. During these six years, the native may face situations that highlight their ego, leadership, vitality, and relationships with authority figures.",
      },
      {
        heading: "General Effects of Sun Mahadasha",
        subsections: [
          {
            subheading: "Positive Effects",
            content: ["Growth in Career – Opportunities for leadership roles, recognition at work, and promotions.", "Government and Authority – Support from government or influential people.", "Confidence and Willpower – A boost in self-esteem and the courage to face challenges.", "Spiritual Growth – A deeper connection to the soul, self-realization, and dharmic activities."],
          },
          {
            subheading: "Negative Effects",
            content: ["Ego Problems – Conflicts due to arrogance, pride, or stubbornness.", "Relationship Strains – Issues with father, bosses, or male authority figures.", "Health Concerns – Fatigue, eye problems, headaches, or blood pressure issues.", "Financial Instability – Sudden expenses or loss of wealth if the Sun is weak."],
          },
        ],
      },
      {
        heading: "Effects of Sun Mahadasha Based on Houses",
        table: {
          columns: ["House", "Effects"],
          rows: [
            ["1st House", "Brings confidence, authority, leadership, but may create ego issues."],
            ["2nd House", "Gains in wealth and speech improvement, but conflicts in family."],
            ["3rd House", "Courage, communication skills, success in writing or media."],
            ["4th House", "Property and vehicle gains, but possible conflicts with mother."],
            ["5th House", "Good for education, creativity, children, and love life."],
            ["6th House", "Victory over enemies, legal matters resolved, but health challenges."],
            ["7th House", "Impact on marriage and partnerships, ego clashes in relationships."],
            ["8th House", "Sudden transformations, obstacles, spiritual awakening."],
            ["9th House", "Growth in luck, higher education, spiritual blessings, father's support."],
            ["10th House", "Career advancement, recognition, government-related gains."],
            ["11th House", "Fulfillment of desires, gains through social circle and network."],
            ["12th House", "Spirituality, foreign travels, expenses, isolation or detachment."],
          ],
        },
      },
      {
        heading: "Antardasha (Sub-Periods) in Sun Mahadasha",
        table: {
          columns: ["Sub-Period", "Effects"],
          rows: [
            ["Sun/Sun", "Strong focus on self, career, recognition. Ego issues may rise."],
            ["Sun/Moon", "Emotional highs and lows; relationship with mother highlighted."],
            ["Sun/Mars", "Courage, energy, property gains, but anger and conflicts possible."],
            ["Sun/Mercury", "Growth in learning, communication, and business."],
            ["Sun/Jupiter", "Wisdom, guidance, spiritual progress, financial stability."],
            ["Sun/Venus", "Focus on love, relationships, creativity, luxury."],
            ["Sun/Saturn", "Challenges, delays, struggles with authority and health."],
            ["Sun/Rahu", "Sudden changes, unexpected opportunities or losses."],
            ["Sun/Ketu", "Spiritual detachment, isolation, karmic lessons."],
          ],
        },
      },
      {
        heading: "Sun Mahadasha and Career",
        content: "For professionals, the Sun Mahadasha can be highly transformative. Those in government jobs, politics, administration, defense, and leadership roles benefit the most. Entrepreneurs may also gain recognition and stability.",
      },
      {
        heading: "Sun Mahadasha and Relationships",
        content: "Relationships with father, elders, and authority figures are especially tested. The native may either develop a stronger bond with their father or face misunderstandings.",
      },
      {
        heading: "Remedies for a Difficult Sun Mahadasha",
        content: ["Worship Lord Surya – Offer water (Arghya) to the rising Sun daily.", "Chant Sun Mantras – Recite the mantra Om Suryaya Namah 108 times.", "Wear Ruby Gemstone – If astrologically recommended, wear a natural ruby.", "Practice Humility – Control ego, practice gratitude, and respect authority.", "Charity – Donate wheat, copper, jaggery, and red clothes on Sundays.", "Fasting – Observe fasts on Sundays to strengthen the Sun's energy."],
      },
      {
        heading: "Conclusion",
        content: "The Sun Mahadasha in Vimshottari Dasha is a period of transformation, self-discovery, and authority. With the right remedies, self-awareness, and humility, it can become a powerful time for personal and spiritual evolution.",
      },
    ],
  },
  {
    id: "blog_002",
    title: "Mahadasha of Planets – Vimshottari Dasha System",
    image_url: "https://ik.imagekit.io/iufkpclvp/Hitam-astro/Image.png",
    sections: [
      {
        heading: "Introduction",
        content: "In Vedic astrology, a Mahadasha is a planetary period that strongly influences an individual's life. The Vimshottari Dasha system, one of the most widely used timing methods, assigns specific durations to each planet. During a planet's Mahadasha, its energies, strengths, and weaknesses manifest prominently, shaping experiences in career, relationships, health, and personal growth. Understanding Mahadashas helps in predicting key life events and planning remedies for challenges."
      },
      {
        heading: "Duration of Mahadashas in Vimshottari Dasha",
        table: {
          columns: ["Planet", "Duration (Years)"],
          rows: [
            ["Ketu", "7"],
            ["Venus", "20"],
            ["Sun", "6"],
            ["Moon", "10"],
            ["Mars", "7"],
            ["Rahu", "18"],
            ["Jupiter", "16"],
            ["Saturn", "19"],
            ["Mercury", "17"]
          ]
        }
      },
      {
        heading: "Effects of Different Planetary Mahadashas",
        subsections: [
          {
            subheading: "Ketu Mahadasha (7 years)",
            content: ["Promotes spirituality, detachment, and introspection. Can bring confusion, isolation, or unexpected changes if Ketu is weak."]
          },
          {
            subheading: "Venus Mahadasha (20 years)",
            content: ["Encourages luxury, romance, creativity, and artistic pursuits. Weak Venus may result in indulgence, relationship conflicts, or health issues."]
          },
          {
            subheading: "Sun Mahadasha (6 years)",
            content: ["Focuses on authority, leadership, career recognition, and confidence. Weak Sun can lead to ego clashes, health problems, and conflicts with authority figures."]
          },
          {
            subheading: "Moon Mahadasha (10 years)",
            content: ["Enhances emotions, nurturing, creativity, and intuition. Weak Moon can cause mood swings, instability, or over-sensitivity."]
          },
          {
            subheading: "Mars Mahadasha (7 years)",
            content: ["Boosts courage, energy, ambition, and property gains. Afflicted Mars may lead to aggression, conflicts, accidents, or impulsive decisions."]
          },
          {
            subheading: "Rahu Mahadasha (18 years)",
            content: ["Brings intense experiences, sudden changes, and unconventional opportunities. When negative, it may cause confusion, fear, or instability."]
          },
          {
            subheading: "Jupiter Mahadasha (16 years)",
            content: ["Gives wisdom, knowledge, career and financial growth, and spiritual progress. Weak Jupiter may lead to laziness, false hopes, or missed opportunities."]
          },
          {
            subheading: "Saturn Mahadasha (19 years)",
            content: ["Rewards discipline, hard work, and patience. Afflicted Saturn may bring hardships, delays, and health challenges."]
          },
          {
            subheading: "Mercury Mahadasha (17 years)",
            content: ["Enhances communication, intellect, trade, and analytical skills. Weak Mercury may cause restlessness, anxiety, or miscommunication."]
          }
        ]
      },
      {
        heading: "Influence of Mahadasha on Life Areas",
        content: "Career – The Mahadasha planet indicates opportunities and challenges in professional life. Relationships – Venus and Moon Mahadasha highlight love and family, whereas Rahu or Saturn may test relationships. Health – Each planet impacts physical and mental health differently. Strong planets boost vitality, while afflicted ones bring health concerns. Spirituality – Ketu, Jupiter, and Saturn Mahadashas often trigger spiritual growth and karmic lessons."
      },
      {
        heading: "Remedies for Challenging Mahadashas",
        content: ["Mantras – Chanting mantras of the ruling planet strengthens its energy.", "Gemstones – Wearing gemstones (only if recommended by a learned astrologer) can balance planetary influences.", "Charity – Donating specific items related to planets helps reduce afflictions.", "Fasting and Worship – Observing fasts and praying to deities linked with planets brings relief.", "Lifestyle Balance – Practicing humility, discipline, and meditation helps during challenging times."]
      },
      {
        heading: "Conclusion",
        content: "The Mahadasha of planets is a powerful astrological concept that reveals the timeline of karmic experiences in life. Each planet brings unique opportunities and lessons—some favor material success, while others guide toward spiritual evolution. Rather than fearing difficult Mahadashas, one should embrace them as phases of growth. With awareness, remedies, and self-discipline, every planetary period can be transformed into a journey of self-discovery and progress."
      }
    ]
  },
  {
    id: "blog_003",
    title: "Career Astrology - Planets That Decide Your Profession",
    image_url: "https://ik.imagekit.io/iufkpclvp/Hitam-astro/Image.png",
    sections: [
      {
        heading: "Introduction",
        content: "Choosing the right career is one of the most important decisions in life. While skills, education, and opportunities matter, Vedic astrology believes that planetary positions in a birth chart strongly influence professional choices and success. Some planets support creative fields, while others encourage technical, administrative, or spiritual careers. By understanding the role of planets in career astrology, we can gain insights into our strengths and align our career path with cosmic energies."
      },
      {
        heading: "The Role of Astrology in Career Decisions",
        content: "In Vedic astrology, the 10th house (house of profession), the 6th house (work environment), and the 2nd house (wealth) are crucial in determining career paths. The Lord of the 10th house, its association with other planets, and the strength of major planets like Sun, Mercury, Jupiter, and Saturn help astrologers predict suitable professions. Additionally, the D-9 (Navamsa) chart and D-10 (Dasamsa) chart give deeper insights into career success and long-term stability."
      },
      {
        heading: "Key Planets That Influence Careers",
        subsections: [
          {
            subheading: "Sun – Authority and Government Careers",
            content: ["Represents power, authority, leadership, and recognition. Strong Sun in the 10th house favors government services, politics, corporate leadership, defense, and law enforcement. Weak Sun may cause struggles with recognition or authority issues."]
          },
          {
            subheading: "Moon – Creativity and Public Relations",
            content: ["Rules emotions, imagination, and public connections. Supports careers in writing, poetry, arts, nursing, hospitality, public relations, media, and tourism. Afflicted Moon may lead to mood swings or unstable career paths."]
          },
          {
            subheading: "Mars – Energy, Engineering, and Defense",
            content: ["Signifies courage, determination, and technical abilities. Favors engineering, military, sports, real estate, and construction. Afflicted Mars may cause impatience, conflicts, or accidents."]
          },
          {
            subheading: "Mercury – Business, Communication, and Technology",
            content: ["Governs intelligence, communication, and analytical skills. Leads to success in business, trade, writing, teaching, IT, finance, and communication-related fields. Weak Mercury may hinder decision-making or communication."]
          },
          {
            subheading: "Jupiter – Education, Law, and Spiritual Careers",
            content: ["Planet of wisdom, ethics, and expansion. Favors teaching, law, spiritual guidance, counseling, and finance. Afflicted Jupiter may cause overconfidence or wrong career decisions."]
          },
          {
            subheading: "Venus – Arts, Media, and Luxury Industries",
            content: ["Signifies beauty, creativity, and luxury. Supports careers in arts, music, acting, fashion, media, hospitality, and luxury industries. Weak Venus may cause instability in creative careers."]
          },
          {
            subheading: "Saturn – Hard Work, Service, and Discipline",
            content: ["Planet of patience and discipline. Favors engineering, mining, agriculture, judiciary, and social service. Weak Saturn may bring delays, struggles, or dissatisfaction."]
          },
          {
            subheading: "Rahu – Foreign, Technology, and Unconventional Careers",
            content: ["Known for ambition and unconventional paths. Supports foreign jobs, tech, research, politics, media, aviation, and import-export. Afflicted Rahu may bring instability or stress."]
          },
          {
            subheading: "Ketu – Spirituality and Research",
            content: ["Represents detachment, spirituality, and hidden knowledge. Favors spiritual leadership, research, healing professions, occult sciences, and mystical fields."]
          }
        ]
      },
      {
        heading: "How Mahadasha Affects Career",
        content: "The ruling Mahadasha often brings major career shifts. For example, Sun Mahadasha may bring promotions and authority, Mercury Mahadasha boosts business or IT careers, Saturn Mahadasha provides stability after initial struggles, and Rahu Mahadasha may create sudden rises or changes in career. Thus, Mahadasha plays a crucial role in timing career events."
      },
      {
        heading: "Remedies for Career Growth in Astrology",
        content: ["Chanting mantras of career-related planets (e.g., 'Om Suryaya Namah' for Sun)", "Wearing gemstones like ruby, emerald, or blue sapphire (only after expert guidance)", "Donating items related to planets on specific days", "Fasting and worship", "Maintaining discipline, humility, and ethics in professional life"]
      },
      {
        heading: "Conclusion",
        content: "In Vedic astrology, the planets play a vital role in shaping careers. From the Sun's leadership energy to Mercury's intellect and Saturn's discipline, each planet guides us toward specific professions. By analyzing planetary positions, house lords, and Mahadashas, astrology provides valuable insights into career choices and timing of success. While planets influence destiny, human effort and persistence are equally important for achieving professional success and fulfillment."
      }
    ]
  },
  {
    id: "blog_004",
    title: "Astrology For Wealth - Planets That Bring Financial Prosperity",
    image_url: "https://ik.imagekit.io/iufkpclvp/Hitam-astro/Image.png",
    sections: [
      {
        heading: "Introduction",
        content: "Wealth and financial stability are some of the most sought-after goals in life. While hard work and opportunities play an important role, Vedic astrology suggests that planetary influences also shape financial prosperity. Certain planets, when strong and well-placed in a birth chart, bless individuals with abundance, while weak or afflicted planets may create financial struggles. This blog explores which planets bring wealth, the role of astrological houses, and remedies to enhance financial prosperity."
      },
      {
        heading: "The Role of Planets in Wealth Creation",
        content: "Planets represent energies that influence different areas of life. For wealth, the most important planets are Jupiter, Venus, Mercury, Moon, Sun, and Saturn. Each contributes uniquely depending on their placement and strength in the horoscope."
      },
      {
        heading: "Key Planets That Influence Wealth",
        subsections: [
          {
            subheading: "Jupiter – The Planet of Fortune",
            content: ["A strong Jupiter blesses with financial stability, wise investments, guidance from mentors, and spiritual-material balance. Afflicted Jupiter may lead to poor financial decisions or debts. Best placements for wealth: 2nd, 5th, 9th, 11th houses."]
          },
          {
            subheading: "Venus – The Planet of Luxury and Prosperity",
            content: ["Rules beauty, luxury, pleasures, and material comforts. Favors artists, designers, entertainers, and businesspersons in luxury sectors. Weak Venus may cause financial instability due to overindulgence or relationship expenses. Best placements: 2nd, 4th, 7th, 11th houses."]
          },
          {
            subheading: "Mercury – The Planet of Business and Communication",
            content: ["Governs intelligence, trade, and analytical skills. Ensures success in business, writing, IT, finance, and communication. Weak Mercury may lead to miscommunication or trade losses. Best placements: 2nd, 6th, 10th, 11th houses."]
          },
          {
            subheading: "Sun – The Planet of Recognition and Authority",
            content: ["Represents authority, fame, and government connections. Brings wealth through leadership, government jobs, and societal recognition. Weak Sun may cause financial instability. Best placements: 2nd, 9th, 10th houses."]
          },
          {
            subheading: "Saturn – The Planet of Hard Work and Stability",
            content: ["Provides long-term financial stability and success through discipline. Favors labor, engineering, mining, and judiciary careers. Weak Saturn may delay wealth accumulation. Best placements: 2nd, 6th, 11th houses."]
          },
          {
            subheading: "Rahu – The Planet of Sudden Gains",
            content: ["Can bring unexpected wealth, foreign income, or success in unconventional fields. May also cause sudden losses if not well-placed."]
          },
          {
            subheading: "Ketu – Spiritual Wealth",
            content: ["Promotes detachment from material gains but can bless with spiritual prosperity, research success, and hidden wealth."]
          }
        ]
      },
      {
        heading: "Astrological Houses and Wealth",
        content: "Certain houses are crucial for financial prosperity: 2nd house (money, savings), 5th house (investments, creativity), 7th house (partnerships, business), 9th house (fortune, luck), 10th house (career income), 11th house (gains, profits). Benefic planets like Jupiter, Venus, or Mercury in these houses strengthen wealth creation."
      },
      {
        heading: "Wealth and Mahadasha Influence",
        content: "The Mahadasha a person is undergoing significantly impacts financial prosperity. Jupiter Mahadasha brings expansion, Venus favors luxury and material growth, Mercury boosts trade and finance, Saturn ensures steady progress, and Rahu can bring sudden wealth or instability."
      },
      {
        heading: "Remedies for Financial Prosperity",
        subsections: [
          {
            subheading: "Worship and Mantras",
            content: ["Sun – Chant Om Suryaya Namah on Sundays", "Jupiter – Om Brihaspataye Namah on Thursdays", "Venus – Om Shukraya Namah on Fridays", "Mercury – Om Budhaya Namah on Wednesdays"]
          },
          {
            subheading: "Gemstones (Expert Guidance Needed)",
            content: ["Ruby for Sun", "Yellow Sapphire for Jupiter", "Diamond for Venus", "Emerald for Mercury"]
          },
          {
            subheading: "Charity",
            content: ["Donate wheat, rice, or ghee on auspicious days", "Support students, priests, or the needy"]
          },
          {
            subheading: "Lifestyle Practices",
            content: ["Maintain discipline in financial planning", "Avoid greed and shortcuts", "Respect elders and spiritual teachers"]
          }
        ]
      },
      {
        heading: "Conclusion",
        content: "In Vedic astrology, planets play a vital role in wealth creation. Jupiter, Venus, Mercury, Moon, Sun, and Saturn are key influencers, while the 2nd, 5th, 9th, 10th, and 11th houses form the foundation of wealth. Strong planetary alignment brings prosperity, while challenges from weak planets can be mitigated with remedies, discipline, and conscious financial planning. Understanding astrological influences helps attract wealth wisely for long-term happiness and growth."
      }
    ]
  },
  {
    id: "blog_005",
    title: "Yearly Predictions 2026 – What the Stars Say for Each Zodiac",
    image_url: "https://ik.imagekit.io/iufkpclvp/Hitam-astro/Image.png",
    sections: [
      {
        heading: "Introduction",
        content: "As we step into 2026, the cosmic energies are shifting, bringing new opportunities, lessons, and transformations for each zodiac sign. Astrology helps us understand how planetary movements influence careers, relationships, health, and overall growth. This year, major transits of Saturn, Jupiter, and Rahu-Ketu will shape the destiny of individuals across all zodiac signs."
      },
      {
        heading: "Aries (March 21 – April 19)",
        subsections: [
          { subheading: "Career", content: ["Promotions and leadership roles are possible. Business growth will be steady."] },
          { subheading: "Finance", content: ["Savings improve; investments bring good returns."] },
          { subheading: "Love", content: ["Relationships deepen, but avoid impatience with partners."] },
          { subheading: "Health", content: ["Focus on fitness and avoid stress-related issues."] }
        ]
      },
      {
        heading: "Taurus (April 20 – May 20)",
        subsections: [
          { subheading: "Career", content: ["Opportunities in creative and luxury industries."] },
          { subheading: "Finance", content: ["Stable income but avoid risky investments."] },
          { subheading: "Love", content: ["Romance flourishes; singles may find a long-term partner."] },
          { subheading: "Health", content: ["Pay attention to digestive health and overall lifestyle."] }
        ]
      },
      {
        heading: "Gemini (May 21 – June 20)",
        subsections: [
          { subheading: "Career", content: ["Great year for writers, media, and marketing professionals."] },
          { subheading: "Finance", content: ["Moderate gains; focus on financial planning."] },
          { subheading: "Love", content: ["Misunderstandings may arise—communicate openly."] },
          { subheading: "Health", content: ["Stay active; minor respiratory concerns possible."] }
        ]
      },
      {
        heading: "Cancer (June 21 – July 22)",
        subsections: [
          { subheading: "Career", content: ["Job security improves; recognition from higher authorities."] },
          { subheading: "Finance", content: ["Real estate or property gains are highlighted."] },
          { subheading: "Love", content: ["Married couples enjoy harmony; singles may meet someone special."] },
          { subheading: "Health", content: ["Maintain a healthy work-life balance."] }
        ]
      },
      {
        heading: "Leo (July 23 – August 22)",
        subsections: [
          { subheading: "Career", content: ["Success in leadership roles; great year for entrepreneurs."] },
          { subheading: "Finance", content: ["Unexpected financial gains; good period for investments."] },
          { subheading: "Love", content: ["Love life blossoms; chances of marriage for singles."] },
          { subheading: "Health", content: ["Energy levels remain high; maintain a healthy routine."] }
        ]
      },
      {
        heading: "Virgo (August 23 – September 22)",
        subsections: [
          { subheading: "Career", content: ["Progress through consistency and effort."] },
          { subheading: "Finance", content: ["Good gains but avoid over-analyzing investments."] },
          { subheading: "Love", content: ["Emotional connections strengthen; communication is key."] },
          { subheading: "Health", content: ["Focus on mental well-being and relaxation techniques."] }
        ]
      },
      {
        heading: "Libra (September 23 – October 22)",
        subsections: [
          { subheading: "Career", content: ["Teamwork brings success; collaborations will flourish."] },
          { subheading: "Finance", content: ["Financial balance improves; avoid unnecessary spending."] },
          { subheading: "Love", content: ["A romantic year; strong chances of engagement or marriage."] },
          { subheading: "Health", content: ["Stay active and avoid overindulgence."] }
        ]
      },
      {
        heading: "Scorpio (October 23 – November 21)",
        subsections: [
          { subheading: "Career", content: ["Unexpected changes may lead to better prospects."] },
          { subheading: "Finance", content: ["Gains through inheritance or joint ventures."] },
          { subheading: "Love", content: ["Relationships may face ups and downs; patience required."] },
          { subheading: "Health", content: ["Focus on mental strength; meditation is beneficial."] }
        ]
      },
      {
        heading: "Sagittarius (November 22 – December 21)",
        subsections: [
          { subheading: "Career", content: ["Career advancements, foreign opportunities, or higher studies."] },
          { subheading: "Finance", content: ["Steady growth; great time for investments."] },
          { subheading: "Love", content: ["Love life blossoms; harmony in family matters."] },
          { subheading: "Health", content: ["Good overall health; outdoor activities benefit you."] }
        ]
      },
      {
        heading: "Capricorn (December 22 – January 19)",
        subsections: [
          { subheading: "Career", content: ["Consistency and dedication bring recognition."] },
          { subheading: "Finance", content: ["Stable income; avoid shortcuts to wealth."] },
          { subheading: "Love", content: ["Relationships deepen, but avoid emotional rigidity."] },
          { subheading: "Health", content: ["Watch over bones and joints; regular exercise helps."] }
        ]
      },
      {
        heading: "Aquarius (January 20 – February 18)",
        subsections: [
          { subheading: "Career", content: ["Great year for tech, research, and start-ups."] },
          { subheading: "Finance", content: ["Financial growth through unexpected sources."] },
          { subheading: "Love", content: ["Singles may meet someone unique; married couples grow closer."] },
          { subheading: "Health", content: ["Energy levels are high; meditation helps balance."] }
        ]
      },
      {
        heading: "Pisces (February 19 – March 20)",
        subsections: [
          { subheading: "Career", content: ["Recognition in professional life; success in creative fields."] },
          { subheading: "Finance", content: ["Strong financial growth; wise investments bring stability."] },
          { subheading: "Love", content: ["Romantic life blossoms; a great year for commitment."] },
          { subheading: "Health", content: ["Focus on emotional health; yoga and meditation are beneficial."] }
        ]
      },
      {
        heading: "Key Planetary Highlights of 2026",
        content: "Saturn continues its influence on discipline, responsibility, and long-term gains. Jupiter supports expansion, prosperity, and spiritual growth. Rahu-Ketu may bring unexpected changes in career and relationships. Eclipses in 2026 will push individuals to re-evaluate priorities."
      },
      {
        heading: "Remedies for a Prosperous 2026",
        content: ["Chant Gayatri Mantra daily for Sun blessings", "Offer prayers to Lord Vishnu on Thursdays for Jupiter's grace", "Worship Goddess Lakshmi on Fridays for financial stability", "Practice meditation and yoga for overall well-being"]
      },
      {
        heading: "Conclusion",
        content: "The year 2026 brings opportunities, challenges, and transformations for every zodiac sign. Astrology offers guidance, but ultimate results depend on actions. With the right mindset and remedies, one can turn 2026 into a year of success, happiness, and prosperity."
      }
    ]
  },
  {
    id: "blog_006",
    title: "Personality Traits of 12 Zodiac Signs in Vedic Astrology",
    image_url: "https://ik.imagekit.io/iufkpclvp/Hitam-astro/Image.png",
    sections: [
      {
        heading: "Introduction",
        content: "In Vedic astrology, the zodiac signs (Rashis) reveal the core essence of an individual's personality. Each sign is ruled by a specific planet and associated with unique characteristics, strengths, and weaknesses. By understanding these traits, we gain deeper insights into behavior, relationships, career choices, and life patterns."
      },
      {
        heading: "Aries (Mesha Rashi) – The Leader",
        subsections: [
          { subheading: "Element", content: ["Fire"] },
          { subheading: "Ruling Planet", content: ["Mars"] },
          { subheading: "Symbol", content: ["Ram"] },
          { subheading: "Strengths", content: ["Determined, bold, adventurous"] },
          { subheading: "Weaknesses", content: ["Impulsive, impatient, sometimes aggressive"] },
          { subheading: "Personality", content: ["Independent, energetic, and enthusiastic, Aries people inspire others with their fearless approach to life."] }
        ]
      },
      {
        heading: "Taurus (Vrishabha Rashi) – The Stable Provider",
        subsections: [
          { subheading: "Element", content: ["Earth"] },
          { subheading: "Ruling Planet", content: ["Venus"] },
          { subheading: "Symbol", content: ["Bull"] },
          { subheading: "Strengths", content: ["Loyal, patient, practical"] },
          { subheading: "Weaknesses", content: ["Stubborn, materialistic, resistant to change"] },
          { subheading: "Personality", content: ["Dependable and trustworthy, Taurus individuals are pillars of support for their loved ones."] }
        ]
      },
      {
        heading: "Gemini (Mithuna Rashi) – The Communicator",
        subsections: [
          { subheading: "Element", content: ["Air"] },
          { subheading: "Ruling Planet", content: ["Mercury"] },
          { subheading: "Symbol", content: ["Twins"] },
          { subheading: "Strengths", content: ["Smart, witty, adaptable"] },
          { subheading: "Weaknesses", content: ["Indecisive, restless, inconsistent"] },
          { subheading: "Personality", content: ["Sociable and lively, Gemini individuals are charming multitaskers who bring excitement wherever they go."] }
        ]
      },
      {
        heading: "Cancer (Karka Rashi) – The Nurturer",
        subsections: [
          { subheading: "Element", content: ["Water"] },
          { subheading: "Ruling Planet", content: ["Moon"] },
          { subheading: "Symbol", content: ["Crab"] },
          { subheading: "Strengths", content: ["Compassionate, protective, loyal"] },
          { subheading: "Weaknesses", content: ["Moody, sensitive, overly cautious"] },
          { subheading: "Personality", content: ["Gentle and nurturing, Cancer individuals create a safe and loving environment for those they cherish."] }
        ]
      },
      {
        heading: "Leo (Simha Rashi) – The Royal Leader",
        subsections: [
          { subheading: "Element", content: ["Fire"] },
          { subheading: "Ruling Planet", content: ["Sun"] },
          { subheading: "Symbol", content: ["Lion"] },
          { subheading: "Strengths", content: ["Brave, creative, enthusiastic"] },
          { subheading: "Weaknesses", content: ["Egoistic, stubborn, dominating"] },
          { subheading: "Personality", content: ["Natural leaders with magnetic personalities, Leos inspire admiration and loyalty."] }
        ]
      },
      {
        heading: "Virgo (Kanya Rashi) – The Perfectionist",
        subsections: [
          { subheading: "Element", content: ["Earth"] },
          { subheading: "Ruling Planet", content: ["Mercury"] },
          { subheading: "Symbol", content: ["Maiden"] },
          { subheading: "Strengths", content: ["Practical, intelligent, hardworking"] },
          { subheading: "Weaknesses", content: ["Overcritical, perfectionist, anxious"] },
          { subheading: "Personality", content: ["Methodical and thoughtful, Virgo individuals excel in problem-solving and improving systems."] }
        ]
      },
      {
        heading: "Libra (Tula Rashi) – The Harmonizer",
        subsections: [
          { subheading: "Element", content: ["Air"] },
          { subheading: "Ruling Planet", content: ["Venus"] },
          { subheading: "Symbol", content: ["Scales"] },
          { subheading: "Strengths", content: ["Fair-minded, sociable, artistic"] },
          { subheading: "Weaknesses", content: ["Indecisive, people-pleasing, superficial"] },
          { subheading: "Personality", content: ["Balanced and graceful, Libras bring peace and charm to their surroundings."] }
        ]
      },
      {
        heading: "Scorpio (Vrischika Rashi) – The Intense Transformer",
        subsections: [
          { subheading: "Element", content: ["Water"] },
          { subheading: "Ruling Planet", content: ["Mars & Ketu"] },
          { subheading: "Symbol", content: ["Scorpion"] },
          { subheading: "Strengths", content: ["Determined, resourceful, intuitive"] },
          { subheading: "Weaknesses", content: ["Secretive, jealous, controlling"] },
          { subheading: "Personality", content: ["Magnetic and transformative, Scorpios leave a lasting impression wherever they go."] }
        ]
      },
      {
        heading: "Sagittarius (Dhanu Rashi) – The Explorer",
        subsections: [
          { subheading: "Element", content: ["Fire"] },
          { subheading: "Ruling Planet", content: ["Jupiter"] },
          { subheading: "Symbol", content: ["Archer"] },
          { subheading: "Strengths", content: ["Optimistic, adventurous, wise"] },
          { subheading: "Weaknesses", content: ["Impatient, careless, blunt"] },
          { subheading: "Personality", content: ["Cheerful and visionary, Sagittarius individuals inspire others with their enthusiasm for life."] }
        ]
      },
      {
        heading: "Capricorn (Makara Rashi) – The Disciplined Achiever",
        subsections: [
          { subheading: "Element", content: ["Earth"] },
          { subheading: "Ruling Planet", content: ["Saturn"] },
          { subheading: "Symbol", content: ["Goat"] },
          { subheading: "Strengths", content: ["Responsible, practical, ambitious"] },
          { subheading: "Weaknesses", content: ["Pessimistic, rigid, workaholic"] },
          { subheading: "Personality", content: ["Reliable and determined, Capricorns build success step by step with steady progress."] }
        ]
      },
      {
        heading: "Aquarius (Kumbha Rashi) – The Visionary",
        subsections: [
          { subheading: "Element", content: ["Air"] },
          { subheading: "Ruling Planet", content: ["Saturn & Rahu"] },
          { subheading: "Symbol", content: ["Water Bearer"] },
          { subheading: "Strengths", content: ["Intelligent, original, humanitarian"] },
          { subheading: "Weaknesses", content: ["Detached, unpredictable, rebellious"] },
          { subheading: "Personality", content: ["Forward-thinking and idealistic, Aquarians often work for social change and collective progress."] }
        ]
      },
      {
        heading: "Pisces (Meena Rashi) – The Dreamer",
        subsections: [
          { subheading: "Element", content: ["Water"] },
          { subheading: "Ruling Planet", content: ["Jupiter"] },
          { subheading: "Symbol", content: ["Fish"] },
          { subheading: "Strengths", content: ["Kind, artistic, empathetic"] },
          { subheading: "Weaknesses", content: ["Overly sensitive, escapist, indecisive"] },
          { subheading: "Personality", content: ["Gentle and dreamy, Pisces individuals bring love and healing energy to those around them."] }
        ]
      },
      {
        heading: "Conclusion",
        content: "In Vedic astrology, each zodiac sign reflects a distinct personality shaped by planetary influences. From Aries' fiery leadership to Pisces' compassionate imagination, every sign carries unique strengths and weaknesses. Understanding these traits helps improve relationships and life choices. Astrology teaches that no sign is better or worse—each is a beautiful expression of cosmic energy."
      }
    ]
  }
];

const BlogArticle = () => {
  const { blogId } = useParams();
  const [blog, setBlog] = useState(null);

  useEffect(() => {
    const selectedBlog = blogsData.find((b) => b.id === blogId);
    setBlog(selectedBlog || null);
  }, [blogId]);

  if (!blog) return <p className="text-center py-10">Loading...</p>;

  return (
    <div className="bg-white min-h-screen flex flex-col items-center py-10 px-4">
      {/* Blog Image */}
      <div className="flex justify-center items-center mb-10 bg-gray-50 p-6 rounded-xl shadow-md w-full max-w-4xl">
        <img
          src={blog.image_url}
          alt={blog.title}
          className="rounded-xl shadow-lg w-full object-cover"
        />
      </div>

      {/* Blog Content */}
      <div className="max-w-5xl w-full">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">{blog.title}</h1>
        <div className="text-gray-700 space-y-10 leading-relaxed">
          {blog.sections.map((section, i) => (
            <div key={i}>
              <h2 className="text-2xl font-semibold text-gray-900 mb-3">
                {section.heading}
              </h2>

              {/* Paragraph Content */}
              {typeof section.content === "string" && section.content && (
                <p className="mb-4">{section.content}</p>
              )}

              {/* List Content */}
              {Array.isArray(section.content) && section.content.length > 0 && (
                <ul className="list-disc ml-6 space-y-1">
                  {section.content.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              )}

              {/* Subsections */}
              {section.subsections &&
                section.subsections.map((sub, j) => (
                  <div key={j} className="mt-4">
                    <h3 className="text-xl font-semibold text-gray-800 mb-2">
                      {sub.subheading}
                    </h3>
                    {Array.isArray(sub.content) && sub.content.length > 0 && (
                      <ul className="list-disc ml-6 space-y-1">
                        {sub.content.map((point, k) => (
                          <li key={k}>{point}</li>
                        ))}
                      </ul>
                    )}
                    {typeof sub.content === "string" && (
                      <p className="ml-6">{sub.content}</p>
                    )}
                  </div>
                ))}

              {/* Tables */}
              {section.table && (
                <div className="overflow-x-auto mt-4">
                  <table className="min-w-full border border-gray-300">
                    <thead className="bg-gray-100">
                      <tr>
                        {section.table.columns.map((col, idx) => (
                          <th
                            key={idx}
                            className="border px-4 py-2 text-left font-semibold"
                          >
                            {col}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {section.table.rows.map((row, rIdx) => (
                        <tr key={rIdx}>
                          {row.map((cell, cIdx) => (
                            <td
                              key={cIdx}
                              className="border px-4 py-2 align-top"
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BlogArticle