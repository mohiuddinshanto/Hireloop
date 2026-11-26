'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Button, Card } from '@heroui/react';
import { FiCheck, FiUser, FiBriefcase, FiHelpCircle, FiChevronDown, FiZap, FiArrowRight, FiStar } from 'react-icons/fi';

/* ─── Animated counter hook ─── */
function useCountUp(target, duration = 800, start = false) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime = null;
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setValue(Math.floor(progress * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration, start]);
  return value;
}

/* ─── Particle background ─── */
function ParticleField() {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
    const particles = Array.from({ length: 55 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.2 + 0.3,
      dx: (Math.random() - 0.5) * 0.3,
      dy: (Math.random() - 0.5) * 0.3,
      o: Math.random() * 0.4 + 0.1,
    }));
    let raf;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(139,92,246,${p.o})`;
        ctx.fill();
        p.x += p.dx; p.y += p.dy;
        if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.dy *= -1;
      });
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(raf);
  }, []);
  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ opacity: 0.6 }}
    />
  );
}

/* ─── Animated number ─── */
function AnimatedPrice({ price, started }) {
  const num = parseInt(price.replace('$', '')) || 0;
  const count = useCountUp(num, 600, started);
  if (price === '$0') return <span>$0</span>;
  return <span>${count}</span>;
}

const PricingPage = () => {
  const [billingType, setBillingType] = useState('seeker');
  const [openFaq, setOpenFaq] = useState(null);
  const [animStarted, setAnimStarted] = useState(false);
  const [hoveredCard, setHoveredCard] = useState(null);

  useEffect(() => {
    const timer = setTimeout(() => setAnimStarted(true), 300);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => setAnimStarted(true), 50);
    return () => clearTimeout(timer);
  }, [billingType]);

  const toggleFaq = (index) => setOpenFaq(openFaq === index ? null : index);

  const seekerPlans = [
    {
      name: 'Free',
      id: 'seeker_free',
      price: '$0',
      period: 'forever',
      description: 'Explore opportunities and kickstart your career journey with no cost.',
      features: [
        'Browse & save up to 10 jobs',
        'Apply to up to 3 jobs/month',
        'Basic profile template',
        'Standard email alerts',
      ],
      buttonText: 'Get Started Free',
      tier: 'default',
    },
    {
      name: 'Pro',
      id: 'seeker_pro',
      price: '$19',
      period: 'per month',
      description: 'Built for serious candidates who want every competitive edge.',
      features: [
        'Apply to up to 30 jobs/month',
        'Unlimited saved jobs',
        'Advanced application tracking',
        'Salary & market insights',
      ],
      buttonText: 'Upgrade to Pro',
      tier: 'popular',
      popular: true,
    },
    {
      name: 'Premium',
      id: 'seeker_premium',
      price: '$39',
      period: 'per month',
      description: 'Maximum visibility and unlimited access to accelerate growth.',
      features: [
        'Everything in Pro',
        'Unlimited job applications',
        'Profile boost to top recruiters',
        'Early access to new jobs',
        '24/7 Priority support',
      ],
      buttonText: 'Go Premium',
      tier: 'premium',
    },
  ];

  const recruiterPlans = [
    {
      name: 'Free',
      id: 'recruiter_free',
      price: '$0',
      period: 'forever',
      description: 'Perfect for companies just beginning to evaluate the platform.',
      features: [
        'Up to 3 active job posts',
        'Basic applicant dashboard',
        'Standard listing visibility',
        'Email notification alerts',
      ],
      buttonText: 'Start Hiring',
      tier: 'default',
    },
    {
      name: 'Growth',
      id: 'recruiter_growth',
      price: '$49',
      period: 'per month',
      description: 'Designed for expanding teams with consistent hiring pipelines.',
      features: [
        'Up to 10 active job posts',
        'Full applicant tracking (ATS)',
        'Basic recruitment analytics',
        'Priority email support',
      ],
      buttonText: 'Choose Growth',
      tier: 'popular',
      popular: true,
    },
    {
      name: 'Enterprise',
      id: 'recruiter_enterprise',
      price: '$149',
      period: 'per month',
      description: 'Advanced features and dedicated support for large organizations.',
      features: [
        'Up to 50 active job posts',
        'Advanced analytics & pipeline',
        'Featured listings for max reach',
        'Team collaboration & sub-accounts',
        'Custom company branding',
        'Dedicated account manager',
      ],
      buttonText: 'Contact Sales',
      tier: 'premium',
    },
  ];

  const faqs = [
    {
      question: 'Can I cancel my subscription anytime?',
      answer: 'Yes, absolutely. Cancel directly from your billing dashboard. You retain paid features until the end of your current billing cycle — no questions asked.',
    },
    {
      question: 'Do you offer refunds?',
      answer: 'Since premium features are unlocked immediately, we generally do not offer refunds. However, if you encounter any technical issues, our support team will make it right.',
    },
    {
      question: 'What payment methods do you accept?',
      answer: 'Visa, Mastercard, American Express, and popular digital wallets. Local payment options are available depending on your region.',
    },
    {
      question: 'Can I switch between plans later?',
      answer: 'Yes! Upgrade or downgrade anytime. Mid-month upgrades are prorated, and your new limits unlock instantly.',
    },
  ];

  const currentPlans = billingType === 'seeker' ? seekerPlans : recruiterPlans;

  const tierStyles = {
    default: {
      card: 'border border-white/5 bg-[#0f0f0f]/80',
      badge: '',
      price: 'text-white/80',
      button: 'bg-white/5 hover:bg-white/10 text-white border border-white/10',
      check: 'text-violet-400',
    },
    popular: {
      card: 'border border-violet-500/40 bg-gradient-to-b from-violet-950/60 to-[#0f0f0f]/90',
      badge: 'Most Popular',
      price: 'text-white',
      button: 'bg-violet-600 hover:bg-violet-500 text-white shadow-lg shadow-violet-900/50',
      check: 'text-violet-300',
    },
    premium: {
      card: 'border border-fuchsia-500/30 bg-gradient-to-b from-fuchsia-950/40 to-[#0f0f0f]/90',
      badge: 'Premium',
      price: 'text-white',
      button: 'bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 text-white shadow-lg shadow-fuchsia-900/40',
      check: 'text-fuchsia-300',
    },
  };

  return (
    <div
      className="relative min-h-screen overflow-hidden"
      style={{ background: '#080808', fontFamily: "'Sora', 'DM Sans', system-ui, sans-serif" }}
    >
      {/* Google Font */}
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600;700;800&family=DM+Mono:wght@400;500&display=swap');`}</style>

      {/* Particle BG */}
      <div className="absolute inset-0 overflow-hidden">
        <ParticleField />
        {/* Mesh glows */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[500px] rounded-full"
          style={{ background: 'radial-gradient(ellipse, rgba(139,92,246,0.12) 0%, transparent 70%)' }} />
        <div className="absolute bottom-0 right-0 w-[600px] h-[600px]"
          style={{ background: 'radial-gradient(ellipse, rgba(217,70,239,0.07) 0%, transparent 70%)' }} />
        {/* Grid lines */}
        <div className="absolute inset-0" style={{
          backgroundImage: 'linear-gradient(rgba(139,92,246,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(139,92,246,0.04) 1px, transparent 1px)',
          backgroundSize: '72px 72px',
        }} />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-24">

        {/* ─── Header ─── */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-6"
            style={{ background: 'rgba(139,92,246,0.12)', border: '1px solid rgba(139,92,246,0.25)' }}>
            <FiZap size={12} style={{ color: '#a78bfa' }} className="animate-pulse" />
            <span style={{ color: '#a78bfa', fontSize: '12px', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
              Simple Pricing
            </span>
          </div>

          <h1 className="font-black tracking-tight leading-none mb-5" style={{ fontSize: 'clamp(2.5rem, 6vw, 4rem)', color: '#fff' }}>
            Plans built for{' '}
            <span style={{
              background: 'linear-gradient(135deg, #a78bfa 0%, #e879f9 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}>
              every stage
            </span>
          </h1>

          <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: '1.05rem', maxWidth: '520px', margin: '0 auto 2.5rem', lineHeight: 1.7 }}>
            No hidden fees. No lock-ins. Upgrade or cancel seamlessly &mdash; your growth, your pace.
          </p>

          {/* Toggle */}
          <div className="inline-flex p-1 rounded-2xl" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}>
            {[
              { id: 'seeker', label: 'Job Seekers', icon: <FiUser size={14} /> },
              { id: 'recruiter', label: 'Recruiters', icon: <FiBriefcase size={14} /> },
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setBillingType(tab.id)}
                className="relative flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm transition-all duration-300"
                style={{
                  background: billingType === tab.id ? 'linear-gradient(135deg, #7c3aed, #9333ea)' : 'transparent',
                  color: billingType === tab.id ? '#fff' : 'rgba(255,255,255,0.4)',
                  boxShadow: billingType === tab.id ? '0 4px 20px rgba(124,58,237,0.4)' : 'none',
                }}
              >
                {tab.icon}
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* ─── Pricing Cards ─── */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-28 items-stretch">
          {currentPlans.map((plan, idx) => {
            const s = tierStyles[plan.tier];
            const isHovered = hoveredCard === idx;
            return (
              <div
                key={`${billingType}-${idx}`}
                className={`relative flex flex-col rounded-2xl transition-all duration-500 ${s.card}`}
                style={{
                  backdropFilter: 'blur(20px)',
                  transform: plan.popular ? 'scale(1.035)' : isHovered ? 'translateY(-4px)' : 'none',
                  boxShadow: plan.popular
                    ? '0 0 0 1px rgba(139,92,246,0.3), 0 24px 60px rgba(139,92,246,0.18)'
                    : isHovered
                      ? '0 12px 40px rgba(0,0,0,0.5)'
                      : '0 4px 20px rgba(0,0,0,0.3)',
                  animation: `fadeSlideUp 0.5s ease ${idx * 0.1}s both`,
                }}
                onMouseEnter={() => setHoveredCard(idx)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                <style>{`
                  @keyframes fadeSlideUp {
                    from { opacity: 0; transform: translateY(20px) ${plan.popular ? 'scale(1.035)' : ''}; }
                    to { opacity: 1; transform: translateY(0) ${plan.popular ? 'scale(1.035)' : ''}; }
                  }
                `}</style>

                {plan.popular && (
                  <div className="absolute -top-4 left-0 right-0 flex justify-center">
                    <span className="flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-bold"
                      style={{ background: 'linear-gradient(135deg, #7c3aed, #a21caf)', color: '#fff', letterSpacing: '0.05em' }}>
                      <FiStar size={11} /> Most Popular
                    </span>
                  </div>
                )}
                {plan.tier === 'premium' && (
                  <div className="absolute -top-4 left-0 right-0 flex justify-center">
                    <span className="flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-bold"
                      style={{ background: 'linear-gradient(135deg, #9333ea, #c026d3)', color: '#fff', letterSpacing: '0.05em' }}>
                      <FiZap size={11} /> Premium
                    </span>
                  </div>
                )}

                {/* Card header */}
                <div className="p-7 pt-10 pb-6">
                  <p className="font-bold text-sm mb-1" style={{ color: 'rgba(255,255,255,0.4)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                    {plan.name}
                  </p>
                  <div className="flex items-baseline gap-1.5 mt-3 mb-3">
                    <span className={`font-black leading-none ${s.price}`} style={{ fontSize: '3rem' }}>
                      <AnimatedPrice price={plan.price} started={animStarted} />
                    </span>
                    <div className="flex flex-col">
                      <span style={{ color: 'rgba(255,255,255,0.3)', fontSize: '13px' }}>{plan.period}</span>
                    </div>
                  </div>
                  <p style={{ color: 'rgba(255,255,255,0.38)', fontSize: '13px', lineHeight: 1.65, minHeight: '38px' }}>
                    {plan.description}
                  </p>
                </div>

                {/* Divider */}
                <div className="mx-7" style={{ height: '1px', background: 'rgba(255,255,255,0.06)' }} />

                {/* Features */}
                <div className="p-7 flex-grow">
                  <p style={{ color: 'rgba(255,255,255,0.25)', fontSize: '11px', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '16px' }}>
                    What&apos;s included
                  </p>
                  <ul className="space-y-3">
                    {plan.features.map((f, fi) => (
                      <li key={fi} className="flex items-start gap-3">
                        <span className={`mt-0.5 flex-shrink-0 ${s.check}`}>
                          <FiCheck size={14} strokeWidth={2.5} />
                        </span>
                        <span style={{ color: 'rgba(255,255,255,0.6)', fontSize: '14px', lineHeight: 1.5 }}>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTA */}
                <div className="p-7 pt-2">
                  {plan.price === '$0' ? (
                    <a href="/signup" className={`w-full flex items-center justify-center gap-2 py-3.5 rounded-xl font-semibold text-sm transition-all duration-300 ${s.button}`} style={{ letterSpacing: '0.02em' }}>
                      {plan.buttonText}<FiArrowRight size={15} />
                    </a>
                  ) : (
                    <form action="/api/checkout_sessions" method="POST">
                      <input type="hidden" name="plan_id" value={plan.id} />
                      <button type="submit" className={`w-full flex items-center justify-center gap-2 py-3.5 rounded-xl font-semibold text-sm transition-all duration-300 ${s.button}`} style={{ letterSpacing: '0.02em' }}>
                        {plan.buttonText}<FiArrowRight size={15} />
                      </button>
                    </form>
                  )}
                  
                </div>
              </div>
            );
          })}
        </div>

        {/* ─── Stats row ─── */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-28">
          {[
            { value: '50K+', label: 'Active Jobs' },
            { value: '120K+', label: 'Job Seekers' },
            { value: '8K+', label: 'Companies' },
            { value: '98%', label: 'Satisfaction' },
          ].map((stat, i) => (
            <div key={i} className="text-center py-6 px-4 rounded-2xl" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
              <p className="font-black mb-1" style={{ fontSize: '1.75rem', background: 'linear-gradient(135deg, #a78bfa, #e879f9)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                {stat.value}
              </p>
              <p style={{ color: 'rgba(255,255,255,0.35)', fontSize: '12px', fontWeight: 500, letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* ─── FAQ ─── */}
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl mb-4"
              style={{ background: 'rgba(139,92,246,0.12)', border: '1px solid rgba(139,92,246,0.2)' }}>
              <FiHelpCircle size={20} style={{ color: '#a78bfa' }} />
            </div>
            <h2 className="font-black tracking-tight text-white mb-2" style={{ fontSize: '2rem' }}>
              Common questions
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.35)', fontSize: '14px' }}>
              Everything you need to know about billing and subscriptions.
            </p>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div key={index} className="rounded-2xl overflow-hidden transition-all duration-300"
                  style={{
                    background: isOpen ? 'rgba(139,92,246,0.07)' : 'rgba(255,255,255,0.03)',
                    border: `1px solid ${isOpen ? 'rgba(139,92,246,0.3)' : 'rgba(255,255,255,0.06)'}`,
                  }}>
                  <button
                    type="button"
                    className="w-full flex items-center justify-between px-6 py-5 text-left focus:outline-none"
                    onClick={() => toggleFaq(index)}
                  >
                    <span className="font-semibold text-sm pr-4 transition-colors duration-200"
                      style={{ color: isOpen ? '#c4b5fd' : 'rgba(255,255,255,0.75)' }}>
                      {faq.question}
                    </span>
                    <span className="flex-shrink-0 transition-transform duration-300" style={{ transform: isOpen ? 'rotate(180deg)' : 'none' }}>
                      <FiChevronDown size={16} style={{ color: isOpen ? '#a78bfa' : 'rgba(255,255,255,0.3)' }} />
                    </span>
                  </button>

                  <div style={{
                    maxHeight: isOpen ? '200px' : '0',
                    overflow: 'hidden',
                    transition: 'max-height 0.3s ease',
                  }}>
                    <p className="px-6 pb-5 text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.4)' }}>
                      {faq.answer}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ─── Bottom CTA ─── */}
        <div className="mt-20 text-center py-14 px-8 rounded-3xl relative overflow-hidden"
          style={{ background: 'linear-gradient(135deg, rgba(124,58,237,0.15) 0%, rgba(168,85,247,0.08) 50%, rgba(217,70,239,0.12) 100%)', border: '1px solid rgba(139,92,246,0.2)' }}>
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(139,92,246,0.1) 0%, transparent 50%), radial-gradient(circle at 80% 50%, rgba(217,70,239,0.08) 0%, transparent 50%)',
          }} />
          <div className="relative">
            <p className="font-black text-white mb-3" style={{ fontSize: '1.75rem' }}>
              Still have questions?
            </p>
            <p style={{ color: 'rgba(255,255,255,0.4)', marginBottom: '1.5rem', fontSize: '14px' }}>
              Our team is happy to walk you through the right plan for your needs.
            </p>
            <button className="inline-flex items-center gap-2 px-7 py-3 rounded-xl font-semibold text-sm text-white"
              style={{ background: 'linear-gradient(135deg, #7c3aed, #a21caf)', boxShadow: '0 8px 32px rgba(124,58,237,0.35)' }}>
              Talk to us <FiArrowRight size={15} />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default PricingPage;
