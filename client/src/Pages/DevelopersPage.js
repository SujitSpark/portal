import React, { useState, useEffect } from "react";
import styled from "styled-components";
import dropdown from "../Images/Down-arrow.svg";
import User from "../Images/Profile.jpg";
import DevImg from "../Images/DevImg.jpg";
import ProfileCard from "../Components/CommonComponents/ProfileCard";
import { academicYear } from "../Constants/constant";
import Loader from "../Components/CommonComponents/Loader";
import { getDeveloper } from "./../Services/developer";
import { toast } from "react-toastify";
import DiwaliImg from "../Images/DiwaliImg.jpg";

const MainWrapper = styled.main`
  margin: 0 auto;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    max-width: unset;
    padding: 64px 0px 0px 0px;
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    max-width: 100% !important;
    padding: 64px 0px 0px 52px;
  }
`;

const Title = styled.h1`
  color: ${(props) =>
    props.primary ? "#FFFFFF" : props.theme.Colors.HeaderText};
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  font-weight: 700;
  font-size: 24px;
  margin-bottom: 30px;
  text-align: center;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    font-size: ${(props) => (props.primary ? "42px" : "26px")};
    margin-bottom: 35px;
  }
`;

const Subtitle = styled.p`
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  font-weight: 500;
  font-size: 18px;
  color: #ffffff;
  line-height: 26px;
  margin: 0;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    padding-bottom: 10px;
    font-size: 22px;
  }
`;

const Button = styled.button`
  border-radius: 10px;
  border: none;
  width: 60px;
  height: 40px;
  font-size: 16px;
  font-weight: 500;
  background-color: ${(props) => props.theme.Colors.YellowBtn};
  color: ${(props) => props.theme.Colors.White};
`;

const JumbotronContainer = styled.div`
  margin-bottom: 16px;
  width: 100%;
  background-repeat: no-repeat;
  background-size: cover;
  border-radius: 0 0 16px 16px;
  height: 128px;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    height: 192px;
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    height: 288px;
    border-radius: 0 0 32px 32px;
  }
`;

const JumbotronContent = styled.div`
  padding: 1.7em 0 0;
  text-align: center;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    padding-top: 3em;
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    padding-top: 8em;
  }
`;

const RightAlign = styled.div`
  display: flex;
  justify-content: center;
  padding-right: 15px;

  @media ${(props) => props.theme.MediaQueries.m.query} {
    padding-right: 20px;
    justify-content: flex-end;
    position: sticky;
    top: 80px;
  }
`;

const SelectYear = styled.select`
  cursor: pointer;
  border-radius: 40px;
  border: none;
  width: 200px;
  height: 40px;
  font-size: 18px;
  font-weight: 500;
  outline: none;
  display: flex;
  align-items: center;
  padding: 0 0 0 20px;
  margin-right: 20px;
  appearance: none;
  background: url(${dropdown}) no-repeat right 15px center;
  background-color: ${(props) => props.theme.Colors.YellowBtn};
  color: ${(props) => props.theme.Colors.White};
  @media ${(props) => props.theme.MediaQueries.l.query} {
  }
  &:focus {
    outline: none;
  }
`;

const Option = styled.option`
  cursor: pointer;
  font-family: ${(props) => props.theme.Fonts.Inter};
  font-size: 16px;
  border: none;
  outline: 0.7px solid ${(props) => props.theme.Colors.PlaceholderBorder};
  background-color: ${(props) => props.theme.Colors.NavbarSideNavBg};
`;

const Align = styled.section`
  margin: 0 auto;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    margin: 0 auto;
    text-align: center;
  }
`;

const CardContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  margin-bottom: 40px;
  gap: 30px;
  padding:0 15px;
`;

// const ProfilePic = styled.img`
//   object-fit: cover;
//   width: 120px;
//   height: 120px;
//   border-radius: 100px;
// `;

// const ProfileText = styled.h2`
//   width: 100%;
//   padding-top: 10px;
//   color: ${(props) => props.theme.Colors.HeaderText};
//   font-family: ${(props) => props.theme.Fonts.Quicksand};
//   font-size: 22px;
//   text-align: center;
// `;

// const Role = styled.h5`
//   font-family: ${(props) => props.theme.Fonts.Quicksand};
//   font-weight: 500;
//   font-size: 18px;
//   line-height: 26px;
//   color: ${(props) => props.theme.Colors.BlogAuthor};
//   text-align: center;
//   display: flex;
//   align-items: center;
//   justify-content: space-between;
//   padding-top: 10px;
//   &::before {
//     content: " ";
//     width: 6px;
//     height: 6px;
//     border-radius: 50%;
//     background: #4098ff;
//     display: inline-block;
//   }
// `;

// const Role2 = styled(Role)`
//   color: ${(props) => props.theme.Colors.BlogDate};
//   &::before {
//     background: ${(props) => props.theme.Colors.PastRole};
//     content: "";
//   }
//   &::after {
//     position: relative;
//     width: 0.1px;
//     height: 32px;
//     top: -20px;
//     left: -167px;
//     border: 0.5px solid;
//     color: ${(props) => props.theme.Colors.PastRole};
//     content: "";
//   }
// `;

// const Social = styled.div`
//   display: flex;
//   & box-icon {
//     width: 26px;
//     height: 26px;
//   }
// `;
// const GithubLogo = styled.a`
//   padding-right: 10px;
//   cursor: pointer;
//   & box-icon {
//     fill: ${(props) => props.theme.Colors.GithubBg} !important;
//   }
// `;
// const Linkedinlogo = styled.a`
//   cursor: pointer;
// `;

const Container = styled.div`
  margin: 40px 0;
`;

// const Blue = styled.text`
//   margin: 0;
//   color: #317aa3;
// `;

const DevelopersPage = () => {
  const [srWebDev, setSrWebDev] = useState([]);
  const [jrWebDev, setJrWebDev] = useState([]);
  const [srAppDev, setSrAppDev] = useState([]);
  const [jrAppDev, setJrAppDev] = useState([]);
  const [srDesigner, setSrDesigner] = useState([]);
  const [jrDesigner, setJrDesigner] = useState([]);
  const [loading, setLoading] = useState(false);
  const [year, setYear] = useState("2022-23");
  const [tempYear, setTempYear] = useState("2022-23");

  useEffect(() => {
    document.title = "Meet Our Developers";
    setLoading(true);
    getDeveloper(year)
      .then((result) => {
        const developer = result.data.data;
        setSrWebDev(developer.srWebDevelopers);
        setJrWebDev(developer.jrWebDevelopers);
        setSrAppDev(developer.srAppDevelopers);
        setJrAppDev(developer.jrAppDevelopers);
        setSrDesigner(developer.srDesigners);
        setJrDesigner(developer.jrDesigners);
        setLoading(false);
      })
      .catch((err) => {
        setLoading(false);
        toast.warn(err.response.data.message);
      });
  }, [year]);

  return (
    <>
      {loading && <Loader />}
      <MainWrapper>
        <JumbotronContainer
          style={{
            backgroundImage: `url(${DevImg})`
          }}
        >
          <JumbotronContent>
            <Subtitle>Meet the developers of</Subtitle>
            <Title primary>SIESGST Portal & Companion</Title>
          </JumbotronContent>
        </JumbotronContainer>
        <Align>
          <RightAlign>
            <SelectYear
              onChange={({ target: { value } }) => setTempYear(value)}
            >
              <option selected disabled>
                Select a year
              </option>
              {academicYear.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </SelectYear>
            <Button type="button" onClick={() => setYear(tempYear)}>
              Go
            </Button>
          </RightAlign>
          <Container>
            <Align>
              <Title>Web Development</Title>
            </Align>
            <Align>
              <CardContainer>
                {srWebDev.map((web, index) => (
                  <ProfileCard
                    developer
                    key={index}
                    Name={web.user.name}
                    RoleName={web}
                    ProfileImage={web.user}
                    SocialProfiles={web.user.role.socialProfile}
                    isGstian
                    slug={web.user.role.slug}
                    email={web.user.email}
                  />
                ))}
              </CardContainer>
            </Align>
            <Align>
              <CardContainer>
                {jrWebDev.map((web, index) => (
                  <ProfileCard
                    developer
                    key={index}
                    Name={web.user.name}
                    RoleName={web}
                    ProfileImage={web.user}
                    SocialProfiles={web.user.role.socialProfile}
                    isGstian
                    slug={web.user.role.slug}
                    email={web.user.email}
                  />
                ))}
              </CardContainer>
            </Align>
          </Container>
          <Container>
            <Align>
              <Title>UI/UX Development</Title>
            </Align>
            <Align>
              <CardContainer>
                {srDesigner.map((designer, index) => (
                  <ProfileCard
                    developer
                    key={index}
                    Name={designer.user.name}
                    RoleName={designer}
                    ProfileImage={designer.user}
                    SocialProfiles={designer.user.role.socialProfile}
                    isGstian
                    slug={designer.user.role.slug}
                    email={designer.user.email}
                  />
                ))}
              </CardContainer>
            </Align>
            <Align>
              <CardContainer>
                {jrDesigner.map((designer, index) => (
                  <ProfileCard
                    developer
                    key={index}
                    Name={designer.user.name}
                    RoleName={designer}
                    ProfileImage={designer.user}
                    SocialProfiles={designer.user.role.socialProfile}
                    isGstian
                    slug={designer.user.role.slug}
                    email={designer.user.email}
                  />
                ))}
              </CardContainer>
            </Align>
          </Container>
          <Container>
            <Align>
              <Title>App Development</Title>
            </Align>
            <Align>
              <CardContainer>
                {srAppDev.map((app, index) => (
                  <ProfileCard
                    developer
                    key={index}
                    Name={app.user.name}
                    RoleName={app}
                    ProfileImage={app.user}
                    SocialProfiles={app.user.role.socialProfile}
                    isGstian
                    slug={app.user.role.slug}
                    email={app.user.email}
                  />
                ))}
              </CardContainer>
            </Align>
            <Align>
              <CardContainer>
                {jrAppDev.map((app, index) => (
                  <ProfileCard
                    developer
                    key={index}
                    Name={app.user.name}
                    RoleName={app}
                    ProfileImage={app.user}
                    SocialProfiles={app.user.role.socialProfile}
                    isGstian
                    slug={app.user.role.slug}
                    email={app.user.email}
                  />
                ))}
              </CardContainer>
            </Align>
          </Container>
        </Align>
      </MainWrapper>
    </>
  );
};

export default DevelopersPage;
