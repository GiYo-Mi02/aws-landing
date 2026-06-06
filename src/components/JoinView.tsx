import React, { useState } from 'react';
import { CheckCircle2, Cloud, ArrowRight, ClipboardCheck, Sparkles, User, Mail, GraduationCap, Compass, Share2, Users, Cpu, PenTool, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { TESTIMONIALS } from '../data';

interface JoinViewProps {
  onNavigate: (page: string) => void;
}

export default function JoinView({ onNavigate }: JoinViewProps) {
  // Form input states
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    courseYear: '',
    university: '',
    department: 'cloud',
    reason: '',
    heardAbout: 'Social Media'
  });

  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (formErrors[name]) {
      setFormErrors({ ...formErrors, [name]: '' });
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Verification
    const errors: Record<string, string> = {};
    if (!formData.fullName.trim()) errors.fullName = 'Full Name is required';
    if (!formData.email.trim()) {
      errors.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = 'Please provide a valid email';
    }
    if (!formData.courseYear.trim()) errors.courseYear = 'Course & Year is required';
    if (!formData.university.trim()) errors.university = 'University is required';
    if (!formData.reason.trim() || formData.reason.length < 15) {
      errors.reason = 'Please give a short reason (min 15 characters)';
    }

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    // Submit Simulation
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 1500);
  };

  const handleResetForm = () => {
    setFormData({
      fullName: '',
      email: '',
      courseYear: '',
      university: '',
      department: 'cloud',
      reason: '',
      heardAbout: 'Social Media'
    });
    setSubmitSuccess(false);
  };

  return (
    <div id="join-view" className="relative text-white overflow-hidden pt-16">
      
      {/* 6.1 HERO (60vh) */}
      <section id="join-hero" className="relative min-h-[50vh] flex flex-col justify-center py-20 px-4 md:px-0 bg-[#0B1A2E] border-b border-[#1A3A6B]/30">
        <div className="absolute inset-0 bg-[#12243A]/15 pointer-events-none" />
        <div className="absolute bottom-4 right-10 text-[#1A3A6B]/20 pointer-events-none hidden md:block">
          <Cloud size={140} />
        </div>

        <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 relative z-10 text-left grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8">
            {/* Breadcrumb */}
            <nav id="breadcrumb" className="text-xs font-sans text-white/50 tracking-wide mb-4">
              <button
                onClick={() => onNavigate('home')}
                className="hover:text-[#E8A020] transition-colors cursor-pointer"
              >
                Home
              </button>
              <span className="mx-2">›</span>
              <span className="text-[#B8CCE0]">Join Flight</span>
            </nav>

            <h1 className="font-display font-extrabold text-4xl md:text-5xl lg:text-5xl text-white uppercase tracking-tight max-w-4xl leading-tight font-medium">
              Take Flight. <br />
              <span className="text-[#E8A020]">Apply Today.</span>
            </h1>
            <p className="font-sans text-sm md:text-base text-[#B8CCE0] mt-6 max-w-2xl leading-relaxed">
              Ascend to new technical milestones! We welcome student builders of all departments, courses, and prior experience levels to learn enterprise cloud technology together.
            </p>
          </div>

          <div className="lg:col-span-4 relative hidden lg:flex items-center justify-end select-none opacity-20 transform translate-y-6 pointer-events-none">
            {/* Heron Silhouette SVG decor */}
            <svg
              width="220"
              height="220"
              viewBox="0 0 100 100"
              fill="none"
              stroke="#4AADCF"
              strokeWidth="1.2"
              strokeLinecap="round"
            >
              <path d="M 12,85 L 42,45 L 75,10 L 48,48 Z" />
              <path d="M 42,45 L 95,35 L 48,48 Z" />
              <path d="M 48,48 L 38,95 L 42,45" />
            </svg>
          </div>
        </div>
      </section>

      {/* 6.2 TWO TRACKS DESCRIPTION */}
      <section id="join-tracks" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="font-display font-medium text-[#4AADCF] text-xs uppercase tracking-widest">
            ALIGN FLIGHT PATH
          </span>
          <h2 className="font-display font-extrabold text-3xl md:text-3xl text-white uppercase mt-3">
            Two Ways to Join Our Nest
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* General Membership Card */}
          <div id="track-general" className="bg-[#12243A] p-8 md:p-10 rounded-2xl border-2 border-[#E8A020]/20 flex flex-col justify-between items-start text-left relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 bg-[#E8A020]/10 font-mono text-[9px] text-[#E8A020] font-bold rounded-bl-xl uppercase tracking-wider">
              Unlimited Seats
            </div>
            <div>
              <div className="p-3 bg-[#E8A020]/10 rounded-xl inline-block text-[#E8A020]">
                <Users className="h-6 w-6" />
              </div>
              <h3 className="font-display text-lg font-bold text-white uppercase mt-6">
                General Membership
              </h3>
              <p className="font-sans text-xs text-[#B8CCE0] mt-4 leading-relaxed">
                Open to absolutely all university students. Register in seconds to get on our core mailing list, access our open Discord dev channels, and attend our bi-weekly webinars, mixers, and large-scale hackathons.
              </p>
              <ul className="mt-6 space-y-2 font-sans text-xs text-[#B8CCE0] list-none p-0">
                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-[#E8A020]" /> Core Discord technical vaults</li>
                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-[#E8A020]" /> Weekly webinars and public syncs</li>
                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-[#E8A020]" /> Regional Hackathon alignments</li>
              </ul>
            </div>
            <div className="w-full mt-8 pt-4 border-t border-[#1A3A6B]/30 flex items-center justify-between text-xs font-sans text-white/40 font-bold">
              <span>Cost: $0 / Free</span>
              <span className="text-[#E8A020] flex items-center gap-1">Ready Below <ChevronDown size={14} className="animate-bounce" /></span>
            </div>
          </div>

          {/* SBD Track Custom Card */}
          <div id="track-sbd" className="bg-[#12243A] p-8 md:p-10 rounded-2xl border-2 border-[#4AADCF]/30 flex flex-col justify-between items-start text-left relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 bg-[#4AADCF]/10 font-mono text-[9px] text-[#4AADCF] font-bold rounded-bl-xl uppercase tracking-wider">
              Cohort Limited
            </div>
            <div>
              <div className="p-3 bg-[#4AADCF]/10 rounded-xl inline-block text-[#4AADCF]">
                <Cpu className="h-6 w-6" />
              </div>
              <h3 className="font-display text-lg font-bold text-white uppercase mt-6">
                Skill Builder (SBD) Track
              </h3>
              <p className="font-sans text-xs text-[#B8CCE0] mt-4 leading-relaxed">
                Our active specialized academy. Apply for one of our 6 niche departments (e.g. Cloud, AI, Web Dev). Undergo twice-weekly hands-on guided labs, maintain direct cloud sandbox access, and deploy localized projects with peer-to-peer student mentors.
              </p>
              <ul className="mt-6 space-y-2 font-sans text-xs text-[#B8CCE0] list-none p-0">
                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-[#4AADCF]" /> Twice-weekly structured code labs</li>
                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-[#4AADCF]" /> $50+ AWS Console Sandbox credits</li>
                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-[#4AADCF]" /> Dedicated Cohort Certificate of Completion</li>
              </ul>
            </div>
            <div className="w-full mt-8 pt-4 border-t border-[#1A3A6B]/30 flex items-center justify-between text-xs font-sans text-white/40 font-bold">
              <span>Cohort Sync Quarterly</span>
              <span className="text-[#4AADCF] flex items-center gap-1">Select in Form Below <PenTool size={12} /></span>
            </div>
          </div>
        </div>
      </section>

      {/* 6.3 MAIN REGISTRATION FORM AND SUCCESS OVERLAY */}
      <section id="application-form-section" className="py-20 bg-[#12243A]/10 border-t border-[#1A3A6B]/20 scroll-mt-24">
        <div className="max-w-3xl mx-auto px-4">
          
          <AnimatePresence mode="wait">
            {!submitSuccess ? (
              <motion.div
                key="form-card"
                initial={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                id="application-form-card"
                className="bg-[#12243A] border border-[#1A3A6B]/40 rounded-2xl p-6 md:p-10 shadow-2xl relative text-left"
              >
                {/* Horizontal elegant gold accent indicator */}
                <div className="absolute top-0 left-0 w-full h-1.5 bg-[#E8A020]" />

                <div className="flex items-center gap-3 mb-8 border-b border-[#1A3A6B]/30 pb-4">
                  <ClipboardCheck className="text-[#E8A020]" size={24} />
                  <div>
                    <h3 className="font-display text-lg font-bold text-white uppercase leading-none">
                      Membership Entry Form
                    </h3>
                    <span className="text-[10px] font-sans text-[#B8CCE0]/50 tracking-wider font-extrabold uppercase mt-1 inline-block">
                      Term Summer Cohort Enrollment
                    </span>
                  </div>
                </div>

                <form onSubmit={handleFormSubmit} className="space-y-6">
                  
                  {/* Row 1: Full Name */}
                  <div id="form-group-fullname" className="flex flex-col gap-2">
                    <label htmlFor="fullName" className="font-sans text-xs font-bold text-[#B8CCE0] uppercase tracking-wider flex items-center gap-1.5">
                      <User size={13} className="text-[#E8A020]" /> Full Name
                    </label>
                    <input
                      type="text"
                      id="fullName"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleInputChange}
                      placeholder="e.g. Christian Vance"
                      className="bg-[#0B1A2E]/50 border border-[#1A3A6B]/60 focus:border-[#E8A020] rounded-lg px-4 py-3 text-sm text-white focus:outline-none transition-colors w-full"
                    />
                    {formErrors.fullName && <span className="text-xs text-red-400 font-bold mt-1">{formErrors.fullName}</span>}
                  </div>

                  {/* Row 2: Email */}
                  <div id="form-group-email" className="flex flex-col gap-2">
                    <label htmlFor="email" className="font-sans text-xs font-bold text-[#B8CCE0] uppercase tracking-wider flex items-center gap-1.5">
                      <Mail size={13} className="text-[#E8A020]" /> Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="e.g. vance@university.edu"
                      className="bg-[#0B1A2E]/50 border border-[#1A3A6B]/60 focus:border-[#E8A020] rounded-lg px-4 py-3 text-sm text-white focus:outline-none transition-colors w-full"
                    />
                    {formErrors.email && <span className="text-xs text-red-400 font-bold mt-1">{formErrors.email}</span>}
                  </div>

                  {/* Row 3: Grid of Course details and University */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div id="form-group-course" className="flex flex-col gap-2 text-left">
                      <label htmlFor="courseYear" className="font-sans text-xs font-bold text-[#B8CCE0] uppercase tracking-wider flex items-center gap-1.5">
                        <GraduationCap size={13} className="text-[#E8A020]" /> Course & Year
                      </label>
                      <input
                        type="text"
                        id="courseYear"
                        name="courseYear"
                        value={formData.courseYear}
                        onChange={handleInputChange}
                        placeholder="e.g. BS CS - 3rd Year"
                        className="bg-[#0B1A2E]/50 border border-[#1A3A6B]/60 focus:border-[#E8A020] rounded-lg px-4 py-3 text-sm text-white focus:outline-none transition-colors w-full"
                      />
                      {formErrors.courseYear && <span className="text-xs text-red-200 mt-1">{formErrors.courseYear}</span>}
                    </div>

                    <div id="form-group-university" className="flex flex-col gap-2 text-left">
                      <label htmlFor="university" className="font-sans text-xs font-bold text-[#B8CCE0] uppercase tracking-wider flex items-center gap-1.5">
                        <Compass size={13} className="text-[#E8A020]" /> University Location
                      </label>
                      <input
                        type="text"
                        id="university"
                        name="university"
                        value={formData.university}
                        onChange={handleInputChange}
                        placeholder="e.g. State Tech University"
                        className="bg-[#0B1A2E]/50 border border-[#1A3A6B]/60 focus:border-[#E8A020] rounded-lg px-4 py-3 text-sm text-white focus:outline-none transition-colors w-full"
                      />
                      {formErrors.university && <span className="text-xs text-red-200 mt-1">{formErrors.university}</span>}
                    </div>
                  </div>

                  {/* Row 4: Department selection */}
                  <div id="form-group-dept" className="flex flex-col gap-2 text-left">
                    <label htmlFor="department" className="font-sans text-xs font-bold text-[#B8CCE0] uppercase tracking-wider">
                      Department / Specialization of Interest
                    </label>
                    <select
                      id="department"
                      name="department"
                      value={formData.department}
                      onChange={handleInputChange}
                      className="bg-[#0B1A2E]/90 border border-[#1A3A6B]/60 focus:border-[#E8A020] rounded-lg px-4 py-3 text-sm text-white focus:outline-none cursor-pointer w-full"
                    >
                      <option value="cloud">Cloud & Infrastructure (DevOps, VPC, EC2, Terraform)</option>
                      <option value="ai">Artificial Intelligence (Machine Learning, SageMaker, GPT)</option>
                      <option value="web">Web Development (React, Fullstack API, Amplify)</option>
                      <option value="data">Data Engineering (Glue, Redshift, Pipelines)</option>
                      <option value="iot">Internet of Things (Sensors, ESP32, MQTT protocols)</option>
                      <option value="entrepreneurship">Entrepreneurship (Startup Fit, AWS cost tracking)</option>
                    </select>
                  </div>

                  {/* Row 5: Motivation TextArea text essays */}
                  <div id="form-group-reason" className="flex flex-col gap-2 text-left">
                    <label htmlFor="reason" className="font-sans text-xs font-bold text-[#B8CCE0] uppercase tracking-wider">
                      Why do you want to join AWS Learning Club?
                    </label>
                    <textarea
                      id="reason"
                      name="reason"
                      rows={4}
                      value={formData.reason}
                      onChange={handleInputChange}
                      placeholder="Tell us what excites you about cloud workflows or our departments and what you want to learn..."
                      className="bg-[#0B1A2E]/50 border border-[#1A3A6B]/60 focus:border-[#E8A020] rounded-lg px-4 py-3 text-sm text-white focus:outline-none transition-colors w-full resize-none leading-relaxed"
                    />
                    {formErrors.reason ? (
                      <span className="text-xs text-red-100 mt-1">{formErrors.reason}</span>
                    ) : (
                      <span className="text-[10px] text-[#B8CCE0]/40 italic">Describe your motivation. Minimum 15 characters.</span>
                    )}
                  </div>

                  {/* Row 6: Referral channel */}
                  <div id="form-group-heard" className="flex flex-col gap-2 text-left">
                    <label htmlFor="heardAbout" className="font-sans text-xs font-bold text-[#B8CCE0] uppercase tracking-wider">
                      How did you hear about us?
                    </label>
                    <select
                      id="heardAbout"
                      name="heardAbout"
                      value={formData.heardAbout}
                      onChange={handleInputChange}
                      className="bg-[#0B1A2E]/90 border border-[#1A3A6B]/60 focus:border-[#E8A020] rounded-lg px-4 py-3 text-sm text-white focus:outline-none cursor-pointer w-full"
                    >
                      <option value="Social Media">Instagram / Twitter feed announcements</option>
                      <option value="Campus Flyer">Physical flyers / Class bulletin posters</option>
                      <option value="Professor Referral">In-class referral by computer science professor</option>
                      <option value="Alumni Recommendation">Recommendation by active Heron alumni</option>
                      <option value="Tech Event">Attended a previous open hackathon webinar</option>
                    </select>
                  </div>

                  {/* CTA Submit trigger */}
                  <div className="pt-4">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className={`w-full py-4 bg-[#E8A020] hover:bg-white hover:text-[#0B1A2E] hover:shadow-[0_0_25px_rgba(232,160,32,0.65)] disabled:bg-[#E8A020]/50 text-[#0B1A2E] font-sans font-extrabold text-xs uppercase tracking-widest rounded-lg shadow-xl transition-all duration-300 cursor-pointer ${
                        isSubmitting ? 'animate-pulse' : ''
                      }`}
                    >
                      {isSubmitting ? 'Triage Processing...' : 'Submit Application'}
                    </button>
                    <p className="font-sans text-[10px] text-[#B8CCE0]/40 text-center mt-3">
                      We'll reach out within 3–5 business days with onboarding links and onboarding confirmation templates.
                    </p>
                  </div>
                </form>
              </motion.div>
            ) : (
              <motion.div
                key="success-card"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                id="application-success-card"
                className="bg-[#12243A] border border-emerald-500 rounded-2xl p-8 md:p-12 text-center shadow-2xl relative"
              >
                <div className="w-16 h-16 rounded-full bg-emerald-500 flex items-center justify-center text-[#0B1A2E] mx-auto mb-6 shadow-lg shadow-emerald-500/20">
                  <CheckCircle2 size={36} strokeWidth={2.5} />
                </div>
                <h3 className="font-display text-2xl font-black text-white uppercase tracking-wider leading-snug">
                  Application Submitted!
                </h3>
                <p className="font-sans text-sm text-[#B8CCE0] mt-4 leading-relaxed max-w-lg mx-auto">
                  Thank you, <strong className="text-white">{formData.fullName}</strong>. Your flight plan is officially locked under our catalog! We have dispatch confirmation templates to <strong className="text-white">{formData.email}</strong>.
                </p>

                <div className="bg-[#0B1A2E]/50 rounded-xl max-w-md mx-auto p-6 text-left border border-[#1A3A6B]/40 mt-8 space-y-3">
                  <span className="font-mono text-[10px] text-[#E8A020] uppercase font-black tracking-widest block">
                    SUMMARY TICKET FOR REGISTRATION
                  </span>
                  <div className="text-xs font-sans text-[#B8CCE0] flex justify-between"><span>Registry Track:</span> <span className="text-white font-bold">{formData.department.toUpperCase()} SBD Track</span></div>
                  <div className="text-xs font-sans text-[#B8CCE0] flex justify-between"><span>University Hub:</span> <span className="text-white">{formData.university}</span></div>
                  <div className="text-xs font-sans text-[#B8CCE0] flex justify-between"><span>Calendar Ticket:</span> <span className="text-[#4_AAD_CF] text-[#4AADCF] font-bold">Pending Approval email</span></div>
                </div>

                <div className="flex justify-center gap-4 mt-10">
                  <button
                    onClick={handleResetForm}
                    className="px-6 py-3 bg-[#1A3A6B] hover:bg-white hover:text-[#0B1A2E] border border-[#4AADCF]/20 font-sans font-bold text-white text-xs uppercase tracking-wider rounded transition-all duration-300 cursor-pointer"
                  >
                    Submit Another Registry
                  </button>
                  <button
                    onClick={() => onNavigate('home')}
                    className="px-6 py-3 bg-[#E8A020] hover:bg-white hover:text-[#0B1A2E] hover:shadow-[0_0_15px_rgba(232,160,32,0.5)] font-sans font-extrabold text-[#0B1A2E] text-xs uppercase tracking-wider rounded transition-all duration-300 cursor-pointer"
                  >
                    Back to Home
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* 6.4 WHAT HAPPENS NEXT STEPPER */}
      <section id="join-steps" className="py-24 bg-[#0B1A2E] border-t border-b border-[#1A3A6B]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="font-display font-medium text-[#4AADCF] text-xs uppercase tracking-widest">
            THE PIPELINE
          </span>
          <h2 className="font-display font-extrabold text-3xl md:text-3xl text-white uppercase mt-3 mb-16">
            What Happens Next?
          </h2>

          <div className="flex flex-col md:flex-row items-center justify-center gap-12 md:gap-8 max-w-4xl mx-auto relative">
            
            {/* Step 1 */}
            <div id="step-one" className="flex flex-col items-center text-center relative z-10 w-full max-w-[200px]">
              <div className="w-12 h-12 rounded-full bg-[#E8A020] text-[#0B1A2E] font-display font-black text-lg flex items-center justify-center select-none shadow-lg mb-4">
                1
              </div>
              <h4 className="font-display text-xs font-extrabold text-white uppercase tracking-wider">
                Submit Application
              </h4>
              <p className="font-sans text-[10.5px] text-[#B8CCE0] mt-2 leading-relaxed">
                Provide university details and specify core SBD tracks in the registration form.
              </p>
            </div>

            {/* Dashed line vector separator 1 */}
            <div className="h-10 w-px border-l-2 border-dashed border-[#1A3A6B] md:h-px md:w-20 md:border-t-2 md:border-l-0 shrink-0 select-none opacity-40" />

            {/* Step 2 */}
            <div id="step-two" className="flex flex-col items-center text-center relative z-10 w-full max-w-[200px]">
              <div className="w-12 h-12 rounded-full bg-[#E8A020] text-[#0B1A2E] font-display font-black text-lg flex items-center justify-center select-none shadow-lg mb-4">
                2
              </div>
              <h4 className="font-display text-xs font-extrabold text-white uppercase tracking-wider">
                Confirmation Mail
              </h4>
              <p className="font-sans text-[10.5px] text-[#B8CCE0] mt-2 leading-relaxed">
                Our leaders review motivations and send confirmation emails with Discord hooks.
              </p>
            </div>

            {/* Dashed line vector separator 2 */}
            <div className="h-10 w-px border-l-2 border-dashed border-[#1A3A6B] md:h-px md:w-20 md:border-t-2 md:border-l-0 shrink-0 select-none opacity-40" />

            {/* Step 3 */}
            <div id="step-three" className="flex flex-col items-center text-center relative z-10 w-full max-w-[200px]">
              <div className="w-12 h-12 rounded-full bg-[#E8A020] text-[#0B1A2E] font-display font-black text-lg flex items-center justify-center select-none shadow-lg mb-4">
                3
              </div>
              <h4 className="font-display text-xs font-extrabold text-white uppercase tracking-wider">
                Orientation Hub
              </h4>
              <p className="font-sans text-[10.5px] text-[#B8CCE0] mt-2 leading-relaxed">
                Attend active General Assembly orientations, greet cohorts, and align AWS credentials.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* 6.5 MEMBERS TESTIMONIALS */}
      <section id="join-testimonials" className="py-24 bg-[#12243A]/10 text-left">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="font-display font-medium text-[#4AADCF] text-xs uppercase tracking-widest">
              MEMBERS REPORT
            </span>
            <h2 className="font-display font-extrabold text-3xl md:text-3xl text-white uppercase mt-3">
              Hear From Other Herons
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {TESTIMONIALS.map((t, idx) => (
              <div
                key={idx}
                id={`testimonial-card-${idx}`}
                className="bg-[#12243A] border-l-4 border-l-[#E8A020] border-t border-r border-b border-[#1A3A6B]/40 rounded-xl p-8 flex flex-col justify-between items-start hover:border-[#4_AAD_CF]/30 duration-200"
              >
                <div className="w-full">
                  <span className="text-4xl text-[#E8A020]/25 font-display select-none block leading-none">“</span>
                  <p className="font-sans text-xs italic text-[#B8CCE0] mt-13 mt-2 leading-relaxed">
                    {t.quote}
                  </p>
                </div>
                
                <div className="mt-8 border-t border-[#1A3A6B]/20 pt-4 w-full flex items-center justify-between">
                  <div>
                    <h4 className="font-display text-xs font-extrabold text-white uppercase tracking-wide">
                      {t.name}
                    </h4>
                    <span className="font-sans text-[10px] text-white/40 block mt-1">
                      {t.details}
                    </span>
                  </div>
                  <span className="font-mono text-[9px] bg-[#1A3A6B] text-[#4_AAD_CF] text-[#4AADCF] px-2 py-0.5 rounded uppercase font-bold tracking-wider">
                    {t.departmentTag}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
