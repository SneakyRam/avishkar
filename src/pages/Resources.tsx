import { ExternalLink } from 'lucide-react';
import SectionTitle from '../components/SectionTitle';
import { Resource } from '../types';

const resources: Resource[] = [
  {
    title: "OpenDOAR",
    description: "The Directory of Open Access Repositories is a comprehensive resource for finding free open access journals and articles. It utilizes Google Custom Search to sift through repositories worldwide, ensuring quality content is accessible across various disciplines.",
    link: "#"
  },
  {
    title: "ScienceOpen",
    description: "This platform functions as a research and publishing network, offering access to over 74 million articles in all areas of science. Users can register for free to view full texts and utilize advanced search features for specific research needs. It also supports networking among researchers.",
    link: "#"
  },
  {
    title: "Dryad",
    description: "A digital repository focused on curated open access scientific research data. Dryad allows researchers to deposit their data sets and provides DOIs for easy citation. While accessing the repository is free, there may be fees associated with publishing data.",
    link: "#"
  },
  {
    title: "FigShare",
    description: "This repository allows researchers to share a variety of outputs including datasets, figures, and presentations. FigShare offers a user-friendly interface and assigns DOIs to all uploads for easy referencing.",
    link: "#"
  },
  {
    title: "Open Science Framework (OSF)",
    description: "OSF is a free platform that supports researchers in managing their projects and sharing their findings. It accommodates various types of research outputs and facilitates collaboration among teams.",
    link: "#"
  },
  {
    title: "Mendeley Data",
    description: "Part of the Mendeley reference manager, this service allows users to upload datasets and share them publicly. Mendeley Data supports directory structures for organizing files and provides DOIs for datasets.",
    link: "#"
  },
  {
    title: "JSTOR",
    description: "While primarily known for its extensive archive of academic journals, JSTOR also offers free access to certain content published before 1924 in the United States. It provides a wealth of scholarly articles across multiple disciplines.",
    link: "#"
  },
  {
    title: "EThOS",
    description: "The British Library's E-Theses Online Service offers access to over 500,000 doctoral theses from UK institutions. While some theses may be behind paywalls, many are available for immediate download.",
    link: "#"
  },
  {
    title: "International Journal of the Commons",
    description: "This peer-reviewed open-access journal focuses on the study of common resources and management practices. It is published by the International Association for the Study of the Commons (IASC).",
    link: "#"
  }
];

export default function Resources() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-20">
      <SectionTitle title="Resources" />
      
      <div className="grid grid-cols-1 gap-8 mt-12">
        {resources.map((res, index) => (
          <div key={index} className="bg-white rounded-xl p-8 shadow-sm border border-primary/20 hover:shadow-md transition-shadow">
            <h3 className="text-2xl font-bold text-gray-800 mb-4">{res.title}</h3>
            <p className="text-gray-600 mb-6 leading-relaxed">{res.description}</p>
            <a 
              href={res.link} 
              className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-6 py-2 rounded-lg font-semibold hover:bg-primary hover:text-white transition-all"
            >
              <span>Click here</span>
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
