import React from 'react';
import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';
import Img1 from './assets/adi1.webp';
import Img2 from './assets/adi2.webp';
import Img3 from './assets/adi3.webp';
import Img4 from './assets/adi4.webp';
import Img5 from './assets/adi5.webp';
import Img6 from './assets/adi6.webp';
import Img7 from './assets/adi7.webp';
import Img8 from './assets/adi8.webp';
import LogoImg from './assets/adidas1.png';
import { useNavigate } from 'react-router-dom';

const products = [
  {
    name: "Adidas UltraBoost",
    price: "₹8,999",
    desc: "Adidas UltraBoost offers superior comfort and energy return.",
    features: ["Boost midsole", "Primeknit upper", "Flexible outsole", "Iconic design"],
    img: Img1
  },
  {
    name: "Adidas Superstar",
    price: "₹6,499",
    desc: "Adidas Superstar is a timeless classic for all occasions.",
    features: ["Shell toe", "Leather upper", "Rubber cupsole", "Classic stripes"],
    img: Img2
  },
  {
    name: "Adidas NMD",
    price: "₹9,299",
    desc: "Adidas NMD blends street style with running tech.",
    features: ["EVA plugs", "Sock-like fit", "Responsive cushioning", "Modern look"],
    img: Img3
  },
  {
    name: "Adidas Stan Smith",
    price: "₹5,999",
    desc: "Adidas Stan Smith is a minimalist icon.",
    features: ["Perforated stripes", "Leather build", "Comfortable insole", "Versatile style"],
    img: Img4
  },
  {
    name: "Adidas Gazelle",
    price: "₹4,799",
    desc: "Adidas Gazelle is a retro favorite for everyday wear.",
    features: ["Suede upper", "Contrast details", "Low profile", "Durable sole"],
    img: Img5
  },
  {
    name: "Adidas EQT",
    price: "₹7,499",
    desc: "Adidas EQT brings performance and heritage together.",
    features: ["Supportive overlays", "Mesh upper", "Cushioned midsole", "Bold branding"],
    img: Img6
  },
  {
    name: "Adidas ZX",
    price: "₹8,199",
    desc: "Adidas ZX is inspired by running heritage.",
    features: ["TPU heel cage", "Mesh and suede", "Lightweight", "Vibrant colors"],
    img: Img7
  },
  {
    name: "Adidas Forum",
    price: "₹6,999",
    desc: "Adidas Forum is a basketball-inspired streetwear staple.",
    features: ["Ankle strap", "Leather upper", "Padded collar", "Grippy outsole"],
    img: Img8
  },
];

export default function Adidas() {
  const navigate = useNavigate();

  const handleBuyNow = () => {
    navigate('/', { state: { scrollToForm: true } });
  };

  return (
    <>
      <h1 style={{ fontSize: '100px' }}>ADIDAS</h1>
      <img src={LogoImg} alt="Adidas Logo" style={{ width: '20%', height: '150px', marginLeft: '20px' }} />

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