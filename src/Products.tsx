import './Products.css';
import Layout1 from './images/Layout1.jpg';
import Layout2 from './images/Layout2.jpg';
import Layout3 from './images/Layout3.jpg';
import Layout4 from './images/Layout4.jpg';
import Layout5 from './images/Layout5.webp';
import Layout6 from './images/Layout6.jpg';
import Layout7 from './images/Layout7.jpg';
import Layout8 from './images/Layout8.webp';
import Layout9 from './images/Layout9.webp';
import Layout10 from './images/Layout10.webp';
import Layout11 from './images/Layout11.webp';
import Layout12 from './images/Layout12.webp';
import AmazonBusiness from './images/Amazon-Business.jpg';
import Iphone17ProMax from './images/Iphone 17 pro max.webp';
const Products = () => {
  return (
    <div className="products">
      <div className="products-layout">
        <p>
          <b>Keep shopping for</b>
        </p>
        <div className="products-layout-items">
          <img src={Layout1} alt="" className="layout-items-image" />
          <img src={Layout2} alt="" className="layout-items-image" />
        </div>
        <div className="products-layout-items">
          <img src={Layout3} alt="" className="layout-items-image" />
          <img src={Layout4} alt="" className="layout-items-image" />
        </div>
      </div>
      <div className="products-layout">
        <p>
          <b>Categories to explore</b>
        </p>
        <div className="products-layout-items">
          <img src={Layout5} alt="" className="layout-items-image" />
          <img src={Layout6} alt="" className="layout-items-image" />
        </div>
        <div className="products-layout-items">
          <img src={Layout7} alt="" className="layout-items-image" />
          <img src={Layout8} alt="" className="layout-items-image" />
        </div>
      </div>
      <div className="products-layout">
        <p>
          <b>Keep shopping for</b>
        </p>
        <div className="products-layout-items">
          <img src={Layout9} alt="" className="layout-items-image" />
          <img src={Layout10} alt="" className="layout-items-image" />
        </div>
        <div className="products-layout-items">
          <img src={Layout11} alt="" className="layout-items-image" />
          <img src={Layout12} alt="" className="layout-items-image" />
        </div>
      </div>
      <div className="product-layout-fourth">
        <div className="amazon-business">
          <div>
            <p>Get wholesale prices on 15 Cr + products</p>
          </div>
          <div>
            <img src={AmazonBusiness} height="140px" />
          </div>
        </div>
        <div className="amazon-business">
          <img src={Iphone17ProMax} height="140px" />
        </div>
      </div>
    </div>
  );
};

export default Products;
