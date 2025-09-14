import {
  HeaderContainer,
  PriceHeader,
  TextHeader,
  HeaderHolder,
  ButtonSection,
} from "./HeaderStyle";
import Button from "./Button/Button";

const Header = () => {
  return (
    <HeaderContainer>
      <HeaderHolder>
        <PriceHeader>
          <Button className="Pricing_top" text="Pricing" />
          <h1>
            Our pricing is clear <br />
            and transparent
          </h1>
        </PriceHeader>
        <TextHeader>
          <p>
            No hidden fees, no surprises — just honest pricing built to scale
            with your business.
          </p>
        </TextHeader>
      </HeaderHolder>
      <ButtonSection>
        <div className="button_holder">
          <Button text="Monthly" className="active" />
          <Button text="Yearly" />
        </div>
      </ButtonSection>
    </HeaderContainer>
  );
};

export default Header;
