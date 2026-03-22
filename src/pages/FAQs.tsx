import SectionTitle from '../components/SectionTitle';
import FAQAccordion from '../components/FAQAccordion';
import { FAQ } from '../types';

const faqs: FAQ[] = [
  {
    question: "What is Avishkar?",
    answer: "Avishkar is the flagship technical paper presentation event of IEEE-VBIT SB, exclusively for freshmen."
  },
  {
    question: "When and where will Avishkar 2K26 be held?",
    answer: "The event details will be communicated soon. Stay tuned to our social media handles."
  },
  {
    question: "What are the tracks in Avishkar 2K26?",
    answer: "We have multiple technical tracks covering various engineering domains. Details will be provided in the registration form."
  },
  {
    question: "What is a problem statement?",
    answer: "A problem statement is a concise description of an issue that needs to be addressed or a condition that needs to be improved upon."
  },
  {
    question: "How can I register for Avishkar 2K26?",
    answer: "You can register through the registration link provided on the home page."
  },
  {
    question: "What is the last date for registration?",
    answer: "The registration deadlines will be announced shortly."
  },
  {
    question: "Is there any registration fee for Avishkar 2K26?",
    answer: "Registration details including fees (if any) will be mentioned in the registration form."
  },
  {
    question: "What is the mode of participation?",
    answer: "The event is typically held in person at VBIT campus."
  },
  {
    question: "Can my teammate be from a different branch?",
    answer: "Yes, inter-branch teams are allowed as long as all members are freshmen."
  },
  {
    question: "Is there a specific format for the Idea and PPT?",
    answer: "Yes, please refer to the 'About' section for detailed rules and regulations regarding the abstract and PPT format."
  },
  {
    question: "I don't have a laptop or computer. How can I prepare my Idea and PPT?",
    answer: "You can use college computer labs or work with teammates who have access to computers."
  },
  {
    question: "Who should I contact if I have questions?",
    answer: "You can reach out to us via the contact details provided in the 'Contact Us' section."
  }
];

export default function FAQs() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-20">
      <SectionTitle title="FAQ's" />
      <div className="mt-12">
        <FAQAccordion faqs={faqs} />
      </div>
    </div>
  );
}
