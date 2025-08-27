import './About.css';

import bck1 from '../assets/bck1.jpg';
import p1 from '../assets/p1.jpg';
import A1 from '../assets/A1.jpg';
import A2 from '../assets/A2.png';
import A3 from '../assets/A3.jpg';
import A4 from '../assets/A4.jpg';
import test from '../assets/test.jpg';

const About = () => {
  const founders = [
    { id: 1, name: "HM Jawad", image: A1 },
    { id: 2, name: "Furqan Abid", image: A2 },
    { id: 3, name: "Abdullah Ah", image: A3 },
    { id: 4, name: "Abrar Khan", image: A4 }
  ];

  const testimonials = [
    {
      id: 1,
      name: "James",
      text: "I got a wrong shirt so I contacted them and they happily offered me a refund. I will surely shop from them again."
    },
    {
      id: 2,
      name: "James",
      text: "I got a wrong shirt so I contacted them and they happily offered me a refund. I will surely shop from them again."
    },
    {
      id: 3,
      name: "James",
      text: "I got a wrong shirt so I contacted them and they happily offered me a refund. I will surely shop from them again."
    }
  ];

  return (
    <div className="about">
     
      <section className="about-banner" style={{ backgroundImage: `url(${bck1})` }}>
        <div className="banner-content">
          <h1>ABOUT NORTHSTAR</h1>
        </div>
      </section>

      <section className="product-display">
        <div className="container">
          <div className="product-blocks">
            <div className="product-block">
              <img src={p1} alt="Male Model" className="product-model-image" />
              <button className="buy-now-btn">BUY NOW</button>
            </div>
            <div className="product-block">
              <img src={p1} alt="Male Model" className="product-model-image" />
              <button className="buy-now-btn">BUY NOW</button>
            </div>
          </div>
        </div>
      </section>

      
      <section className="founders-section">
        <div className="container">
          <h2 className="founders-title">The Founders</h2>
          <div className="founders-grid">
            {founders.map(founder => (
              <div key={founder.id} className="founder-card">
                <img src={founder.image} alt={founder.name} className="founder-image" />
                <h3 className="founder-name">{founder.name}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      
      <section className="testimonials-section">
        <div className="container">
          <h2 className="testimonials-title">Testimonials</h2>
          <div className="testimonials-grid">
            {testimonials.map(testimonial => (
              <div key={testimonial.id} className="testimonial-card">
                <div className="testimonial-header">
                  <img src={test} alt="Profile" className="testimonial-avatar" />
                  <div className="quote-icon">"</div>
                </div>
                <blockquote className="testimonial-text">{testimonial.text}</blockquote>
                <cite className="testimonial-name">- {testimonial.name}</cite>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;





