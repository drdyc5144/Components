import {
  HeroContainer,
  HeroHolder,
  HeroLeft,
  HeroRight,
  Bottom,
} from "./HeroStyle";
import Beauty from "../../assets/Beauty.png";
import Man from "../../assets/Man.jpg";
import image from "../../assets/image.png";
import Elena from "../../assets/Elena.jpeg";
import { FiClock } from "react-icons/fi";
import { RiArrowRightCircleLine } from "react-icons/ri";
import Button from "../Button/Button";

const Hero = () => {
  return (
    <HeroContainer>
      <HeroHolder>
        <HeroLeft>
          <div className="Left_image">
            <img src={Beauty} alt="" />
          </div>
          <div className="Left_profile">
            <div className="leftpro">
              <img src={Man} alt="" />
            </div>
            <div className="left_name">
              <h1> James Parker</h1>
              <p>UI/Ux Designer</p>
            </div>
            <div className="lefttime">
              <p>
                <FiClock />
                10 min read
              </p>
            </div>
          </div>
          <div className="left_text">
            <h1>Create Impact With Bold Visual Storytelling.</h1>
            <p>
              Learn how to craft messages that drive action and deliver results
            </p>
          </div>
        </HeroLeft>
        <HeroRight>
          <div className="imageHolder">
            <img src={image} alt="" />
          </div>
          <div className="Profile">
            <div className="pro">
              <img src={Elena} alt="" />
            </div>
            <div className="name">
              <h1> Ana Rose</h1>
              <p>Director</p>
            </div>
            <div className="time">
              <p>
                <FiClock />2 min read
              </p>
            </div>
          </div>
          <div className="text">
            <h1>Blend Emotion in Design</h1>
            <p>Explore the power of human emotion</p>
          </div>
        </HeroRight>
      </HeroHolder>
      <Bottom>
        <Button
          text="Read More"
          icon={<RiArrowRightCircleLine />}
          className="bottom_btn"
        />
      </Bottom>
    </HeroContainer>
  );
};

export default Hero;
