import Hero from '@/components/Hero';
import Stats from '@/components/Stats';
import WhyChooseUs from '@/components/WhyChooseUs';
import PopularCourses from '@/components/PopularCourses';
import Achievements from '@/components/Achievements';
import Media from '@/components/Media';
import Alumni from '@/components/Alumni';
import Marquee from '@/components/Marquee';
import Accordion from '@/components/Accordion';
import styles from './page.module.css';

const faqItems = [
  {
    title: 'What courses do you offer?',
    content: 'We offer a wide range of courses in Web Development, Data Science, AI/ML, Cloud Computing, and more. Check our Courses page for the full list.'
  },
  {
    title: 'Is there any placement assistance?',
    content: 'Yes, we provide 100% placement assistance. We help you with resume building, mock interviews, and connect you with our hiring partners.'
  },
  {
    title: 'Can I learn at my own pace?',
    content: 'Absolutely! Our courses are self-paced with lifetime access to the content. You also get live mentorship sessions for doubt clearance.'
  },
  {
    title: 'Do I get a certificate?',
    content: 'Yes, upon successful completion of the course and projects, you will receive an industry-recognized certificate.'
  }
];

export default function Home() {
  return (
    <div className={styles.container}>
      <Hero />
      <Stats />
      <Marquee />
      <PopularCourses />
      <WhyChooseUs />
      <Achievements />
      <Media />
      <Alumni />

      <section className={styles.faqSection}>
        <h2 className={styles.sectionTitle}>Frequently Asked Questions</h2>
        <Accordion items={faqItems} />
      </section>
    </div>
  );
}
