import React, { useEffect, useRef } from "react";
import styled from "styled-components";
import { Link } from "react-scroll";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
// Assets
import LogoImg from "../../assets/svg/Logo";

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const sectionRef = useRef(null);
  const logoRef = useRef(null);
  const copyrightRef = useRef(null);
  const backToTopRef = useRef(null);

  const getCurrentYear = () => {
    return new Date().getFullYear();
  };

  useEffect(() => {
    // Create a timeline for sequenced animations
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top bottom",
        toggleActions: "play none none reverse",
      },
    });

    // Animate elements
    tl.fromTo(
      logoRef.current,
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }
    )
      .fromTo(
        copyrightRef.current,
        { opacity: 0, x: -30 },
        { opacity: 1, x: 0, duration: 0.6, ease: "back.out(1.7)" },
        "-=0.4"
      )
      .fromTo(
        backToTopRef.current,
        { opacity: 0, x: 30 },
        { opacity: 1, x: 0, duration: 0.6, ease: "back.out(1.7)" },
        "-=0.4"
      );

    // Clean up
    return () => {
      tl.kill();
    };
  }, []);

  return (
    <Wrapper ref={sectionRef}>
      <div className="darkBg">
        <div className="container">
          <InnerWrapper
            className="flexSpaceCenter"
            style={{ padding: "30px 0" }}
          >
            <Link
              ref={logoRef}
              className="flexCenter animate pointer"
              to="home"
              smooth={true}
              offset={-80}
            >
              <LogoImg />
              <h1
                className="font15 extraBold whiteColor"
                style={{ marginLeft: "15px" }}
              >
                AHSAN.
              </h1>
            </Link>
            <StyleP ref={copyrightRef} className="whiteColor font13">
              © {getCurrentYear()} -{" "}
              <span className="purpleColor font13">Ahsan</span> All Right
              Reserved
            </StyleP>

            <Link
              ref={backToTopRef}
              className="whiteColor animate pointer font13"
              to="home"
              smooth={true}
              offset={-80}
            >
              Back to top
            </Link>
          </InnerWrapper>
        </div>
      </div>
    </Wrapper>
  );
}

const Wrapper = styled.div`
  width: 100%;
  overflow: hidden;
`;
const InnerWrapper = styled.div`
  @media (max-width: 550px) {
    flex-direction: column;
  }
`;
const StyleP = styled.p`
  @media (max-width: 550px) {
    margin: 20px 0;
  }
`;
