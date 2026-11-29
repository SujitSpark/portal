import React from "react";
import styled from "styled-components";
import Photo from "../Images/img (32).jpg";

const MainWrapper = styled.main`
  margin: 0 auto;
  padding-right: 15px;
  padding-left: 15px;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    max-width: 768px;
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    padding-left: 73px;
    max-width: 1400px;
  }
`;

const FlexDiv = styled.div`
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
`;

const Profile = styled.div`
  display: flex;
  align-items: flex-start;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  margin: 30px 0 50px 0;
`;

const CardDiv = styled.div`
  display: flex;
  justify-content: flex-start;
  width: auto;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    width: 70%;
    margin-right: 35px;
  }
`;

const ProfilePhoto = styled.img`
  height: 40px;
  aspect-ratio: 1/1;
  border-radius: 50%;
  margin-right: 10px;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    height: 60px;
    margin-right: 15px;
  }
`;

const Name = styled.a`
  color: ${(props) => props.theme.Colors.HeaderText};
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  font-weight: 800;
  font-size: 18px;
  cursor: pointer;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    font-size: 20px;
  }
`;

const Role = styled.h4`
  color: ${(props) => props.theme.Colors.LightGrey};
  font-family: ${(props) => props.theme.Fonts.Inter};
  font-weight: 500;
  font-size: 10px;
  margin-left: 10px;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    font-size: 14px;
  }
`;

const PartOF = styled.div`
  color: ${(props) => props.theme.Colors.BodyText};
  font-family: ${(props) => props.theme.Fonts.Inter};
  font-weight: 500;
  font-size: 12px;
  margin: 8px 0;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    font-size: 16px;
  }
`;

const TeamName = styled.a`
  color: #38a8fe;
  cursor: pointer;
`;

const SkillList = styled.div`
  display: flex;
  justify-content: flex-start;
  flex-wrap: wrap;
  text-align: center;
  align-items: center;
`;

const SkilledAt = styled.p`
  font-family: ${(props) => props.theme.Fonts.Inter};
  color: ${(props) => props.theme.Colors.BodyText};
  margin: 5px 10px 5px 0;
  font-size: 16px;
  display: none;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    display: unset;
  }
`;

const Skills = styled.h3`
  font-size: 10px;
  font-family: ${(props) => props.theme.Fonts.Inter};
  font-weight: 300;
  background: none;
  padding: 5px 12px;
  color: ${(props) => props.theme.Colors.HeaderText};
  border: 1px solid;
  border-color: ${(props) => props.theme.Colors.PlaceholderBorder};
  border-radius: 20px;
  text-align: center;
  margin: 5px 10px 5px 0;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    font-size: 14px;
  }
`;

const ViewProfile = styled.button`
  background: none;
  color: ${(props) => props.theme.Colors.YellowBtn};
  border: 1px solid;
  border-color: ${(props) => props.theme.Colors.YellowBtn};
  padding: 14px 16px;
  font-size: 16px;
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  font-weight: 700;
  border-radius: 30px;
  display: none;
  cursor: pointer;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    display: unset;
    width: 185px;
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    width: 200px;
  }
`;

const Search = () => {
  // const [toggleState, setToggleState] = useState(0);

  // const toggleFilter = (index) => {
  //   setToggleState(index);
  // };

  return (
    <>
      <MainWrapper>
        {/* <FlexDiv>
          <Filter onClick={() => toggleFilter(1)}>People</Filter>
          <Filter onClick={() => toggleFilter(2)}>Teams</Filter>
          <Filter onClick={() => toggleFilter(3)}>Skills</Filter>
        </FlexDiv>
        <Heading className={toggleState === 1 ? "activeHeading" : "heading"}>
          People
        </Heading>
        <Heading className={toggleState === 2 ? "activeHeading" : "heading"}>
          Teams
        </Heading>
        <Heading className={toggleState === 3 ? "activeHeading" : "heading"}>
          Skills
        </Heading> */}
        <Profile>
          <CardDiv>
            <ProfilePhoto src={Photo} />
            <div>
              <FlexDiv>
                <Name>Nidhish Vyas</Name>
                <Role>Jr. Web Developer</Role>
              </FlexDiv>
              <PartOF>
                Part of <TeamName>Technical Team of SIES GST</TeamName>
              </PartOF>
              <SkillList>
                <SkilledAt>Skilled at</SkilledAt>
                <Skills>React Js</Skills>
                <Skills>Node Js</Skills>
                <Skills>Python</Skills>
                <Skills>Web Development</Skills>
              </SkillList>
            </div>
          </CardDiv>
          <ViewProfile>View Profile</ViewProfile>
        </Profile>
        <Profile>
          <CardDiv>
            <ProfilePhoto src={Photo} />
            <div>
              <FlexDiv>
                <Name>Nidhish Vyas</Name>
                <Role>Jr. Web Developer</Role>
              </FlexDiv>
              <PartOF>
                Part of <TeamName>Technical Team of SIES GST</TeamName>
              </PartOF>
              <SkillList>
                <SkilledAt>Skilled at</SkilledAt>
                <Skills>React Js</Skills>
                <Skills>Node Js</Skills>
                <Skills>Python</Skills>
                <Skills>Web Development</Skills>
              </SkillList>
            </div>
          </CardDiv>
          <ViewProfile>View Profile</ViewProfile>
        </Profile>
        <Profile>
          <CardDiv>
            <ProfilePhoto src={Photo} />
            <div>
              <FlexDiv>
                <Name>Nidhish Vyas</Name>
                <Role>Jr. Web Developer</Role>
              </FlexDiv>
              <PartOF>
                Part of <TeamName>Technical Team of SIES GST</TeamName>
              </PartOF>
              <SkillList>
                <SkilledAt>Skilled at</SkilledAt>
                <Skills>React Js</Skills>
                <Skills>Node Js</Skills>
                <Skills>Python</Skills>
                <Skills>Web Development</Skills>
              </SkillList>
            </div>
          </CardDiv>
          <ViewProfile>View Profile</ViewProfile>
        </Profile>
        <Profile>
          <CardDiv>
            <ProfilePhoto src={Photo} />
            <div>
              <FlexDiv>
                <Name>Nidhish Vyas</Name>
                <Role>Jr. Web Developer</Role>
              </FlexDiv>
              <PartOF>
                Part of <TeamName>Technical Team of SIES GST</TeamName>
              </PartOF>
              <SkillList>
                <SkilledAt>Skilled at</SkilledAt>
                <Skills>React Js</Skills>
                <Skills>Node Js</Skills>
                <Skills>Python</Skills>
                <Skills>Web Development</Skills>
              </SkillList>
            </div>
          </CardDiv>
          <ViewProfile>View Profile</ViewProfile>
        </Profile>
      </MainWrapper>
    </>
  );
};

export default Search;
