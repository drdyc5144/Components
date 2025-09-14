import React from "react";
import Logo from "../../assets/Logo.jpg";
import {
  Header_Container,
  LogoHolder,
  HeaderList,
  HeaderButton,
} from "./HeaderStyle";
import { RiArrowRightCircleLine } from "react-icons/ri";
import Button from "../Button/Button";
import Logo1 from "../../assets/Logo.jpg";
import { GoDotFill } from "react-icons/go";

const Header = () => {
  return (
    <Header_Container>
      <LogoHolder>
        <img src={Logo1} alt="" /> <h1>Triloe</h1>
      </LogoHolder>
      <HeaderList>
        <Button text="Home" className="home" icon={<GoDotFill />} />
        <ul>
          <li>About</li>
          <li>Service</li>
          <li>Testimonial</li>
          <li>Pricing</li>
          <li>Careers</li>
        </ul>
      </HeaderList>
      <HeaderButton>
        <Button
          text="Contact Us"
          icon={<RiArrowRightCircleLine />}
          className="Header_btn"
        />
      </HeaderButton>
    </Header_Container>
  );
};

export default Header;
