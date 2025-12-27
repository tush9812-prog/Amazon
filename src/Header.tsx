import amazonLogo from './images/Amazon-Logo-2.png';
import './Header.css';
import SearchSharpIcon from '@mui/icons-material/SearchSharp';
import ShoppingBasketIcon from '@mui/icons-material/ShoppingBasket';
function Header() {
  return (
    <div className="header">
      <img className="header_logo" src={amazonLogo} alt="Company logo" />

      <div className="header_search">
        <input className="header_searchInput" type="text" />
        <SearchSharpIcon className="header_searchIcon" />
      </div>

      <div className="header_nav">
        <div className="header_option">
          <span className="header_optionLineOne">Hello Guest sign in </span>
        </div>
        <div className="header_option">
          <span className="header_optionLineTwo">Returns & orders </span>
        </div>
        <div className="header_option">
          <span className="header_optionLineThree">Yours prime </span>
        </div>
        <div className="header_basket">
          <ShoppingBasketIcon className="header_BasketIcon"></ShoppingBasketIcon>
          <div className="header_basketCount">0</div>
        </div>
      </div>
    </div>
  );
}
export default Header;
