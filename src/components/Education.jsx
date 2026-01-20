import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import './Education.css'

const Education = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const education = [
    {
      type: 'Master of Computer Applications (MCA)',
      institution: 'TKM College of Engineering',
      duration: '2025 - 2027',
      status: 'Currently in 1st Year',
      //focus: 'Software Engineering, Backend Development',
      icon: '🎓'
    },
    {
      type: 'Bachelor of Science in Computer Science (BSc CS)',
      institution: 'Calicut University',
      duration: '2021 - 2024',
      status: 'Completed',
      //focus: 'Computer Science Fundamentals',
      icon: '📚'
    }
  ]

  const experience = [
    {
      title: 'Tech Lead - TinkerHub',
      description: 'Campus tech community leadership role',
      details: [
        'Successfully organized technical events and workshops',
        'Conducted workshops on Git and GitHub helping students understand version control and collaborative development practices'
      ],
      icon: '👨‍💼'
    },
    {
      title: 'ASP.NET Full Stack Training Program',
      duration: '6 months (Post-graduation)',
      description: 'Full-stack development with ASP.NET ecosystem',
      details: [
        'Backend APIs',
        'Frontend integration',
        'Database design'
      ],
      icon: '💼'
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.5 }
    }
  }

  return (
    <section id="education" className="education section" ref={ref}>
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          Education & Experience
        </motion.h2>

        <motion.div
          className="education-content"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          <div className="education-section">
            <h3 className="subsection-title">Education</h3>
            <div className="timeline">
              {education.map((item, index) => (
                <motion.div
                  key={index}
                  className="timeline-item"
                  variants={itemVariants}
                >
                  <div className="timeline-icon">{item.icon}</div>
                  <div className="timeline-content">
                    <h4 className="timeline-title">{item.type}</h4>
                    <p className="timeline-institution">{item.institution}</p>
                    <p className="timeline-duration">{item.duration}</p>
                    <p className="timeline-status">{item.status}</p>
                    <p className="timeline-focus">{item.focus}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="experience-section">
            <h3 className="subsection-title">Leadership & Training</h3>
            <div className="experience-grid">
              {experience.map((item, index) => (
                <motion.div
                  key={index}
                  className="experience-card"
                  variants={itemVariants}
                  whileHover={{ y: -5, boxShadow: '0 10px 30px rgba(0, 255, 136, 0.2)' }}
                >
                  <div className="experience-icon">{item.icon}</div>
                  <h4 className="experience-title">{item.title}</h4>
                  {item.duration && (
                    <p className="experience-duration">{item.duration}</p>
                  )}
                  <p className="experience-description">{item.description}</p>
                  <ul className="experience-details">
                    {item.details.map((detail, idx) => (
                      <li key={idx}>{detail}</li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Education
