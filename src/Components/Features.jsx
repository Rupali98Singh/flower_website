import {
  FaShieldAlt,
  FaTruck,
  FaMapMarkerAlt,
  FaMoon,
} from 'react-icons/fa';
import './Css/features.css';

function Features() {
  const items = [
    {
      icon: <FaShieldAlt />,
      title: 'Safety And Hygiene',
      desc: 'Our bakery & florist studios follow strict freshness, packaging, and hygiene checks on every order.',
    },
    {
      icon: <FaTruck />,
      title: 'Express 90 Min & 3 Hr Delivery',
      desc: 'Get fresh flowers, designer cakes, chocolates, and gift hampers delivered on time, the very same day.',
    },
    {
      icon: <FaMapMarkerAlt />,
      title: 'Delivery In 550+ Cities',
      desc: 'Spreading smiles across 550+ Indian cities with local master florists and freshly baked confections.',
    },
    {
      icon: <FaMoon />,
      title: 'Midnight Surprise Delivery',
      desc: 'Make birthdays and anniversaries unforgettable with reliable 12 AM doorstep surprise delivery.',
    },
  ];

  return (
    <section className="features-section">
      <div className="flowera-container features-grid">
        {items.map((item) => (
          <div key={item.title} className="feature-box">
            <div className="feature-icon">{item.icon}</div>
            <div className="feature-content">
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Features;
