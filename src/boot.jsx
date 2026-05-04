import React, { useState, useEffect } from 'react';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import './boot.css';
import icon from "../src/assets/icon.png";
import Carousel from 'react-bootstrap/Carousel';
import Img1 from '../src/assets/shoe1.jpg';
import Img2 from '../src/assets/shoe21.jpeg';
import Img3 from '../src/assets/shoe3.jpeg';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import Img4 from '../src/assets/puma.jpeg';
import Img5 from '../src/assets/nike.jpeg';
import Img6 from '../src/assets/adidas.jpeg';
import Button from '@mui/material/Button';
import Offcanvas from 'react-bootstrap/Offcanvas';
import downloadImg from '../src/assets/download.jpeg';
import { useLocation } from 'react-router-dom';
import { Helmet } from "react-helmet";
import TextField from '@mui/material/TextField';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import InputLabel from '@mui/material/InputLabel';
import FormControl from '@mui/material/FormControl';

const darkTheme = createTheme({
  palette: {
    mode: 'dark',
  },
});

const boot = () => {
  const [show, setShow] = useState(false);
  const [brand, setBrand] = useState("");
  const location = useLocation();
  const [scrollToForm, setScrollToForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    product: '',
    place: '',
    payment: '',
    mail: '',
  });

  const handleClose = () => setShow(false);
  const handleShow = (brandName) => {
    setBrand(brandName);
    setShow(true);
  };

  useEffect(() => {
    if (location.state?.scrollToForm) {
      setScrollToForm(true);
    }
  }, [location]);

  useEffect(() => {
    if (scrollToForm) {
      const formElement = document.getElementById('orderForm');
      if (formElement) {
        formElement.scrollIntoView({ behavior: 'smooth' });
        setScrollToForm(false);
      }
    }
  }, [scrollToForm]);

  const handleSubmit = (event) => {
    event.preventDefault();
    console.log('Form submitted', formData);
     setFormData({
      name: '',
      product: '',
      place: '',
      payment: '',
      mail: '',
    });
  };

  const handleChange = (event) => {
    const { id, value } = event.target;
    setFormData((prevData) => ({
      ...prevData,
      [id]: value,
    }));
  };

  return (
    <ThemeProvider theme={darkTheme}>
      <CssBaseline />
      <div>
        <Helmet>
          <title>bookmyshoe</title>
          <link rel="icon" type="image/png" href={icon} />
        </Helmet>
        <>
          <Carousel fade>
            <Carousel.Item>
              <img src={Img1} alt="My Image" />
              <Carousel.Caption>
                <h3>First slide label</h3>
                <p>Nulla vitae elit libero, a pharetra augue mollis interdum.</p>
              </Carousel.Caption>
            </Carousel.Item>
            <Carousel.Item>
              <img src={Img2} alt="My Image" />
              <Carousel.Caption>
                <h3>Second slide label</h3>
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
              </Carousel.Caption>
            </Carousel.Item>
            <Carousel.Item>
              <img src={Img3} alt="My Image" />
              <Carousel.Caption>
                <h3>Third slide label</h3>
                <p>
                  Praesent commodo cursus magna, vel scelerisque nisl consectetur.
                </p>
              </Carousel.Caption>
            </Carousel.Item>
          </Carousel>
          <br />
        </>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', marginTop: '30px' }}>
          <Card sx={{ maxWidth: 345, bgcolor: 'grey.800', color: 'white'}}>
            <CardMedia
              component="img"
              height="400"
              image={Img4}
              alt="Puma"
              sx={{ objectFit: 'contain', objectPosition: 'center' }}
            />
            <CardContent>
              <Typography gutterBottom variant="h5" component="div">
                Puma
              </Typography>
              <Typography variant="body2" color="white">
                PUMA.com showcases a wide array of sportswear, shoes, and accessories for men, women, and kids, highlighting new arrivals, trending styles, and collaborations. The site features collections like Mostro, Nitro, and PUMA x SQUID GAME, along with specialized stores for running, training, football, and motorsport.
              </Typography>
            </CardContent>
            <Button size="small" onClick={() => handleShow("PUMA")} style={{ backgroundColor: "" }}>
              Launch
            </Button>
          </Card>
          <Card sx={{ maxWidth: 345, bgcolor: 'grey.800', color: 'white' }}>
            <CardMedia
              component="img"
              height="400"
              image={Img5}
              alt="Nike"
              sx={{ objectFit: 'contain', objectPosition: 'center' }}
            />
            <CardContent>
              <Typography gutterBottom variant="h5" component="div">
                Nike
              </Typography>
              <Typography variant="body2" color="white">
                Nike,(stylized as NIKE) is an American athletic footwear and apparel corporation headquartered near Beaverton, Oregon. It is the world's largest supplier of athletic shoes and apparel and a major manufacturer of sports equipment, with revenue in excess of US$46 billion in its fiscal year 2022.
              </Typography>
            </CardContent>
            <Button size="small" onClick={() => handleShow("NIKE")}>
              Launch
            </Button>
          </Card>
          <Card sx={{ maxWidth: 345, bgcolor: 'grey.800', color: 'white' }}>
            <CardMedia
              component="img"
              height="400"
              image={Img6}
              alt="Adidas"
              sx={{ objectFit: 'contain', objectPosition: 'center' }}
            />
            <CardContent>
              <Typography gutterBottom variant="h5" component="div">
                Adidas
              </Typography>
              <Typography variant="body2" color="white">
                Adidas AG (German pronunciation stylized in all lowercase since 1949) is a German athletic apparel and footwear corporation headquartered in Herzogenaurach, Bavaria, Germany. It is the largest sportswear manufacturer in Europe, and the second largest in the world, after Nike.It is the holding company for the Adidas Group, which also owns an 8.33% stake of the football club Bayern Munich, and Runtastic, an Austrian fitness technology company. Adidas's revenue for 2024 was listed at €23 billion.
              </Typography>
            </CardContent>
            <Button size="small" onClick={() => handleShow("ADIDAS")}>
              Launch
            </Button>
          </Card>
        </div>
        <Offcanvas show={show} onHide={handleClose}>
          <Offcanvas.Header closeButton>
            <Offcanvas.Title>{brand}</Offcanvas.Title>
          </Offcanvas.Header>
          <Offcanvas.Body>
            Some text as placeholder. In real life you can have the elements you
            have chosen. Like, text, images, lists, etc.
          </Offcanvas.Body>
        </Offcanvas>
        <div style={{ display: 'flex', background: 'black', color: 'white', padding: '30px 0', gap: '40px' }}>
          <div style={{ flex: 1, marginLeft: '100px' }}>
            <form id="orderForm" style={{ maxWidth: '800px', marginLeft: '100px' }} onSubmit={handleSubmit}>
              <TextField
                fullWidth
                margin="normal"
                id="name"
                label="Name"
                placeholder="Enter your name"
                required
                variant="outlined"
                onChange={handleChange}
              />
              <TextField
                fullWidth
                margin="normal"
                id="product"
                label="Product"
                placeholder="Enter product name"
                required
                variant="outlined"
                onChange={handleChange}
              />
              <TextField
                fullWidth
                margin="normal"
                id="place"
                label="Place"
                placeholder="Enter your place"
                required
                variant="outlined"
                onChange={handleChange}
              />
              <FormControl fullWidth margin="normal" variant="outlined">
                <InputLabel id="payment-label">Payment Method</InputLabel>
                <Select
                  labelId="payment-label"
                  id="payment"
                  label="Payment Method"
                  required
                  onChange={handleChange}
                >
                  <MenuItem value="">Select Payment Method</MenuItem>
                  <MenuItem value="credit_card">Credit Card</MenuItem>
                  <MenuItem value="debit_card">Debit Card</MenuItem>
                  <MenuItem value="upi">UPI</MenuItem>
                  <MenuItem value="cash_on_delivery">Cash on Delivery</MenuItem>
                </Select>
              </FormControl>
              <TextField
                fullWidth
                margin="normal"
                id="mail"
                label="Mail"
                placeholder="Enter your email"
                variant="outlined"
                required
                onChange={handleChange}
              />
              <Button variant="contained" color="primary" type="submit">
                Place Order
              </Button>
            </form>
          </div>
          <div style={{ flex: 1, textAlign: 'center', padding: '60px' }}>
            <img src={downloadImg} alt="Download" style={{ width: '300px', borderRadius: '10px', height: '300px', padding: '10px' }} />
          </div>
        </div>
      </div>
    </ThemeProvider>
  );
}
export default boot