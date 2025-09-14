import { HeroContainer, HeroLeft, HeroRight } from "./HeroStyle";
import Button from "./Button/Button";
import { RiArrowRightCircleLine } from "react-icons/ri";
import { GoMegaphone } from "react-icons/go";
import { CgFileDocument } from "react-icons/cg";
import { LiaUserFriendsSolid } from "react-icons/lia";
import { MdFlipCameraAndroid } from "react-icons/md";
const Hero = () => {
  return (
    <HeroContainer>
      <HeroLeft>
        <Button text="Our Services" className="Btn" />
        <h1>Our Marketing Solutions</h1>
        <p>
          We deliver tailored marketing solutions designed to scale your brand
          and drive measurable results
        </p>
        <Button
          text="Read More"
          icon={<RiArrowRightCircleLine />}
          className="bottom_btn"
        />
      </HeroLeft>
      <HeroRight>
        <h1>
          <div className="text_icon">
            <LiaUserFriendsSolid />
          </div>
          Brand Consulting
        </h1>
        <p>
          We shape your brand's voice and vision using insights, creativity, and
          market understanding
        </p>

        <h1>
          <div className="text_icon">
            <MdFlipCameraAndroid />
          </div>
          Performance Marketing
        </h1>
        <p>
          ROI-focused campaigns designed to maximize conversions and drive
          measurable business growth.
        </p>

        <h1>
          <div className="text_icon">
            <CgFileDocument />
          </div>
          Content Marketing
        </h1>
        <p>
          Content that not only engages but also builds brand loyalty and
          fosters long- term relationships with your audience.
        </p>

        <h1>
          <div className="text_icon">
            <GoMegaphone />
          </div>
          Campaign Development
        </h1>
        <p>
          Our integrated campaigns are strategically designed to drive
          meaningful engagement and achieve tangible outcomes.
        </p>
      </HeroRight>
    </HeroContainer>
  );
};

export default Hero;
