import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import './About.css'

const About = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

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
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 }
    }
  }

  return (
    <section id="about" className="about section" ref={ref}>
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          About Me
        </motion.h2>

        <motion.div
          className="about-content"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          <motion.div className="about-text" variants={itemVariants}>
            <p className="about-description">
            I’m a Master’s student in Computer Applications at TKM College of Engineering 
            and a backend-focused developer who enjoys designing scalable, reliable systems 
            and writing clean, well-structured code. I care deeply about good architecture
            and building solutions that hold up as complexity grows.
            </p>
            <p className="about-description">
            Alongside backend development, I have a strong interest in machine learning and 
            enjoy exploring how intelligent systems can be integrated into real-world applications.
            </p>
          </motion.div>

          <motion.div className="about-info" variants={itemVariants}>
            <div className="info-card">
              <div className="info-icon">🎓</div>
              <div className="info-content">
                <h3>Current Status</h3>
                <p>Masters Student (MCA) - 1st Year</p>
              </div>
            </div>

            <div className="info-card">
              <div className="info-icon">💻</div>
              <div className="info-content">
                <h3>Focus Areas</h3>
                <p>Backend Development, System Design, ML (Learning)</p>
              </div>
            </div>

            <div className="info-card">
              <div className="info-icon">🚀</div>
              <div className="info-content">
                <h3>Availability</h3>
                <p>Open to Internships | Available for Freelance</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default About
