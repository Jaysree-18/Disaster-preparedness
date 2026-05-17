import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShieldAlert, Menu, X, User } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  const location = useLocation();

  const toggleMenu = () => setIsOpen(!isOpen);
  
  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Guidelines', path: '/guidelines' },
    { name: 'Contacts', path: '/contacts' },
    { name: 'Dashboard', path: '/dashboard' },
    { name: 'Report', path: '/report' },
    { name: 'Admin', path: '/admin' }
  ];

  return (
    <nav style={styles.navbar}>
      <div className="container" style={styles.navContainer}>
        <Link to="/" style={styles.logo}>
          <ShieldAlert size={32} color="var(--color-secondary)" />
          <span style={styles.logoText}>SafeCampus</span>
        </Link>

        {/* Desktop Menu */}
        <div style={styles.desktopMenu}>
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className="nav-link-hover"
              style={{
                ...styles.navLink,
                color: location.pathname === link.path ? 'var(--color-secondary)' : 'var(--color-text-main)',
                fontWeight: location.pathname === link.path ? 800 : 600,
                backgroundColor: location.pathname === link.path ? 'rgba(230, 57, 70, 0.1)' : 'transparent',
                padding: '0.5rem 1.25rem',
                borderRadius: '25px',
                letterSpacing: '0.5px'
              }}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Mobile Toggle */}
        <button style={styles.mobileToggle} onClick={toggleMenu}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            style={styles.mobileMenu}
          >
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                style={{
                  ...styles.mobileNavLink,
                  color: location.pathname === link.path ? 'var(--color-secondary)' : 'var(--color-text-main)'
                }}
              >
                {link.name}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const styles = {
  navbar: {
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    backdropFilter: 'blur(10px)',
    boxShadow: 'var(--shadow-sm)',
    position: 'sticky',
    top: 0,
    zIndex: 1000,
  },
  navContainer: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    height: '70px',
  },
  logo: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
  },
  logoText: {
    fontSize: '1.5rem',
    fontWeight: 700,
    color: 'var(--color-primary)',
    letterSpacing: '-0.5px'
  },
  desktopMenu: {
    display: 'none',
    '@media (min-width: 768px)': {
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem',
    }
  },
  navLink: {
    fontSize: '1rem',
    transition: 'color var(--transition-fast)',
  },
  mobileToggle: {
    display: 'block',
    color: 'var(--color-primary)',
  },
  mobileMenu: {
    display: 'flex',
    flexDirection: 'column',
    backgroundColor: 'var(--color-surface)',
    borderTop: '1px solid #eee',
    overflow: 'hidden'
  },
  mobileNavLink: {
    padding: '1rem 2rem',
    borderBottom: '1px solid #eee',
    fontWeight: 500,
  }
};

// Simple hack to support inline media query logic in styles
const styleSheet = document.createElement("style");
styleSheet.innerText = `
  @media (min-width: 768px) {
    div[style*="display: none"] { display: flex !important; }
    button[style*="display: block"] { display: none !important; }
  }
  .nav-link-hover {
    transition: all 0.3s cubic-bezier(0.25, 0.1, 0.25, 1);
  }
  .nav-link-hover:hover {
    color: var(--color-secondary) !important;
    background-color: rgba(230, 57, 70, 0.08) !important;
    transform: translateY(-2px);
  }
`;
document.head.appendChild(styleSheet);

export default Navbar;
