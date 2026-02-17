
import React from 'react';
import { X } from 'lucide-react';

interface LegalModalProps {
  type: 'terms' | 'privacy';
  onClose: () => void;
}

const LegalModal: React.FC<LegalModalProps> = ({ type, onClose }) => {
  const content = type === 'terms' ? {
    title: 'Terms & Conditions',
    text: `
      <h2>1. Introduction</h2>
      <p>Welcome to GatewaySolutions. These Terms & Conditions govern your use of our payment processing services and website.</p>
      
      <h2>2. Services Provided</h2>
      <p>GatewaySolutions provides a technological gateway allowing merchants to accept digital payments from their customers via credit card and other supported methods.</p>
      
      <h2>3. Merchant Obligations</h2>
      <p>By using our services, you agree to provide accurate business information and comply with all applicable local and international trade laws. Merchants are prohibited from using GatewaySolutions for illegal transactions.</p>
      
      <h2>4. Fees and Payments</h2>
      <p>Our standard processing fee is 1.5% per successful transaction. There are no setup or monthly maintenance fees. Payouts are typically processed in D+2.</p>
      
      <h2>5. Security and Compliance</h2>
      <p>GatewaySolutions maintains PCI-DSS Level 1 compliance. We are committed to protecting transaction data using industry-standard encryption protocols.</p>
    `
  } : {
    title: 'Privacy Policy',
    text: `
      <h2>1. Data Collection</h2>
      <p>GatewaySolutions collects data necessary to process payments and verify merchant identities. This includes names and financial transaction metadata.</p>
      
      <h2>2. Use of Information</h2>
      <p>We use your information exclusively to provide services, prevent fraud, and comply with financial regulations. GatewaySolutions does not sell your personal or business data to third parties.</p>
      
      <h2>3. Data Protection</h2>
      <p>We implement rigorous technical and organizational measures to safeguard your data. All transaction information is encrypted in transit and at rest.</p>
    `
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity" 
        onClick={onClose} 
      />
      
      {/* Modal container - role='dialog' instead of button */}
      <div className="relative w-full max-w-4xl max-h-[80vh] bg-[#0B1120] border border-white/10 rounded-3xl shadow-2xl overflow-hidden flex flex-col animate-in zoom-in-95 duration-200">
        <div className="flex items-center justify-between p-6 border-b border-white/5 bg-[#0F172A]">
          <h3 className="text-2xl font-bold text-white">{content.title}</h3>
          <div 
            role="button"
            onClick={onClose}
            className="p-2 hover:bg-white/5 rounded-full transition-colors cursor-pointer"
          >
            <X className="w-6 h-6 text-gray-400" />
          </div>
        </div>
        
        <div className="p-8 lg:p-12 overflow-y-auto text-gray-400 leading-relaxed prose prose-invert prose-cyan max-w-none">
          <div 
            className="space-y-6"
            dangerouslySetInnerHTML={{ __html: content.text }}
          />
          
          <style dangerouslySetInnerHTML={{ __html: `
            .prose h2 { color: white; font-size: 1.25rem; font-weight: 700; margin-top: 2rem; margin-bottom: 1rem; }
            .prose p { margin-bottom: 1rem; }
          `}} />
        </div>

        <div className="p-6 bg-[#0F172A] border-t border-white/5 text-right">
          <div 
            role="button"
            onClick={onClose}
            className="inline-block bg-white/5 hover:bg-white/10 text-white px-6 py-2 rounded-xl font-bold transition-colors cursor-pointer"
          >
            Close
          </div>
        </div>
      </div>
    </div>
  );
};

export default LegalModal;
