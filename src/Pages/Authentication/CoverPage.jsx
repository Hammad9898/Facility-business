import Marquee from "react-fast-marquee";
import logo from "./../../assets/images/whiteLogo.png";
export default function CoverPage() {
  const repeatCount = 100;

  return (
    <div className="signup-left" style={{ position: "relative" }}>
      <img src={logo} alt="" className="px-5 mt-5" />

      <div className="welcome-section px-5">
        <h1 className="welcome-heading">Welcome to EPZA!</h1>
      </div>
        <p className="welcome-para mt-3 px-5">
          Your Gateway to Seamless Export Operations. Log in to unlock advanced
          tools and resources designed to drive efficiency and success in global
          trade.
        </p>
      <div className="marque-container">
        {/* <Marquee speed={80} gradient={false} play={true} loop={0}>
          {[...Array(repeatCount)].map((_, index) => (
            <h2 className="epza-text" key={index} style={{ marginRight: 30 }}>
              EPZA
            </h2>
          ))}
        </Marquee> */}
      </div>
    </div>
  );
}
