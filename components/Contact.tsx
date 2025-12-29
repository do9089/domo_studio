
import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const Contact: React.FC = () => {
  const [status, setStatus] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    // Simulate API call
    setTimeout(() => {
      setStatus('success');
      setTimeout(() => setStatus(null), 3000);
    }, 1500);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        <div>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Let's Connect</h2>
          <p className="text-slate-400 text-lg mb-10 leading-relaxed">
            새로운 프로젝트 제안이나 협업 문의, 또는 단순히 기술적인 대화를 나누고 싶다면 언제든 연락주세요. 
            24시간 이내에 답변드리겠습니다.
          </p>

          <div className="space-y-8">
            <div className="flex items-center gap-6">
              <div className="w-14 h-14 bg-slate-800 rounded-2xl flex items-center justify-center border border-slate-700">
                <Mail className="text-indigo-400" size={24} />
              </div>
              <div>
                <p className="text-sm text-slate-500 uppercase font-bold tracking-widest">Email</p>
                <p className="text-lg font-medium text-white">neo@neoport.ai</p>
              </div>
            </div>
            
            <div className="flex items-center gap-6">
              <div className="w-14 h-14 bg-slate-800 rounded-2xl flex items-center justify-center border border-slate-700">
                <Phone className="text-blue-400" size={24} />
              </div>
              <div>
                <p className="text-sm text-slate-500 uppercase font-bold tracking-widest">Phone</p>
                <p className="text-lg font-medium text-white">+82 10-1234-5678</p>
              </div>
            </div>

            <div className="flex items-center gap-6">
              <div className="w-14 h-14 bg-slate-800 rounded-2xl flex items-center justify-center border border-slate-700">
                <MapPin className="text-purple-400" size={24} />
              </div>
              <div>
                <p className="text-sm text-slate-500 uppercase font-bold tracking-widest">Location</p>
                <p className="text-lg font-medium text-white">Seoul, South Korea</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-slate-800 p-8 md:p-10 rounded-3xl border border-slate-700 shadow-xl">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-bold text-slate-400 mb-2 uppercase tracking-wide">Name</label>
                <input 
                  type="text" 
                  required
                  placeholder="홍길동"
                  className="w-full px-5 py-4 bg-slate-900 border border-slate-700 rounded-xl text-white focus:outline-none focus:border-indigo-500 transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-400 mb-2 uppercase tracking-wide">Email</label>
                <input 
                  type="email" 
                  required
                  placeholder="example@mail.com"
                  className="w-full px-5 py-4 bg-slate-900 border border-slate-700 rounded-xl text-white focus:outline-none focus:border-indigo-500 transition-colors"
                />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-bold text-slate-400 mb-2 uppercase tracking-wide">Subject</label>
              <input 
                type="text" 
                required
                placeholder="프로젝트 문의"
                className="w-full px-5 py-4 bg-slate-900 border border-slate-700 rounded-xl text-white focus:outline-none focus:border-indigo-500 transition-colors"
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-slate-400 mb-2 uppercase tracking-wide">Message</label>
              <textarea 
                rows={4} 
                required
                placeholder="내용을 입력해주세요..."
                className="w-full px-5 py-4 bg-slate-900 border border-slate-700 rounded-xl text-white focus:outline-none focus:border-indigo-500 transition-colors resize-none"
              ></textarea>
            </div>

            <button 
              disabled={status === 'sending' || status === 'success'}
              className={`w-full py-5 rounded-xl font-bold flex items-center justify-center gap-3 transition-all ${
                status === 'success' ? 'bg-green-600 text-white' : 'bg-indigo-600 hover:bg-indigo-700 text-white'
              }`}
            >
              {status === 'sending' ? 'Sending...' : status === 'success' ? 'Message Sent!' : 'Send Message'}
              <Send size={18} />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
