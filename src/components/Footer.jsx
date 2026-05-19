import { motion } from 'framer-motion'
import { FiGithub, FiMail, FiLinkedin } from 'react-icons/fi'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-social">
            {[
              { icon: <FiGithub />, href: 'https://github.com/DHARANEESH530' },
              { icon: <FiLinkedin />, href: 'https://www.linkedin.com/in/dharaneesh-p-b91551336/' },
              { icon: <FiMail />, href: 'mailto:dharaneesh20024@gmail.com' },
            ].map((item, i) => (
              <motion.a
                key={i}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -4, scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                {item.icon}
              </motion.a>
            ))}
          </div>
          <p className="footer-text">
            © {new Date().getFullYear()} Dharaneesh P. Built with React & Three.js
          </p>
        </div>
      </div>
    </footer>
  )
}
