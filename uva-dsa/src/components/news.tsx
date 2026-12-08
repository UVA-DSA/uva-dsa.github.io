// styles moved to global stylesheet (globals.css)
import type { FC } from 'react';


const newsItems = [
  {
    title: 'Paper accepted to IEEE Transactions on Medical Robotics and Bionics (TMRB)',
    description: 'Activity-Aware Recovery from Network Communication Loss in Teleoperated Robotic Surgery',
    links: [
      {
        title: 'Recovery Project Page',
        url: 'https://uva-dsa.github.io/Recovery/',
      },
    ],
    date: 'December 8, 2026',
  },
  {
    title: 'MiDAS accepted to IJMRCAS',
    description: 'A multimodal data acquisition system and dataset for robot-assisted minimally invasive surgery',
    links: [
      {
        title: 'MiDAS Project Page',
        url: 'https://uva-dsa.github.io/MiDAS/',
      },
    ],
    date: 'August 3, 2026',
  },
  {
    title: 'Paper accepted to IEEE Robotics and Automation Letters (RA-L)',
    description: 'Real-Time Multimodal Activity-Aware Error Detection in Robot-Assisted Surgery',
    links: [
      {
        title: 'Paper (arXiv)',
        url: 'https://arxiv.org/pdf/2606.23593',
      },
    ],
    date: 'August 3, 2026',
  },
  {
    title: 'EMSDialog accepted to ACL Findings 2026',
    description: 'Synthetic multi-person EMS dialogue generation from electronic patient care reports via multi-LLM agents',
    links: [
      {
        title: 'EMSDialog Project Page',
        url: 'https://uva-dsa.github.io/EMSDialog/',
      },
    ],
    date: 'May 5, 2026',
  },
  {
    title: 'UVA-DSA has two papers accepted to AAAI-2026',
    description: 'EMSQA in the Main Oral Track and EgoEMS in the Social Impact Track',
    links: [
      {
        title: 'EMSQA Project Page',
        url: 'https://uva-dsa.github.io/EMSQA/',
      },
      {
        title: 'EgoEMS Project Page',
        url: 'https://uva-dsa.github.io/EgoEMS/',
      },
    ],
    date: 'November 7, 2025',
  },
  {
    title: 'Keshara Wins Poster Award at 2025 UVA SEAS AI/ML Resource Fair',
    description: 'CognitiveEMS: Real-Time Multimodal Cognitive Assistant for Emergency Medical Services',
    links: [],
    date: 'October 15, 2025',
  },
];



const News: FC = () => {

    // Sort news items by date in descending order
    const sortedNewsItems = [...newsItems].sort(
      (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
    );
  
    return (

    <section className="hero">
              {/* News Section */}
      <div className="newsSection">
      <h2 className="newsTitle">Latest News</h2>
      <div className="newsStack">
        {sortedNewsItems.map((news, index) => (
          <div key={index} className="newsCard">
            <div className="newsCardBody">
              <div className="newsCardDetails">
                <h3 className="newsItemTitle">{news.title}</h3>
                <p className="newsItemDate">
                  {new Date(news.date).toLocaleDateString()}
                </p>
                <p className="newsItemDescription">{news.description}</p>
              </div>
              {news.links.length > 0 && (
                <div className="newsLinksColumn">
                  {news.links.map((link, linkIndex) => (
                    <p key={linkIndex} className="newsItemLink">
                      <span className="newsItemLinkLabel">Link:&nbsp;</span>
                      <a
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {link.title}
                      </a>
                    </p>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>

  </section>
);
};

export default News;
