import { Mail, Phone, Send } from 'lucide-react';
import SectionTitle from '../components/SectionTitle';

export default function Contact() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-20">
      <SectionTitle title="Contact Us" />
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mt-12">
        {/* Contact Info */}
        <div className="bg-white rounded-3xl p-8 md:p-12 shadow-xl border border-gray-100 space-y-10">
          <p className="text-lg text-gray-600 leading-relaxed">
            Email, call, or complete the form to resolve queries about Avishkar
          </p>

          <div className="space-y-8">
            <div className="flex items-start space-x-4">
              <div className="bg-primary/10 p-3 rounded-xl">
                <Mail className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-gray-500 text-sm">Email</p>
                <p className="text-lg font-medium">avishkar2k25@gmail.com</p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="bg-primary/10 p-3 rounded-xl">
                <Phone className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-gray-500 text-sm">Phone</p>
                <p className="text-lg font-medium">Venkat Ajay - 9014454476</p>
                <p className="text-lg font-medium">Lohitaksh - 8851909766</p>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="text-2xl font-bold text-gray-800">Help Desk Support</h4>
            <p className="text-gray-600">
              Our support team is available from 3:30 PM - 4:20 PM to address any concerns or queries at Pratham Block
            </p>
          </div>

          <div className="space-y-4">
            <h4 className="text-2xl font-bold text-gray-800">Event Inquiries</h4>
            <p className="text-gray-600">
              For Event-related questions or press inquiries, please contact us at given numbers
            </p>
          </div>

          <div className="space-y-4">
            <h4 className="text-2xl font-bold text-gray-800">Feedback and Suggestions</h4>
            <p className="text-gray-600">
              We value your feedback and are continuously working to improvise our work.
            </p>
          </div>
        </div>

        {/* Contact Form */}
        <div className="bg-white rounded-3xl p-8 md:p-12 shadow-xl border border-gray-100">
          <h3 className="text-3xl font-bold text-gray-800 mb-8">You can reach us anytime</h3>
          
          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <input 
                type="text" 
                placeholder="First name" 
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
              />
              <input 
                type="text" 
                placeholder="Last name" 
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
              />
            </div>
            
            <input 
              type="email" 
              placeholder="Your email" 
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
            />
            
            <div className="flex space-x-4">
              <div className="w-20 px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-gray-500 flex items-center justify-center">
                +91
              </div>
              <input 
                type="tel" 
                placeholder="Phone number" 
                className="flex-grow px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
              />
            </div>
            
            <div className="relative">
              <textarea 
                placeholder="How can we help?" 
                rows={4}
                maxLength={120}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all resize-none"
              ></textarea>
              <span className="absolute bottom-3 right-4 text-xs text-gray-400">0/120</span>
            </div>
            
            <button 
              type="submit" 
              className="w-full bg-primary text-white py-4 rounded-xl font-bold text-lg hover:bg-secondary transition-colors flex items-center justify-center space-x-2"
            >
              <span>Submit</span>
              <Send className="h-5 w-5" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
