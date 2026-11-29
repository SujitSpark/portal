import React, { useState, useEffect } from "react";
import styled from "styled-components";
import Lottie from "react-lottie";
import Success from "../Images/SuccessBlue.json";

const Modal = styled.div`
  width: 100vw;
  height: 100vh;
  background: #0000008a;
  position: fixed;
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 10;
  @media ${(props) => props.theme.MediaQueries.l.query} {
    padding: 64px 0 0 52px;
  }
`;

const Container = styled.div`
  width: 700px;
  padding: 15px;
  border-radius: 20px;
  background: black;
  display: flex;
  flex-direction: column;
  max-width: 300px;
  border: 0.7px solid #404040;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    max-width: 740px;
    padding: 30px;
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    max-width: 1400px;
  }
`;

const Heading = styled.h1`
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  font-size: 14px;
  color: white;
  font-size: ${(props) => (props.primary ? "18px" : "20px")};
  margin-top: ${(props) => (props.primary ? "32px" : "0")};
  @media ${(props) => props.theme.MediaQueries.m.query} {
    font-size: 24px;
    font-size: ${(props) => (props.primary ? "18px" : "24px")};
  }
  text-align: center;
`;

const Label = styled.label`
  color: #009CD6;
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  font-weight: 600;
  padding: 10px 0 7px 0;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    padding: 20px 0 7px 0;
    padding: ${(props) => (props.primary ? "0 0 7px 0" : "20px 0 7px 0")};
  }
`;

const RedLabel = styled.span`
  margin-left: 4px;
  font-size: 13px;
  color: #f65e5e;
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  font-weight: 600;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    font-size: 16px;
  }
`;

const SubLabel = styled.p`
  display: inline-block;
  text-align: center;
  font-size: 13px;
  color: ${(props) => (props.color ? "#959AAC" : "#999999")};
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  font-weight: 600;

  @media ${(props) => props.theme.MediaQueries.m.query} {
    font-size: 16px;
  }
`;

const FlexDiv = styled.div`
  display: flex;
  justify-content: flex-end;
`;
const Icon = styled.button`
  cursor: pointer;
  border: 0.7px solid #404040;
  width: 40px;
  height: 40px;
  border-radius: 40px;
  padding: 0;
  background-color: transparent;
  display: flex;
  align-items: center;
  & box-icon {
    width: 20px;
    height: 20px;
    margin: 10px;
    fill: #ababab !important;
    background-color: ${(props) => (props.primary ? "#5DADEC" : "transparent")};
    @media ${(props) => props.theme.MediaQueries.m.query} {
      width: 24px !important;
      height: 24px !important;
    }
  }
`;

const Div = styled.div`
  width: 200px;
  margin: 0 auto;
`;

const Span = styled.span`
  color:#009CD6;
`;

const SuccessPopup = ({ show, setShow, eventName }) => {
  const loaderOptions = {
    loop: true,
    autoplay: true,
    animationData: Success,
    rendererSettings: {
      preserveAspectRatio: "xMidYMid slice",
    },
  };
  return (
    <>
      {show ? (
        <Modal>
          <Container show={show}>
            <FlexDiv>
              <Icon onClick={() => setShow(false)}>
                <box-icon name="x"></box-icon>
              </Icon>
            </FlexDiv>
            <Div>
              <Lottie options={loaderOptions} />
            </Div>
            <Heading>Successfully Registered!</Heading>
            <SubLabel color>
              Contact the event heads of <Span>{eventName}</Span> for further
              payment procedure!
            </SubLabel>
            <SubLabel>#TML2024</SubLabel>
          </Container>
        </Modal>
      ) : null}
    </>
  );
};

export default SuccessPopup;
