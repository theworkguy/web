import React from 'react';
import SectionTitle from '../components/SectionTitle';

// Hardcoded timeline events for accuracy
const timelineEvents = [
  {
    id: 1,
    year: 1962,
    title: "Born in Queens, New York",
    description: "Born in Woodhaven, Queens, to Albanian immigrants, John Alite was raised in the gritty streets of New York. His upbringing in a tough neighborhood forged the resilience and street smarts that would later define his rise in the underworld.",
  },
  {
    id: 2,
    year: 1980,
    title: "Joined the Gambino Crime Family",
    description: "A strategic mastermind known as 'The Calculator,' John became a top earner for the Gambino crime family. Despite his Albanian heritage preventing him from being 'made,' his influence and power under John Gotti were undeniable.",
  },
  {
    id: 3,
    year: 2004,
    title: "Arrested in Brazil",
    description: "Captured in Brazil after years as an international fugitive, John survived the inhuman conditions of South America's most notorious prisons. This harrowing experience became the crucible for his eventual transformation.",
  },
  {
    id: 4,
    year: 2008,
    title: "Cooperated with Authorities",
    description: "Betrayed by the very organization he served, John made the pivotal decision to cooperate with the government. His testimony against the Gotti regime dismantled the hierarchy he once protected, marking the end of his life in the mob and the beginning of his search for truth.",
  },
  {
    id: 5,
    year: 2012,
    title: "Released from Prison",
    description: "Emerging from prison after 14 years, John dedicated his life to a new mission: saving lives. He began mentoring at-risk youth, using his own story as a powerful warning against the false glamour of the gangster lifestyle.",
  },
  {
    id: 6,
    year: 2015,
    title: "Published 'Gotti's Rules'",
    description: "John shattered the code of silence with his bestseller 'Gotti's Rules.' The book offered an unprecedented, raw look inside the Gambino family, exposing the treachery and deceit behind the mafia myth.",
  },
  {
    id: 7,
    year: 2015,
    title: "Began Supporting Donald Trump",
    description: "Engaging in the political arena, John became a vocal supporter of Donald Trump, meeting the former President on multiple occasions. His political activism reflects his belief in strong leadership and American values.",
  },
  {
  "id": 8,
  "year": 2018,
  "title": "Published Darkest Hour",
  "description": "Co-authored with S.C. Pike, 'Darkest Hour' delves into the trauma and violence of John's early life. It stands as a testament to his mission: to strip away the mafia's mystique and reveal the brutal reality of a life of crime."
},
  {
  "id": 9,
  "year": 2018,
  "title": "Released The Perfect Gangster",
  "description": "The documentary 'The Perfect Gangster' premiered, offering a cinematic exploration of John's life. Directed by Andy Deliana, it captures the visceral reality of his past and his profound journey toward redemption."
},
  {
    id: 10,
    year: 2019,
    title: "Published 'Prison Rules'",
    description: "With 'Prison Rules,' John provided a raw, unfiltered guide to survival behind bars. The book cemented his status as an authoritative voice on the criminal justice system and the harsh realities of incarceration.",
  },
  {
    id: 11,
    year: 2020,
    title: "Featured in Netflix's 'Fear City' and Published 'Darkest Hour'",
    description: "Featured in Netflix's hit docuseries 'Fear City,' John provided critical insights into the FBI's battle against the Five Families. His firsthand account brought historical accuracy and intensity to the global hit.",
  },
  {
    id: 12,
    year: 2021,
    title: "Published 'Mafia International'",
    description: "Expanding his scope, John published 'Mafia International,' a deep dive into the global network of organized crime. The book showcases his unique perspective as a former international fugitive and insider.",
  },
  {
    id: 13,
    year: 2022,
    title: "Daughter Chelsea's Death from Fentanyl",
    description: "Tragedy struck when John's daughter, Chelsea, passed away from a fentanyl overdose. This heartbreaking loss ignited a fire in John to combat the opioid crisis, turning his personal pain into a public crusade to save lives.",
  },
  {
    id: 14,
    year: 2023,
    title: "Featured in Netflix's 'Get Gotti' and Published 'The Perfect Gangster'",
    description: "In Netflix's 'Get Gotti,' John detailed his role in bringing down the Gotti reign. Simultaneously, he released 'The Perfect Gangster,' further solidifying his legacy as a reformed gangster turned bestselling author and expert.",
  },
  {
    id: 15,
    year: 2025,
    title: "Sworn in as Councilman in Englishtown, NJ",
    description: "Completing his transformation from public enemy to public servant, John was sworn in as Councilman of Englishtown, NJ. His platform focuses on community safety and combating the drug epidemic, proving that redemption is always possible.",
  },
];

interface AboutProps {
  id?: string;
}

const About: React.FC<AboutProps> = ({ id = "about" }) => {
  return (
    <section id={id} className="section bg-dark-gray grain-texture">
      <div className="container">
        <SectionTitle 
          title="About John Alite" 
          subtitle="From Gambino enforcer to councilman - a story of ultimate redemption and transformation."
          alignment="left"
        />
        
        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          <div className="text-center testimonial-card p-6 rounded-2xl">
            <div className="text-3xl md:text-4xl font-bold text-primary">14</div>
            <div className="text-sm text-gray-400 font-medium">Years in Prison</div>
          </div>
          <div className="text-center testimonial-card p-6 rounded-2xl">
            <div className="text-3xl md:text-4xl font-bold text-gold">5</div>
            <div className="text-sm text-gray-400 font-medium">Bestselling Books</div>
          </div>
          <div className="text-center testimonial-card p-6 rounded-2xl">
            <div className="text-3xl md:text-4xl font-bold text-primary">2025</div>
            <div className="text-sm text-gray-400 font-medium">Elected Councilman</div>
          </div>
          <div className="text-center testimonial-card p-6 rounded-2xl">
            <div className="text-3xl md:text-4xl font-bold text-gold">Netflix</div>
            <div className="text-sm text-gray-400 font-medium">Featured</div>
          </div>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div>
            <p className="text-gray-300 mb-6 text-lg leading-relaxed">
              John Alite, born to Albanian parents in Queens, New York, became a notorious Gambino crime family associate in the 1980s and 1990s. Known as "The Calculator" and described by FBI agent Ted Otto as a "hybrid gangster," Alite was a top earner under John Gotti and Gotti Jr., involved in six murders, drug trafficking, and racketeering. After 14 years in prison, including time in brutal Brazilian facilities, he turned his life around following his release in 2012, becoming a beacon of redemption.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed">
              Today, John is a councilman in Englishtown, NJ, sworn in on March 12, 2025, and a bestselling author of five books: <em>Gotti's Rules</em> (2015), <em>Prison Rules</em> (2019), <em>Darkest Hour</em> (2020), <em>Mafia International</em> (2021), and <em>The Perfect Gangster</em> (2023). He has appeared in Netflix documentaries <em>Fear City: New York vs The Mafia</em> (2020) and <em>Get Gotti</em> (2023), as well as on <em>60 Minutes</em> and <em>Dateline NBC</em>. John hosts the podcast <em>The Mob, The Mafia, and The MAN</em>, advocating against the fentanyl crisis—fueled by the 2022 death of his daughter Chelsea—and has been a Trump supporter since 2016, meeting him multiple times.
            </p>
          </div>
          <div className="relative overflow-hidden rounded-2xl shadow-2xl">
            <img 
              src="https://media.zenfs.com/en/ny_post_metro_articles_178/8acd81446e0d61fa4719e37bcf91e912" 
              alt="John Alite reflecting on his journey of redemption" 
              className="w-full h-auto object-cover hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
            <div className="absolute bottom-0 left-0 p-6">
              <p className="text-gold font-bold text-2xl">John Alite</p>
              <p className="text-white text-base font-medium">Former Mob Enforcer, Councilman, Bestselling Author, Speaker, Advocate, Media Personality, Podcaster</p>
            </div>
          </div>
        </div>
        
        <div className="mt-16">
          <h3 className="text-3xl md:text-4xl font-bold mb-12 text-center text-white">THE JOURNEY OF TRANSFORMATION</h3>
          
          <div className="relative">
            {/* Timeline center line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-primary via-gold to-primary md:block hidden"></div>
            
            {/* Mobile timeline line */}
            <div className="absolute left-4 top-0 bottom-0 w-1 bg-gradient-to-b from-primary via-gold to-primary md:hidden"></div>
            
            {/* Timeline events */}
            <div className="space-y-12 relative">
              {timelineEvents.map((event, index) => (
                <div 
                  key={event.id} 
                  className={`flex flex-col md:flex-row group ${
                    index % 2 === 0 ? 'md:flex-row-reverse' : ''
                  } items-center md:items-start gap-4 md:gap-8`}
                >
                  {/* Timeline dot */}
                  <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 w-6 h-6 bg-gradient-to-r from-primary to-gold rounded-full z-10 shadow-2xl group-hover:scale-125 transition-transform duration-300"></div>
                  
                  {/* Content */}
                  <div className={`flex-1 w-full md:w-1/2 pl-12 md:pl-0 ${
                    index % 2 === 0 ? 'md:pl-8' : 'md:pr-8'
                  }`}>
                    <div className={`card p-6 hover:shadow-red-glow transition-shadow duration-300 ${
                      index % 2 === 0 ? 'md:text-left' : 'md:text-right'
                    }`}>
                      <div className="text-gold font-bold text-2xl mb-3">{event.year}</div>
                      <h4 className="text-xl md:text-2xl font-black mb-4 text-white">{event.title}</h4>
                      <p className="text-gray-300 leading-relaxed">{event.description}</p>
                    </div>
                  </div>
                  
                  {/* Spacer for alternating layout */}
                  <div className="hidden md:block flex-1 w-1/2"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;