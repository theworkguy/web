import React from 'react';
import SectionTitle from '../components/SectionTitle';
import Button from '../components/Button';

// Hardcoded media items with updated article for id: 5
const mediaItems = [
  {
    id: 1,
    source: "New York Post",
    logo: "https://cdn.brandfetch.io/iduV4Se_9U/w/400/h/400/theme/dark/icon.jpeg?c=1dxbfHSJFAPEGdCLU4o5B", // Replace with /images/nypost-logo.jpg
    title: "Ex-Gambino Mobster John Alite Now Councilman in Englishtown, New Jersey",
    excerpt: "From mob enforcer to public servant. The New York Post covers John Alite's historic swearing-in as Councilman of Englishtown, NJ, and his pledge to fight the drug epidemic that claimed his daughter's life.",
    link: "https://nypost.com/2025/03/15/us-news/ex-gambino-mobster-john-alite-now-councilman-in-englishtown-new-jersey/",
  },
  {
    id: 2,
    source: "Daily Mail",
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSVHP01Ba63KOosOWC1Xrm_6Ijz63pRaUUamA&s", // Replace with /images/dailymail-logo.jpg
    title: "Mob Enforcer John Alite Joins War Against Fentanyl After Daughter’s Death",
    excerpt: "A father's grief turned into action. The Daily Mail reports on John's heartbreaking loss of his daughter Chelsea to fentanyl and his subsequent declaration of war against the opioid crisis.",
    link: "https://www.dailymail.co.uk/news/article-11379199/Mob-enforcer-John-Alite-joins-war-against-fentanyl-daughter-30-dies-overdose.html",
  },
  {
    id: 3,
    source: "The Independent",
    logo: "https://keepingchannelsopen.com/wp-content/uploads/2021/10/Theindependetsquare.png", // Replace with /images/independent-logo.jpg
    title: "New Trump Photo with Mobster John Alite Surfaces",
    excerpt: "The Independent highlights John Alite's meeting with Donald Trump, discussing criminal justice reform and Alite's vocal support for the former President's policies.",
    link: "https://www.independent.co.uk/news/world/americas/us-politics/trump-photo-mobster-john-alite-b2279297.html",
  },
  {
    id: 4,
    source: "New York Post",
    logo: "https://cdn.brandfetch.io/iduV4Se_9U/w/400/h/400/theme/dark/icon.jpeg?c=1dxbfHSJFAPEGdCLU4o5B", // Replace with /images/nypost-logo.jpg
    title: "Mafia Hitman Turned Pol John Alite Heckled at Town Hall by Ex-Junior Gotti Underling",
    excerpt: "Old tensions flare in a new arena. The Post covers a dramatic town hall meeting where Councilman Alite faced down hecklers from his past, proving he won't be intimidated in his new role.",
    link: "https://nypost.com/2025/04/20/us-news/mafia-hitman-turned-pol-john-alite-heckled-at-town-hall-by-ex-junior-gotti-underling/",
  },
  {
    id: 5,
    source: "Shore News Network",
    logo: "https://media.publit.io/file/Shore-News-Network.jpeg", // Placeholder JPG; replace with /images/shorenewsnetwork-logo.jpg
    title: "Gambino Family Mob Enforcer Who Shot 40 People and Killed 6 Appointed to Town Council in New Jersey",
    excerpt: "A controversial appointment sparks debate. Shore News Network details John's transition from a violent past to a position of civic responsibility, asking if true redemption is possible.",
    link: "https://www.shorenewsnetwork.com/2025/03/20/gambino-family-mob-enforcer-who-shot-40-people-and-killed-6-appointed-to-town-council-in-new-jersey/",
  },
];

const Media: React.FC = () => {
  return (
    <section id="media" className="section bg-black grain-texture">
      <div className="container">
        <SectionTitle 
          title="In The Media" 
          subtitle="Making headlines across major publications."
          className="text-white" // Ensure title and subtitle are white
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {mediaItems.map((item) => (
            <div key={item.id} className="card hover:shadow-red-glow transition-shadow duration-300">
              <div className="p-6">
                <div className="h-12 mb-4">
                  <img 
                    src={item.logo} 
                    alt={`${item.source} logo`}
                    className="h-full w-auto object-contain"
                  />
                </div>
                <h3 className="text-xl font-bold mb-2 text-white">{item.title}</h3>
                <p className="text-white mb-4 text-sm">{item.excerpt}</p>
                <Button href={item.link} variant="primary" className="w-full text-white">
                  Read More
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Media;