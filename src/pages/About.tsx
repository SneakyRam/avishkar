import SectionTitle from '../components/SectionTitle';

export default function About() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-20 space-y-12">
      <SectionTitle title="About" />
      
      <div className="space-y-8 text-gray-700 leading-relaxed">
        <section>
          <h3 className="text-3xl font-bold text-gray-800 mb-4">INTRODUCTION</h3>
          <p>
            Avishkar, the flagship event of IEEE - VBIT SB, is held exclusively for the freshmen of VBIT. In 2011, Avishkar was awarded the esteemed 'Darrel Chong Gold Student Activity Award' in recognition of organizing Avishkar consecutively for five years. Avishkar provides a platform to present innovative ideas while improving technical knowledge and communication skills. Avishkar has played a key role in encouraging research and critical thinking among first year students.
          </p>
        </section>

        <section>
          <h3 className="text-3xl font-bold text-gray-800 mb-4">WHAT IS AVISHKAR?</h3>
          <p>
            Avishkar is a Technical Paper Presentation competition that provides students with the opportunity to address real world challenges and suggest innovative solutions, where participants can showcase their technical expertise through presentations. This competition encourages freshmen of VBIT to develop professionally by enhancing their problem-solving and communication skills.
          </p>
          <p className="mt-4">It is structured into two rounds:</p>
          <ul className="list-disc ml-6 mt-2 space-y-2">
            <li><strong>Round 1: Idea Presentation Round</strong> - During the initial stage, participants are assigned to designated halls for their presentations. Each team is given a specific amount of time for presenting their ideas and two minutes for the Queries.</li>
            <li><strong>Round 2: Final Round</strong> - A panel of judges will evaluate the presentations and select the best participants based on the innovative ideas, technical expertise and presentation skills. The leading participants will be recognized for their outstanding contributions.</li>
          </ul>
        </section>

        <section>
          <h3 className="text-3xl font-bold text-gray-800 mb-4">RULES AND REGULATIONS</h3>
          <p>Participants should follow the mentioned rules and regulations.</p>
          
          <div className="mt-6 space-y-6">
            <div>
              <h4 className="text-xl font-bold mb-2">ABSTRACT:</h4>
              <ul className="list-disc ml-6 space-y-1">
                <li>The font style should be Times New Roman.</li>
                <li>The Problem statement title must be written in bold with a font size of 24.</li>
                <li>The details must include: Name, Branch, Roll number, Email ID.</li>
                <li>The style for the details must be italics.</li>
                <li>All sub-heading must be capitalized with font size of 10.</li>
                <li>Subheadings must include: Introduction, Problem statement, Motivation, Scope, Conclusion.</li>
                <li>The content must be appropriate and should be divided into two columns.</li>
                <li>The content should be in a font size of 10.</li>
                <li>There is no word count for the Abstract, but it should fit in one page.</li>
              </ul>
            </div>

            <div>
              <h4 className="text-xl font-bold mb-2">IMPORTANT NOTE:</h4>
              <ul className="list-disc ml-6 space-y-1">
                <li>After submitting the abstract, you will receive a sample PPT in IEEE format.</li>
                <li>The abstract must be submitted as a .docx file.</li>
                <li>Name the abstract file as follows: 'Name_last3digitsofyourRollnumber'.</li>
                <li>Example: Aneesh_314.docx, Abhirama_112_Lohitha_301.docx</li>
              </ul>
            </div>

            <div>
              <h4 className="text-xl font-bold mb-2">PPT:</h4>
              <ul className="list-disc ml-6 space-y-1">
                <li>The PPT should consist of 10 slides, covering the following topics: Home Page, Problem Statement, Problem Explanation, Solution, Domain Chosen, Feasibility of the Solution, Comparing with Existing Solutions, Applications, Queries, Thank You.</li>
                <li>The homepage must consist of "AVISHKAR" along with your Name, Roll Number and Branch & Section.</li>
                <li>"AVISHKAR" must be in capital letters, bold and font size 80.</li>
                <li>Use Times New Roman font in the PPT.</li>
                <li>No animations or transitions should be used in the PPT.</li>
                <li>The subheadings of the slide 2, slide 3, slide 4, slide 5, slide 6, slide 7 and slide 8 must be in font size 40 and the content font size should be 20.</li>
                <li>Use the same file naming format for the PPT as you did for the abstract.</li>
                <li>Submit the Abstract and PPT before the given deadlines.</li>
              </ul>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
