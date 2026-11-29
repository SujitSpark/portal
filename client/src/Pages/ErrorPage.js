import React, { useEffect } from "react";
import styled from "styled-components";
import { useNavigate} from "react-router-dom";
import { useSelector } from "react-redux";
import * as ROUTES from "../Constants/routes";
import Lottie from "react-lottie";
import ErrorGif from "../Images/error.json";

const Container = styled.div`
  padding: 124px 20px;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    display: flex;
    padding-top: 150px;
  }
  @media ${(props) => props.theme.MediaQueries.xl.query} {
    padding-left: 80px;
    padding-right: 80px;
  }
`;

const Div = styled.div`
  width: 280px;
  height: 280px;
  margin: 0 auto;
  /* padding-bottom: 100px; */
  @media ${(props) => props.theme.MediaQueries.m.query} {
    padding-top: 30px;
    width: 400px;
    height: 400px;
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    width: 700px;
    padding-top: unset;
    width: 500px;
    height: 500px;
  }
`;

const Section = styled.div`
  max-width: 360px;
  margin: 0 auto;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    padding-top: 150px;
    margin-left: 0px;
    &::before {
      position: absolute;
      content: "";
      width: 2px;
      max-height: 230px;
      top: 270px;
      height: 100%;
      right: 0;
      margin-left: auto;
      margin-right: auto;
      background-color: ${(props) => props.theme.Colors.PlaceholderBorder};
      left: 80px;
    }
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    max-width: unset;
    &::before {
      left: 100px;
    }
  }
`;

const Title = styled.h1`
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  font-style: normal;
  font-weight: bold;
  font-size: 26px;
  color: ${(props) => props.theme.Colors.HeaderText};
  @media ${(props) => props.theme.MediaQueries.l.query} {
    font-size: 50px;
  }
`;

const Body = styled.p`
  font-family: ${(props) => props.theme.Fonts.Inter};
  font-size: 14px;
  color: ${(props) => props.theme.Colors.BodyText};
  @media ${(props) => props.theme.MediaQueries.l.query} {
    font-size: 16px;
  }
`;

const Button = styled.button`
  font-family: ${(props) => props.theme.Fonts.Inter};
  font-style: normal;
  font-weight: 600;
  font-size: 11px;
  color: #ffffff;
  background: ${(props) => props.theme.Colors.YellowBtn};
  border-radius: 100px;
  border: 0;
  padding: 10px 15px;
  margin-top: 10px;
  cursor: pointer;
  &:hover {
    background: ${(props) => props.theme.Colors.YellowBtnHover};
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    padding: 12px 20px;
    font-size: 12px;
  }
`;

const ErrorPage = () => {
  const navigate = useNavigate();
  const user = useSelector((state) => state.user);
  const loaderOptions = {
    loop: true,
    autoplay: true,
    animationData: ErrorGif,
    rendererSettings: {
      preserveAspectRatio: "xMidYMid slice",
    },
  };

  const Navigate = () => {
    if (user.role === "Student") navigate(ROUTES.EVENTS);
    else if (user.role === "Team") navigate(ROUTES.TEAMDASHBOARD);
    else if (user.role === "Railway") navigate(ROUTES.RAILWAYADMIN);
    else if (user.role === "Council") navigate(ROUTES.EVENTREPORTS);
    else if (user.role === "Alumni") navigate(ROUTES.ALUMNIDASHBOARD);
  };

  useEffect(() => {
    document.title = "404 Error";
  }, []);

  return (
    <>
      <Container>
        <Div>
          {/* <Image src={ErrorImage}></Image> */}
          <Lottie options={loaderOptions} />
        </Div>
        <Section>
          <Title>Oops!</Title>
          <Body>We could not find the page you are looking for.</Body>
          <Button onClick={Navigate}>GO BACK HOME</Button>
        </Section>
      </Container>
    </>
  );
};

export default ErrorPage;
