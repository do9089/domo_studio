
import React, { useState } from 'react';
import { Send, MapPin, Mail, Phone, CheckCircle2 } from 'lucide-react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    type: 'project',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Constructing the mailto link to fulfill the user's request
    const subject = encodeURIComponent(`[Portfolio Inquiry] ${formData.name} - ${formData.type}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\n` +
      `Email: ${formData.email}\n` +
      `Inquiry Type: ${formData.type}\n\n` +
      `Message:\n${formData.message}`
    );
    
    const mailtoUrl = `mailto:do9089@gmail.com?subject=${subject}&body=${body}`;

    // Small delay to simulate processing for better UX
    setTimeout(() => {
      window.location.href = mailtoUrl;
      setIsSubmitting(false);
      setIsSuccess(true);
      
      // Reset success state after 5 seconds
      setTimeout(() => setIsSuccess(false), 5000);
      
      // Optional: Clear form
      setFormData({ name: '', email: '', type: 'project', message: '' });
    }, 800);
  };

  return (
    <div className="min-h-screen pt-32 pb-20 container mx-auto px-6 bg-background">
      <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
        {/* Contact Info Section */}
        <div className="lg:w-1/3">
          <h1 className="text-5xl md:text-6xl font-black text-white mb-10 tracking-tighter uppercase leading-tight">
            Let's <br />Collaborate.
          </h1>
          <p className="text-gray-500 text-lg mb-16 font-light leading-relaxed">
            새로운 프로젝트 제안이나 협업 문의를 기다립니다.<br />
            AI 기반의 혁신적인 워크플로우로 비전을 현실로 만들어드립니다.
          </p>

          <div className="space-y-10">
            <div className="flex items-start group">
              <div className="p-3 bg-primary/10 rounded-lg mr-5 group-hover:bg-primary/20 transition-colors">
                <Mail className="text-primary" size={24} />
              </div>
              <div>
                <h4 className="text-white font-black text-sm uppercase tracking-widest mb-1">Email</h4>
                <a href="mailto:do9089@gmail.com" className="text-gray-500 hover:text-white transition-colors text-lg font-light">do9089@gmail.com</a>
              </div>
            </div>
            
            <div className="flex items-start group">
              <div className="p-3 bg-primary/10 rounded-lg mr-5 group-hover:bg-primary/20 transition-colors">
                <Phone className="text-primary" size={24} />
              </div>
              <div>
                <h4 className="text-white font-black text-sm uppercase tracking-widest mb-1">Phone</h4>
                <p className="text-gray-500 text-lg font-light">+82 10-3669-3042</p>
              </div>
            </div>
            
            <div className="flex items-start group">
              <div className="p-3 bg-primary/10 rounded-lg mr-5 group-hover:bg-primary/20 transition-colors">
                <MapPin className="text-primary" size={24} />
              </div>
              <div>
                <h4 className="text-white font-black text-sm uppercase tracking-widest mb-1">Office</h4>
                <p className="text-gray-500 text-lg font-light">Seoul, South Korea</p>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form Section */}
        <div className="lg:w-2/3 bg-[#141414] p-8 md:p-14 rounded-[2.5rem] border border-white/5 shadow-2xl relative overflow-hidden">
          {isSuccess && (
            <div className="absolute inset-0 bg-background/90 backdrop-blur-md z-50 flex flex-col items-center justify-center animate-in fade-in duration-500">
               <CheckCircle2 size={80} className="text-primary mb-6 animate-bounce" />
               <h3 className="text-3xl font-black text-white mb-2 uppercase tracking-tighter">메일 클라이언트가 실행되었습니다</h3>
               <p className="text-gray-400">전송 버튼을 눌러 문의를 완료해주세요. 감사합니다!</p>
               <button 
                onClick={() => setIsSuccess(false)}
                className="mt-10 text-primary font-black uppercase tracking-widest text-xs border-b border-primary pb-1"
               >
                 Close Notification
               </button>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <label className="block text-[10px] font-black text-gray-500 mb-3 uppercase tracking-[0.3em]">Name / Company</label>
                <input
                  type="text"
                  required
                  className="w-full bg-background/50 border border-white/10 rounded-xl p-5 text-white focus:outline-none focus:border-primary transition-all font-light"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-[10px] font-black text-gray-500 mb-3 uppercase tracking-[0.3em]">Email Address</label>
                <input
                  type="email"
                  required
                  className="w-full bg-background/50 border border-white/10 rounded-xl p-5 text-white focus:outline-none focus:border-primary transition-all font-light"
                  placeholder="your@email.com"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-black text-gray-500 mb-4 uppercase tracking-[0.3em]">Inquiry Type</label>
              <div className="grid grid-cols-2 gap-4">
                <button
                  type="button"
                  className={`py-5 rounded-xl border text-xs font-black tracking-widest uppercase transition-all ${
                    formData.type === 'project'
                      ? 'bg-primary/10 border-primary text-primary shadow-[0_0_20px_rgba(255,51,51,0.15)]'
                      : 'bg-background/30 border-white/10 text-gray-500 hover:border-white/30'
                  }`}
                  onClick={() => setFormData({...formData, type: 'project'})}
                >
                  프로젝트 의뢰
                </button>
                <button
                  type="button"
                  className={`py-5 rounded-xl border text-xs font-black tracking-widest uppercase transition-all ${
                    formData.type === 'hiring'
                      ? 'bg-primary/10 border-primary text-primary shadow-[0_0_20px_rgba(255,51,51,0.15)]'
                      : 'bg-background/30 border-white/10 text-gray-500 hover:border-white/30'
                  }`}
                  onClick={() => setFormData({...formData, type: 'hiring'})}
                >
                  채용 제안
                </button>
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-black text-gray-500 mb-3 uppercase tracking-[0.3em]">Message</label>
              <textarea
                rows={6}
                required
                className="w-full bg-background/50 border border-white/10 rounded-xl p-5 text-white focus:outline-none focus:border-primary transition-all font-light resize-none"
                placeholder="How can I help you?"
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className={`w-full py-6 bg-gradient-to-r from-primary to-[#ff6666] text-white font-black rounded-xl hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center group shadow-xl ${isSubmitting ? 'opacity-70 cursor-wait' : ''}`}
            >
              {isSubmitting ? (
                <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <Send size={20} className="mr-3 transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  <span className="uppercase tracking-[0.3em] text-sm">메시지 전송하기</span>
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
