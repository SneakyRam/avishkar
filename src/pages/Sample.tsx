import { Download } from 'lucide-react';
import SectionTitle from '../components/SectionTitle';

export default function Sample() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-20 space-y-20">
      <SectionTitle title="Sample" />
      
      {/* Video Section */}
      <div className="max-w-5xl mx-auto rounded-3xl overflow-hidden shadow-2xl bg-black aspect-video flex items-center justify-center relative group">
        <video 
          controls 
          className="w-full h-full"
          poster="https://picsum.photos/seed/video_poster/1280/720"
        >
          <source src="#" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Abstracts */}
        <div className="space-y-6">
          <h3 className="text-3xl font-bold text-gray-800 uppercase tracking-tight">Download Sample Abstracts</h3>
          <div className="flex flex-wrap gap-4">
            <button className="flex items-center space-x-2 bg-primary/10 text-primary px-8 py-4 rounded-xl font-bold hover:bg-primary hover:text-white transition-all">
              <span>INDIVIDUAL</span>
              <Download className="h-5 w-5" />
            </button>
            <button className="flex items-center space-x-2 bg-primary/10 text-primary px-8 py-4 rounded-xl font-bold hover:bg-primary hover:text-white transition-all">
              <span>TEAM</span>
              <Download className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* PPT */}
        <div className="space-y-6">
          <h3 className="text-3xl font-bold text-gray-800 uppercase tracking-tight">Download Sample PPT</h3>
          <button className="flex items-center space-x-2 bg-primary/10 text-primary px-8 py-4 rounded-xl font-bold hover:bg-primary hover:text-white transition-all">
            <span>PPT</span>
            <Download className="h-5 w-5" />
          </button>
        </div>

        {/* Problem Statements */}
        <div className="space-y-6">
          <h3 className="text-3xl font-bold text-gray-800 uppercase tracking-tight">Download Problem Statements</h3>
          <button className="flex items-center space-x-2 bg-primary/10 text-primary px-8 py-4 rounded-xl font-bold hover:bg-primary hover:text-white transition-all">
            <span>PROBLEM STATEMENTS</span>
            <Download className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
