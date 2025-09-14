import { Hero_Container, Hero_Left, Hero_Right } from "./HeroStyle";
import Button from "../Button/Button";
import Face from "../../assets/Face.png";
const Hero = () => {
  return (
    <Hero_Container>
      <Hero_Left>
        <Button className="Btn_top" text="Demo" />
        <h1>Request a Demo</h1>
        <div className="Button_holder">
          <input type="text" placeholder="Enter your email"></input>
          <Button className="input_btn" text="Get Started" />
        </div>
      </Hero_Left>
      <Hero_Right>
        <div className="image_holder">
          <img src={Face} alt="" />
        </div>
      </Hero_Right>
    </Hero_Container>
  );
};

export default Hero;
