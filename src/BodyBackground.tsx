import './BodyBackground.css';
import Carousel from 'react-bootstrap/Carousel';

import Background from './images/Backgroud.jpg';
import Background2 from './images/Backgroud2.jpg';
export const BodyBackground = () => {
  return (
    <Carousel
      className="sliderBody"
      prevIcon={<span className="custom-prev-icon" />}
      nextIcon={<span className="custom-next-icon" />}
    >
      <Carousel.Item>
        <img className="sliderBody_image" src={Background} alt="First slide" />
      </Carousel.Item>
      <Carousel.Item className="sliderBody_image">
        <img
          className="sliderBody_image"
          src={Background2}
          alt="Second slide"
        />
      </Carousel.Item>
    </Carousel>
  );
};
