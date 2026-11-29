import React, { useState, useEffect } from "react";
import styled from "styled-components";
import Lottie from "react-lottie";
import SuccessBlue from "../Images/SuccessBlue.json";
import Processing from "../Images/Processing.json";
import Pending from "../Images/Pending.json";
import rupee from "../Images/ruppee.json";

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
  border: 0.7px solid #404040;
  border-radius: 20px;
  background: black;
  display: flex;
  flex-direction: column;
  max-width: 300px;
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
  color: #f65e5e;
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
  color: #20cdce;
`;

const StatusPopup = ({
  showPending,
  setPending,
  showProcessing,
  setProcessing,
  showPaid,
  setPaid,
  eventName,
  pendingAmount,
}) => {
  const PendingStatus = {
    loop: true,
    autoplay: true,
    animationData: Pending,
    rendererSettings: {
      preserveAspectRatio: "xMidYMid slice",
    },
  };
  const ProcessingStatus = {
    loop: true,
    autoplay: true,
    animationData: Processing,
    rendererSettings: {
      preserveAspectRatio: "xMidYMid slice",
    },
    scaleX: "5",
    scaleY: "5",
  };
  const PaidStatus = {
    loop: true,
    autoplay: true,
    animationData: SuccessBlue,
    rendererSettings: {
      preserveAspectRatio: "xMidYMid slice",
    },
  };
  return (
    <>
      {showPending ? (
        <Modal>
          <Container show={showPending}>
            <FlexDiv>
              <Icon onClick={() => setPending(false)}>
                <box-icon name="x"></box-icon>
              </Icon>
            </FlexDiv>
            <Div>
              <Lottie options={PendingStatus} />
            </Div>
            <Heading>Payment Pending!</Heading>
            <SubLabel color>
              Your payment of Rs.{pendingAmount} pending. You have either made
              no payment yet or you have only paid the partial amount.
            </SubLabel>
            <SubLabel>#TML2024</SubLabel>
          </Container>
        </Modal>
      ) : null}

      {showProcessing ? (
        <Modal>
          <Container show={showProcessing}>
            <FlexDiv>
              <Icon onClick={() => setProcessing(false)}>
                <box-icon name="x"></box-icon>
              </Icon>
            </FlexDiv>
            <Div>
              <Lottie options={ProcessingStatus} />
            </Div>
            <Heading>Processing Payment!</Heading>
            <SubLabel color>
              Your payment is being processed. You've paid the full amount,
              Registration Desk will confirm your registration soon.
            </SubLabel>
            <SubLabel>#TML2024</SubLabel>
          </Container>
        </Modal>
      ) : null}

      {showPaid ? (
        <Modal>
          <Container show={showPaid}>
            <FlexDiv>
              <Icon onClick={() => setPaid(false)}>
                <box-icon name="x"></box-icon>
              </Icon>
            </FlexDiv>
            <Div>
              <Lottie options={PaidStatus} />
            </Div>
            <Heading>Payment Successful!</Heading>
            <SubLabel color>
              Your payment is completed and you've been successfully registered
              in <Span>{eventName}.</Span>
            </SubLabel>
            <SubLabel>#TML2024</SubLabel>
          </Container>
        </Modal>
      ) : null}
    </>
  );
};

export default StatusPopup;
