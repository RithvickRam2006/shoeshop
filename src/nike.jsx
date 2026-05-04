import React from 'react';
import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';
import Img1 from './assets/nike1.webp';
import Img2 from './assets/nike2.webp';
import Img3 from './assets/nike3.webp';
import Img4 from './assets/nike4.webp';
import Img5 from './assets/nike5.webp';
import Img6 from './assets/nike6.webp';
import Img7 from './assets/nike7.webp';
import Img8 from './assets/nike8.webp';
import LogoImg from './assets/nike1.png';
import { useNavigate } from 'react-router-dom';

const products = [
  {
    name: "Nike Air Max",
    price: "₹7,999",
    desc: "Nike Air Max delivers visible cushioning and iconic style.",
    features: ["Air Max unit", "Mesh upper", "Rubber outsole", "Signature swoosh"],
    img: Img1
  },
  {
    name: "Nike Revolution",
    price: "₹4,499",
    desc: "Nike Revolution is lightweight and responsive for daily runs.",
    features: ["Foam midsole", "Breathable mesh", "Flexible sole", "Affordable"],
    img: Img2
  },
  {
    name: "Nike Pegasus",
    price: "₹8,299",
    desc: "Nike Pegasus is a trusted running shoe for all distances.",
    features: ["React foam", "Engineered mesh", "Durable rubber", "Supportive fit"],
    img: Img3
  },
  {
    name: "Nike Downshifter",
    price: "₹3,999",
    desc: "Nike Downshifter is perfect for beginners and casual runners.",
    features: ["Lightweight", "Cushioned insole", "Simple design", "Good grip"],
    img: Img4
  },
  {
    name: "Nike Court Royale",
    price: "₹5,299",
    desc: "Nike Court Royale brings tennis-inspired style to the streets.",
    features: ["Leather upper", "Classic look", "Comfort collar", "Versatile"],
    img: Img5
  },
  {
    name: "Nike Flex",
    price: "₹6,199",
    desc: "Nike Flex is designed for flexibility and comfort.",
    features: ["Flexible sole", "Lightweight", "Breathable", "Modern style"],
    img: Img6
  },
  {
    name: "Nike Renew",
    price: "₹5,799",
    desc: "Nike Renew offers plush cushioning for all-day wear.",
    features: ["Renew foam", "Soft upper", "Durable outsole", "Everyday comfort"],
    img: Img7
  },
  {
    name: "Nike Tanjun",
    price: "₹4,199",
    desc: "Nike Tanjun is simple, stylish, and comfortable.",
    features: ["Minimalist design", "Lightweight", "Easy slip-on", "Affordable"],
    img: Img8
  },
];

export default function Nike() {
  const navigate = useNavigate();

  const handleBuyNow = () => {
    navigate('/', { state: { scrollToForm: true } });
  };

  return (
    <>
      <h1 style={{ fontSize: '100px' }}>NIKE</h1>
      <img src={LogoImg} alt="Nike Logo" style={{ width: '15%', height: '100px' }} />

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