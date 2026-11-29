import React from "react";
import styled from "styled-components";
import GoldMedal from "../../Images/Gold Medal.svg";
import SilverMedal from "../../Images/Silver Medal.svg";
import BronzeMedal from "../../Images/Bronze Medal.svg";
import SampleMedal from "../../Images/Simple Medal.svg";

const SubDiv = styled.div`
  margin: 20px;
  padding: 30px 0px;
  display: flex;
  flex-direction: column;
  align-items: center;
  /* border: 0.3px solid #ffffff; */
  border-radius: 15px;
  width: 250px;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    &.right {
      margin-right: 40px;
    }
  }
`;

const Header = styled.h1`
  font-size: 22px;
  font-family: ${(props) => props.theme.Fonts.Poppins};
  color: #ffffff;
  margin-bottom: 10px;
  font-weight: 400;
`;

const Number = styled.h2`
  // background: -webkit-linear-gradient(#f8ab38, rgba(255, 61, 0, 0.71));
  background: linear-gradient(0deg, #00B3AF 0%, #00B3AF 10%, #2DE9E5 47.5%, #5AFDF9 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  font-family: ${(props) => props.theme.Fonts.Inter};
  font-size: 20px;
  font-weight: 800;
  margin: 10px 0;
`;

const Points = styled.p`
  font-size: 18px;
  font-family: ${(props) => props.theme.Fonts.Poppins};
  color: #787878;
  margin: 0;
`;

const GoldMedalImg = styled.img`
  height: 125px;
  width: auto;
`;

const MedalImg = styled.img`
  height: 120px;
  width: auto;
`;

const SimpleMedalImg = styled.img`
  height: 120px;
  width: auto;
`;

const LeaderBoardCard = ({
  branch,
  points,
  right,
  rank,
}) => {
  return (
    <SubDiv className={`${right ? "right" : null}`}>
      {rank == 1 && <GoldMedalImg src={GoldMedal} />}
      {rank == 2 && <MedalImg src={SilverMedal} />}
      {rank == 3 && <MedalImg src={BronzeMedal} />}
      {rank > 3 && <SimpleMedalImg src={SampleMedal} />}
      <Number>#0{rank}</Number>
      <Header>{branch}</Header>
      <Points>{points} points</Points>
    </SubDiv>
  );
};

export default LeaderBoardCard;
