import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Users, ArrowRight, Star, Shield, Brain, Heart } from 'lucide-react';
import Hero from '../components/Hero';
import FeatureCard from '../components/FeatureCard';
import StepCard from '../components/StepCard';
import styles from './LandingPage.module.css';

const FEATURES = [
  {
    icon: <Heart size={28} />,
    title: 'Neutral Advice',
    description: 'AI never takes sides. We help you understand both perspectives without judgment.',
  },
  {
    icon: <Brain size={28} />,
    title: 'Better Communication',
    description: 'Receive suggestions on expressing your feelings calmly and constructively.',
  },
  {
    icon: <Users size={28} />,
    title: 'Understand Perspectives',
    description: 'See both your point of view and your partner\'s to find common ground.',
  },
];

const STEPS = [
  { number: 1, title: 'Describe what happened.', description: 'Share your situation honestly. No judgment, just listening.' },
  { number: 2, title: 'AI understands both sides.', description: 'We consider all perspectives with empathy and care.' },
  { number: 3, title: 'Receive thoughtful suggestions.', description: 'Get gentle guidance on how to communicate and move forward.' },
];

const TESTIMONIALS = [
  { text: '"I finally knew how to express my feelings without starting a fight."', author: '— Sarah M.' },
  { text: '"It helped me calm down before sending that text. Probably saved my relationship."', author: '— James K.' },
  { text: '"It made me realize both of us were misunderstood. We talked it out."', author: '— Priya R.' },
];

export default function LandingPage() {
  return (
    <main className={styles.page}>
      <Hero />

      {/* Features Section */}
      <section className={`${styles.section} ${styles.features}`} id="features">
        <div className="container">
          <motion.h2
            className="section-title"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            How HeartTalk helps
          </motion.h2>
          <motion.p
            className="section-subtitle"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            We're not here to pick sides. We're here to help you communicate.
          </motion.p>
          <div className={styles.featureGrid}>
            {FEATURES.map((feature, i) => (
              <FeatureCard key={feature.title} {...feature} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className={`${styles.section} ${styles.howItWorks}`} id="how-it-works">
        <div className="container">
          <motion.h2
            className="section-title"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            How it works
          </motion.h2>
          <motion.p
            className="section-subtitle"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Three simple steps to better understanding
          </motion.p>
          <div className={styles.stepsGrid}>
            {STEPS.map((step, i) => (
              <StepCard key={step.number} {...step} isLast={i === STEPS.length - 1} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className={`${styles.section} ${styles.testimonials}`} id="testimonials">
        <div className="container">
          <motion.h2
            className="section-title"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            What people say
          </motion.h2>
          <motion.p
            className="section-subtitle"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Real stories from people who found clarity
          </motion.p>
          <div className={styles.testimonialGrid}>
            {TESTIMONIALS.map((testimonial, i) => (
              <motion.div
                key={testimonial.author}
                className={styles.testimonialCard}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                whileHover={{ y: -4 }}
              >
                <Star size={16} className={styles.quoteIcon} />
                <p className={styles.testimonialText}>{testimonial.text}</p>
                <span className={styles.testimonialAuthor}>{testimonial.author}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className={`${styles.section} ${styles.cta}`}>
        <div className="container">
          <motion.div
            className={styles.ctaCard}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <Shield size={40} className={styles.ctaIcon} />
            <h2 className={styles.ctaTitle}>Your privacy is protected</h2>
            <p className={styles.ctaText}>
              Everything you share is private. We never store or share your conversations.
            </p>
            <Link to="/chat" className="btn btn-primary">
              Start Talking
              <ArrowRight size={18} />
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
