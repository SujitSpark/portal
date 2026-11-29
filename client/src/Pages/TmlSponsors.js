import React from "react";
import Jumbotron from "../Components/CommonComponents/Jumbotron";
import styled from "styled-components";
import Pepsi from "../Images/Pepsi.png";
import Sponsor1 from "../Images/PinItUp.png"
import Sponsor2 from "../Images/ApolloHosp.jpeg"
import Sponsor3 from "../Images/CondorFootwear.jpg"
import TmlIcon1 from "../Images/TmlIcon1.png";
import TmlIcon2 from "../Images/TmlIcon2.png";
const Container = styled.main`
background: black !important;
max-width: unset;
padding-right: 0;
  padding-bottom: 20px !important;
  @media ${(props) => props.theme.MediaQueries.l.query} {
    padding-left: 53px;
  }
`;

const Heading = styled.h1`
  text-align: center;
  color: white;
  font-family: ${(props) => props.theme.Fonts.Poppins};
  font-style: normal;
  font-weight: 600;
  z-index: 1;
  margin-top: ${(props) => (props.primary ? "50px" : "0")};
  font-size: 30px;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    text-align: ${(props) => (props.left ? "left" : "center")};
    font-size: 40px;
  }
`;

const Wrapper = styled.div`
  padding: 50px 10px;
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  justify-content: center;
  flex-direction: column;
  align-items: center;
`;

const LogoDiv = styled.div`
  border-radius: 10px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-around;
  color: white;
  font-family: ${(props) => props.theme.Fonts.Poppins};
  font-style: normal;
  font-size: 20px;
  margin-top: 15px;
  grid-gap: 40px;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    flex-direction: row;
  }
`;

const Logo = styled.img`
  /* width: 130px; */
  height: 130px;
`;

const SponsorContainer = styled.div`
  display: flex;
  flex-direction: column;
  margin-bottom: 60px;
`;

const Title = styled.h2`
  font-family: ${(props) => props.theme.Fonts.Poppins};
  font-style: normal;
  font-size: 22px;
  font-weight: 500;
  text-align: center;
  color: white;
  margin-bottom: 20px;
`

const TitleContainer = styled.div`
  margin-top: ${(props) => (props.primary ? "0px" : "20px")};
  display: flex;
  justify-content: ${(props) => (props.primary ? "flex-start" : "center")};
  align-items: center;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    margin-top: ${(props) => (props.primary ? "0px" : "60px")};
  }
`;

const TmlIcon = styled.img`
  width: ${(props) => (props.primary ? "80px" : "70px")};
  object-fit: contain;
  padding: 0 10px;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    width: ${(props) => (props.primary ? "90px" : "80px")};
  object-fit: contain;
  padding: 0 10px;
  }
`;

document.title = "TML | Sponsors";

function TmlSponsors() {
  return (
    <>
      <Container>
        <Jumbotron label="Tatva Moksh Lakshya" disabled tml />
        <TitleContainer>
          <TmlIcon src={TmlIcon2} />
          <Heading>Our Sponsors</Heading>
          <TmlIcon primary src={TmlIcon1} />
        </TitleContainer>
        <Wrapper>
          <SponsorContainer>
            <Title>Merchandise Partner</Title>
            <LogoDiv>
              <Logo src={Sponsor1}></Logo>
            </LogoDiv>
          </SponsorContainer>
          <SponsorContainer>
          <Title>Healthcare Partner</Title>
            <LogoDiv>
              <Logo src={Sponsor2}></Logo>
            </LogoDiv>
          </SponsorContainer>
          <SponsorContainer>
          <Title>Footwear Partner</Title>
            <LogoDiv>
              <Logo src={Sponsor3}></Logo>
            </LogoDiv>
          </SponsorContainer>


        </Wrapper>
      </Container>
    </>
  );
}

export default TmlSponsors;
