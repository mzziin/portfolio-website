import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import './Achievements.css'

const Achievements = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const achievements = [
    {
      title: 'Meta AR Hackathon Winner',
      prize: '$600',
      competition: 'Global hackathon conducted by Meta',
      project: 'AR Filter development using Spark AR for Instagram',
      recognition: 'International competition',
      icon: '🏆',
      type: 'achievement'
    }
  ]

  const certifications = [
    {
      title: 'CS50x - Introduction to Computer Science',
      institution: 'Harvard University (edX)',
      link: 'https://certificates.cs50.io/03caa615-6eed-4cfe-b108-18cb7831495c.pdf?size=letter',
      icon: '🎓',
      type: 'certification'
    },
    {
      title: 'CS50P - Introduction to Programming with Python',
      institution: 'Harvard University (edX)',
      link: 'https://certificates.cs50.io/05955d68-2585-4f0e-bd4d-b890e4917345.png?size=letter',
      icon: '🐍',
      type: 'certification'
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 }
    }
  }

  return (
    <section id="achievements" className="achievements section" ref={ref}>
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          Achievements & Certifications
        </motion.h2>

        <motion.div
          className="achievements-content"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          <div className="achievements-section">
            <h3 className="subsection-title">Achievements</h3>
            <div className="achievements-grid">
              {achievements.map((achievement, index) => (
                <motion.div
                  key={index}
                  className="achievement-card"
                  variants={itemVariants}
                  whileHover={{ y: -10, boxShadow: '0 20px 40px rgba(0, 255, 136, 0.3)' }}
                >
                  <div className="achievement-icon">{achievement.icon}</div>
                  <h4 className="achievement-title">{achievement.title}</h4>
                  <div className="achievement-prize">Prize: {achievement.prize}</div>
                  <p className="achievement-competition">{achievement.competition}</p>
                  <p className="achievement-project">{achievement.project}</p>
                  <div className="achievement-recognition">{achievement.recognition}</div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="certifications-section">
            <h3 className="subsection-title">Certifications</h3>
            <div className="certifications-grid">
              {certifications.map((cert, index) => (
                <motion.a
                  key={index}
                  href={cert.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="certification-card"
                  variants={itemVariants}
                  whileHover={{ y: -10, boxShadow: '0 20px 40px rgba(139, 92, 246, 0.3)' }}
                >
                  <div className="certification-icon">{cert.icon}</div>
                  <h4 className="certification-title">{cert.title}</h4>
                  <p className="certification-institution">{cert.institution}</p>
                  <div className="certification-link">
                    View Certificate <span>→</span>
                  </div>
                </motion.a>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Achievements
