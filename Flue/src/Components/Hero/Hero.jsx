import { HeroHolder, LeftHero, RightHero } from "./HeroStyle";
import { RiArrowRightCircleLine } from "react-icons/ri";
import Button from "../Button/Button";
import Side from "../../assets/Side1.png";

const Hero = () => {
  return (
    <HeroHolder>
      <LeftHero>
        <Button text="Smart Marketing" className="Btn" />
        <h1>Flue Your Growth With Bold Narketing</h1>
        <p>
          Unlock performance with data-driven campaigns, creative storytelling,
          and impactful branding.
        </p>
        <Button
          text="Get Started"
          icon={<RiArrowRightCircleLine />}
          className="down_btn"
        />
      </LeftHero>
      <RightHero>
        <div className="holdimage">
          <img src={Side} alt="" />
        </div>
      </RightHero>
    </HeroHolder>
  );
};

export default Hero;
