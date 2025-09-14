import { HeroArticle, ArticleHolder, NextSection } from "./Hero1Style";
import Button from "../Button/Button";
import { IoArrowForward, IoArrowBack } from "react-icons/io5";
const Hero1 = () => {
  return (
    <HeroArticle>
      <ArticleHolder>
        <Button text="Our Blogs" className="Btn" />
        <h1>Read Articles</h1>
        <p>
          Explore quick tips and insights to boost your <br /> marketing game
        </p>
      </ArticleHolder>
      <NextSection>
        <div className="Arrow">
          <IoArrowBack />
        </div>
        <div className="Forward">
          <IoArrowForward />
        </div>
      </NextSection>
    </HeroArticle>
  );
};

export default Hero1;
