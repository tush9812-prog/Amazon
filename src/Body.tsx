import './Body.css';
import AssistantIcon from '@mui/icons-material/Assistant';
import { BodyBackground } from './BodyBackground';
import Products from './Products';
function Body() {
  return (
    <div className="slider">
      <div className="slider_header">
        <div className="extra_all">All</div>
        <div className="extra_aI">
          <AssistantIcon></AssistantIcon>AI
        </div>
      </div>
      <div className="body-content">
        <BodyBackground />
        <Products />
      </div>
    </div>
  );
}

export default Body;
