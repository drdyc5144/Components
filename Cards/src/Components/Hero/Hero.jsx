import React from "react";
import { PriceContainer, PriceCards, Card, CardBtn } from "./HeroStyle";

const Hero = () => {
  return (
    <PriceContainer>
      <PriceCards>
        <Card>
          <h4>Starter</h4>
          <h2>
            $32 <span>/ Month</span>
          </h2>
          <p>For most businesses that want to optimize web queries</p>
          <ul>
            <li>5 keyword-optimized blog posts</li>
            <li>Basic SEO audit</li>
            <li>One social media management</li>
            <li>Monthly performance report</li>
            <li>Email support only</li>
          </ul>
          <CardBtn>Choose plan</CardBtn>
        </Card>

        <Card className="active">
          <h4>Pro</h4>
          <h2>
            $86 <span>/ Month</span>
          </h2>
          <p>For most businesses that want to optimize web queries</p>
          <ul>
            <li>12 blog posts + SEO optimization</li>
            <li>Full website audit</li>
            <li>Management of up to 3 channels</li>
            <li>Bi-weekly performance reporting</li>
            <li>Dedicated marketing consultant</li>
          </ul>
          <CardBtn>Choose plan</CardBtn>
        </Card>

        <Card>
          <h4>Advanced</h4>
          <h2>
            $49 <span>/ Month</span>
          </h2>
          <p>For most businesses that want to optimize web queries</p>
          <ul>
            <li>8 blog posts/month</li>
            <li>SEO setup for up to 10 pages</li>
            <li>Two social media platforms</li>
            <li>Monthly analysis report</li>
            <li>Priority support</li>
          </ul>
          <CardBtn>Choose plan</CardBtn>
        </Card>
      </PriceCards>
    </PriceContainer>
  );
};

export default Hero;
