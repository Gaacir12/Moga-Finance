import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { MessageCircle, Phone, Mail, HelpCircle, FileText, Shield } from 'lucide-react';

const services = [
  {
    id: 1,
    title: 'Customer Support',
    description: '24/7 support for all your banking needs',
    icon: MessageCircle,
    color: 'bg-blue-100 text-blue-600',
  },
  {
    id: 2,
    title: 'Phone Banking',
    description: 'Access your account via phone',
    icon: Phone,
    color: 'bg-green-100 text-green-600',
  },
  {
    id: 3,
    title: 'Email Support',
    description: 'Send us your queries via email',
    icon: Mail,
    color: 'bg-purple-100 text-purple-600',
  },
  {
    id: 4,
    title: 'FAQs',
    description: 'Find answers to common questions',
    icon: HelpCircle,
    color: 'bg-orange-100 text-orange-600',
  },
  {
    id: 5,
    title: 'Documentation',
    description: 'Access guides and tutorials',
    icon: FileText,
    color: 'bg-pink-100 text-pink-600',
  },
  {
    id: 6,
    title: 'Security Center',
    description: 'Learn about account security',
    icon: Shield,
    color: 'bg-red-100 text-red-600',
  },
];

export function Services() {
  return (
    <div className="space-y-4 sm:space-y-6">
      <h1 className="text-xl md:text-2xl font-semibold text-white">Services & Support</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {services.map((service) => (
          <Card key={service.id} className="p-4 sm:p-6 hover:shadow-lg transition-shadow bg-[#1a1d29] border-gray-800">
            <div className={`w-12 h-12 ${service.color} rounded-lg flex items-center justify-center mb-4`}>
              <service.icon className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-semibold mb-2 text-white">{service.title}</h3>
            <p className="text-sm text-gray-400 mb-4">{service.description}</p>
            <Button variant="outline" className="w-full bg-orange-500 border-gray-700 text-white font-bold hover:bg-orange-600 hover:text-white">Learn More</Button>
          </Card>
        ))}
      </div>

      <Card className="p-4 sm:p-6 bg-[#1a1d29] border-gray-800">
        <h3 className="text-lg mb-4 text-white">Contact Us</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          <div className="text-center p-4">
            <Phone className="w-8 h-8 mx-auto mb-2  text-green-200" />
            <p className="font-medium mb-1 text-white">Phone</p>
            <p className="text-sm text-gray-400">+1 (555) 123-4567</p>
          </div>
          <div className="text-center p-4">
            <Mail className="w-8 h-8 mx-auto mb-2 text-purple-200" />
            <p className="font-medium mb-1 text-white">Email</p>
            <p className="text-sm text-gray-400">support@moga.com</p>
          </div>
          <div className="text-center p-4">
            <MessageCircle className="w-8 h-8 mx-auto mb-2 text-blue-200" />
            <p className="font-medium mb-1 text-white">Live Chat</p>
            <p className="text-sm text-gray-400">Available 24/7</p>
          </div>
        </div>
      </Card>
    </div>
  );
}
