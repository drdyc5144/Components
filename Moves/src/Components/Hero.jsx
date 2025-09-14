import {
  HeroWrapper,
  LeftSection,
  RightSection,
  ImageHolder,
} from "./HeroStyle";
import Button from "./Button";
import { RiArrowRightCircleLine } from "react-icons/ri";
import moves from "../assets/moves.webp";
import moving from "../assets/moving.png";
const Hero = () => {
  return (
    <HeroWrapper>
      <LeftSection>
        <ImageHolder>
          <img src={moves} alt="" />
          <div className="inner_image">
            <img src={moving} alt="" />
          </div>
        </ImageHolder>
      </LeftSection>
      <RightSection>
        <Button text="Creative growth" className="Btn" />
        <h1>
          Marketing That <br />
          Moves Brands Forward
        </h1>
        <p>
          Unlock performance with data-driven campaigns, creative storytelling,
          and impactful branding.
        </p>
        <Button
          text="Read More"
          icon={<RiArrowRightCircleLine />}
          className="bottombtn"
        />
      </RightSection>
    </HeroWrapper>
  );
};

export default Hero;
