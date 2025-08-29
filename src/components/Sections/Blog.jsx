import React, { useEffect, useRef } from "react";
import styled from "styled-components";
// Components
import BlogBox from "../Elements/BlogBox";
import FullButton from "../Buttons/FullButton";
import TestimonialSlider from "../Elements/TestimonialSlider";
// GSAP
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Blog() {
  const blogRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate blog heading
      gsap.from(".blog-heading", {
        opacity: 0,
        y: 50,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".blog-heading",
          start: "top 80%",
        },
      });

      // Animate blog cards
      gsap.from(".blog-card", {
        opacity: 0,
        y: 80,
        scale: 0.9,
        duration: 1,
        ease: "power3.out",
        stagger: 0.2,
        scrollTrigger: {
          trigger: ".blog-card",
          start: "top 85%",
        },
      });

      // Animate load more button
      gsap.from(".load-more-btn", {
        opacity: 0,
        scale: 0.5,
        duration: 1,
        ease: "bounce.out",
        scrollTrigger: {
          trigger: ".load-more-btn",
          start: "top 90%",
        },
      });

      // Animate testimonial heading
      gsap.from(".testimonial-heading", {
        opacity: 0,
        y: 50,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".testimonial-heading",
          start: "top 85%",
        },
      });

      // Animate testimonial slider container
      gsap.from(".testimonial-slider", {
        opacity: 0,
        y: 100,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".testimonial-slider",
          start: "top 85%",
        },
      });
    }, blogRef);

    return () => ctx.revert();
  }, []);

  return (
    <Wrapper id="blog" ref={blogRef}>
      <div className="whiteBg">
        <div className="container">
          <HeaderInfo className="blog-heading">
            <h1 className="font40 extraBold">Our Blog Stories</h1>
            <p className="font13">
              Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam
              nonumy eirmod tempor invidunt ut
              <br />
              labore et dolore magna aliquyam erat, sed diam voluptua.
            </p>
          </HeaderInfo>
          <div className="row textCenter">
            <div className="col-xs-12 col-sm-4 col-md-4 col-lg-4 blog-card">
              <BlogBox
                title="New Office!"
                text="Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor."
                tag="company"
                author="Luke Skywalker, 2 days ago"
                action={() => alert("clicked")}
              />
            </div>
            <div className="col-xs-12 col-sm-4 col-md-4 col-lg-4 blog-card">
              <BlogBox
                title="Team Growing!"
                text="Diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat."
                tag="team"
                author="Han Solo, 5 days ago"
                action={() => alert("clicked")}
              />
            </div>
            <div className="col-xs-12 col-sm-4 col-md-4 col-lg-4 blog-card">
              <BlogBox
                title="Milestone Reached!"
                text="Sed diam voluptua vero eos et accusam et justo duo dolores et ea rebum."
                tag="milestone"
                author="Leia Organa, 1 week ago"
                action={() => alert("clicked")}
              />
            </div>
          </div>
          <div className="row textCenter">
            <div className="col-xs-12 col-sm-4 col-md-4 col-lg-4 blog-card">
              <BlogBox
                title="Remote Work!"
                text="No sea takimata sanctus est Lorem ipsum dolor sit amet lorem ipsum dolor sit."
                tag="work"
                author="Yoda, 2 weeks ago"
                action={() => alert("clicked")}
              />
            </div>
            <div className="col-xs-12 col-sm-4 col-md-4 col-lg-4 blog-card">
              <BlogBox
                title="Culture First!"
                text="Eirmod tempor invidunt ut labore et dolore magna aliquyam erat sed diam voluptua."
                tag="culture"
                author="Obi-Wan Kenobi, 3 weeks ago"
                action={() => alert("clicked")}
              />
            </div>
            <div className="col-xs-12 col-sm-4 col-md-4 col-lg-4 blog-card">
              <BlogBox
                title="Innovation!"
                text="At vero eos et accusam et justo duo dolores et ea rebum stet clita kasd."
                tag="innovation"
                author="Darth Vader, 1 month ago"
                action={() => alert("clicked")}
              />
            </div>
          </div>
          <div className="row flexCenter">
            <div
              style={{ margin: "50px 0", width: "200px" }}
              className="load-more-btn"
            >
              <FullButton title="Load More" action={() => alert("clicked")} />
            </div>
          </div>
        </div>
      </div>
      <div className="lightBg" style={{ padding: "50px 0" }}>
        <div className="container">
          <HeaderInfo className="testimonial-heading">
            <h1 className="font40 extraBold">What They Say?</h1>
            <p className="font13">
              Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam
              nonumy eirmod tempor invidunt ut
              <br />
              labore et dolore magna aliquyam erat, sed diam voluptua.
            </p>
          </HeaderInfo>
          <div className="testimonial-slider">
            <TestimonialSlider />
          </div>
        </div>
      </div>
    </Wrapper>
  );
}

const Wrapper = styled.section`
  width: 100%;
  padding-top: 20px;
`;
const HeaderInfo = styled.div`
  margin-bottom: 30px;
  @media (max-width: 860px) {
    text-align: center;
  }
`;
