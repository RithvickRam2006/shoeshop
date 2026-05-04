import React from 'react';
import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';
import Img1 from './assets/puma1.webp';
import Img2 from './assets/puma2.webp';
import Img3 from './assets/puma3.webp';
import Img4 from './assets/puma4.webp';
import Img5 from './assets/puma5.webp';
import Img6 from './assets/puma6.webp';
import Img7 from './assets/puma7.webp';
import Img8 from './assets/puma8.webp';
import LogoImg from './assets/puma.png';
import { useNavigate } from 'react-router-dom';

const products = [
  {
    name: "Puma Zer 23",
    price: "₹4,999",
    desc: "PUMA Zer 23 is perfect for running, training, and casual wear.",
    features: ["Lightweight and durable", "Breathable mesh upper", "Rubber outsole for grip", "Available in multiple colors"],
    img: Img1
  },
  {
    name: "Puma Runner Pro",
    price: "₹5,499",
    desc: "PUMA Runner Pro offers enhanced comfort for daily runs.",
    features: ["Extra cushioning", "Sweat-resistant", "Flexible sole", "Modern design"],
    img: Img2
  },
  {
    name: "Puma Flexi",
    price: "₹3,999",
    desc: "PUMA Flexi is designed for flexibility and style.",
    features: ["Flexible mesh", "Slip-on design", "Lightweight", "Trendy look"],
    img: Img3
  },
  {
    name: "Puma Ultra",
    price: "₹6,299",
    desc: "PUMA Ultra is built for speed and agility.",
    features: ["Ultra-lightweight", "Aerodynamic shape", "High-grip sole", "Shock absorption"],
    img: Img4
  },
  {
    name: "Puma Classic",
    price: "₹4,299",
    desc: "PUMA Classic brings timeless style and comfort.",
    features: ["Classic design", "Durable build", "Comfort fit", "All-day wear"],
    img: Img5
  },
  {
    name: "Puma Street",
    price: "₹5,199",
    desc: "PUMA Street is perfect for urban adventures.",
    features: ["Street style", "Anti-slip sole", "Breathable", "Easy to clean"],
    img: Img6
  },
  {
    name: "Puma SportX",
    price: "₹6,499",
    desc: "PUMA SportX is engineered for athletes.",
    features: ["Performance boost", "Reinforced toe", "Sweat-wicking", "Supportive arch"],
    img: Img7
  },
  {
    name: "Puma Lite",
    price: "₹3,499",
    desc: "PUMA Lite is ultra-light for everyday use.",
    features: ["Featherweight", "Minimalist design", "Flexible", "Affordable"],
    img: Img8
  },
];

export default function Puma() {
  const navigate = useNavigate();

  const handleBuyNow = () => {
    navigate('/', { state: { scrollToForm: true } });
  };

  return (
    <>
      <h1 style={{ fontSize: '100px' }}>PUMA</h1>
      <img src={LogoImg} alt="My Image" style={{ width: '20%', height: '150px' }} />

      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '30px', marginTop: 40 }}>
        {products.map((product, idx) => (
          <Card key={idx} className="card-grow-hover" style={{ width: '20rem', background: '#222', color: 'white', margin: '15px' }}>
            <Card.Img variant="top" src={product.img} style={{ height: '220px', objectFit: 'cover' }} />
            <Card.Body>
              <Card.Title>{product.name}</Card.Title>
              <Card.Text>
                <strong>Price:</strong> {product.price}<br />
                <strong>Description:</strong> {product.desc}<br />
                <strong>Features:</strong>
                <ul>
                  {product.features.map((f, i) => <li key={i}>{f}</li>)}
                </ul>
              </Card.Text>
              <Button variant="primary" onClick={handleBuyNow}>Buy Now</Button>
            </Card.Body>
          </Card>
        ))}
      </div>
    </>
  );
}