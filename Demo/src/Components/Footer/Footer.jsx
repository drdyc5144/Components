import { Footer_Container, FooterLeft, FooterRight } from "./FooterStyle";
import Logo from "../../assets/Logo.jpg";
import { FaSquareXTwitter } from "react-icons/fa6";
import { AiFillFacebook, AiFillInstagram } from "react-icons/ai";
import { ImLinkedin } from "react-icons/im";
const Footer = () => {
  return (
    <Footer_Container>
      <FooterLeft>
        <div className="logo_footer">
          <img src={Logo} alt="" /> <h1>Triloe</h1>
        </div>
        <p>
          Unlock performance with data-driven campaigns, creative storytelling,
          and impactful branding.
        </p>
        <div className="icon-holder">
          <div>
            <FaSquareXTwitter />
          </div>
          <div>
            <AiFillFacebook />
          </div>
          <div>
            <AiFillInstagram />
          </div>
          <div>
            <ImLinkedin />
          </div>
        </div>
      </FooterLeft>
      <FooterRight>
        <div>
          <h1>Explore</h1>
          <ul>
            <li>What We Offer</li>
            <li>Case Studies</li>
            <li>Blog & Insights</li>
            <li>Resources</li>
            <li>FAQs</li>
          </ul>
        </div>
        <div>
          <h1>Company</h1>
          <ul>
            <li>Home</li>
            <li>About</li>
            <li>Service</li>
            <li>Testimonials</li>
            <li>Pricing</li>
            <li>Career</li>
          </ul>
        </div>
        <div>
          <h1>Legal Links</h1>
          <ul>
            <li>Privacy Policy</li>
            <li>Cookie Policy</li>
            <li>Disclaimer</li>
            <li>Copyright</li>
          </ul>
        </div>
      </FooterRight>
    </Footer_Container>
  );
};

export default Footer;
