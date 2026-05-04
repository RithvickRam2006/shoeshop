import { Container } from 'react-bootstrap';
import { item1 } from './loop';
import './loop.css';
import React from 'react';

const Itemlist = () => {
  return (
    <>
      {item1.map((kk) => (
        <ul className='overall'>
          <li  key={kk.id}>
            <Container className='content'>
              <div>
                <img src={kk.image} className='car' alt={kk.name} />
              </div>
              <div className='content1'>
                <div>{kk.name}</div>
                <div>{kk.para}</div>
                <div className={kk?.type === 'standard' ? 'hlo' : 'jjj'}>
                  {kk.price}
                </div>
              </div>
            </Container>
          </li>
        </ul>
      ))}
    </>
  );
};

const Map1 = () => {
  return (
    <div className='item1'>
      <Itemlist style={item1}/>
    </div>
  )
}

export default Map1