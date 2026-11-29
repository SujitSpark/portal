import React, { useState, useEffect } from "react";
import styled from "styled-components";
import ProfileCard from "../Components/CommonComponents/ProfileCard";
import TeamCard from "../Components/CommonComponents/TeamCard";
import EventsComponent from "../Components/CommonComponents/EventsComponent";
import Loader from "../Components/CommonComponents/Loader";
import ImagePopup from "../Components/CommonComponents/ImagePopup";
import empty from "../Images/CommonComponents/Empty.svg";
import * as ROUTES from "../Constants/routes";
import { academicYear } from "../Constants/constant";
import { getTeam } from "./../Services/team";
import { useParams, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";
import DOMPurify from "dompurify";

const MainWrapper = styled.main`
  @media ${(props) => props.theme.MediaQueries.m.query} {
    display: flex;
    gap: 30px;
    max-width: 740px;
    flex-direction: row-reverse;
    justify-content: space-evenly;
    margin: 0 auto;
    margin-top: 50px;
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    /* flex-wrap: nowrap; */
    max-width: 1400px;
    padding-left: 52px;
    margin-top: unset;
  }
`;

const Tab = styled.button`
  font-size: 14px;
  width: 100%;
  margin: 0 15px;
  border: none;
  background: ${(props) => props.theme.Colors.PageBg};
  color: ${(props) => props.theme.Colors.BodyText};
  font-family: ${(props) => props.theme.Fonts.Poppins};
  &:hover {
    color: ${(props) => props.theme.Colors.GithubBg};
  }
  &.active-tabs {
    color: ${(props) => props.theme.Colors.GithubBg};
  }
  @media ${(props) => props.theme.MediaQueries.m.query} {
    padding: 10px 20px 10px 0;
    width: fit-content;
    font-size: 20px;
    font-weight: 600;
    &.active-tabs::after {
      top: 55px;
    }
    &.tabs {
      padding: 15px;
    }
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    padding: 0 40px 10px 0;
    &.tabs {
      padding: 15px 15px 15px 0;
    }
  }
  &.active-tabs {
    border-bottom: 0 solid transparent;
  }
  &.tabs {
    padding: 15px 0;
    cursor: pointer;
    box-sizing: content-box;
    position: relative;
    outline: none;
  }
  &.active-tabs::after {
    content: "";
    position: absolute;
    top: 40px;
    left: 50%;
    transform: translateX(-50%);
    width: 45px;
    height: 2px;
    background: #83ccff;
    border: 1px solid #83ccff;
    border-radius: 18px;
    @media ${(props) => props.theme.MediaQueries.m.query} {
      top: 50px;
    }
  }
`;

const Tabs = styled.div`
  width: 100%;
  display: flex;
  justify-content: space-evenly;
  padding-bottom: 10px;
  max-width: 400px;
  margin: 0 auto;
  @media ${(props) => props.theme.MediaQueries.l.query} {
    justify-content: flex-start;
    margin: unset;
  }
`;

const RightSection = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  /* width: 300px; */
  margin: 0 auto;
  padding: 0 10px;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    width: 900px;
    margin-top: unset;
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    padding: 58px 0px 0 15px;
  }
`;

const LeftSection = styled.div`
  display: flex;
  flex-direction: column;

  @media ${(props) => props.theme.MediaQueries.l.query} {
    padding: 64px 15px 0 0px;
  }
`;

const Title = styled.h1`
  color: ${(props) => props.theme.Colors.HeaderText};
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  font-weight: 700;
  font-size: 20px;
  padding: 0 10px 30px 0px;
  text-align: center;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    text-align: unset;
    font-size: 26px;
    padding-left: 30px;
  }
`;

const CardContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(170px, 1fr));
  grid-gap: 20px;
  margin: 0 auto;
  justify-items: center;
  align-items: center;

  @media ${(props) => props.theme.MediaQueries.m.query} {
    margin: 0;
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    margin: 0;
  }
`;

const Wrapper = styled.div`
  width: 100%;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    padding-top: ${(props) => (props.events ? "7px" : "30px")};
  }

  &.active-content {
    display: block;
    color: black;
  }
  &.content {
    background: white;
    width: 100%;
    height: 100%;
    display: none;
  }
`;

const Content = styled.section`
  display: flex;
  flex-direction: column;
`;
const Heading = styled.h1`
  margin: 40px 0 10px 0;
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  color: ${(props) => props.theme.Colors.HeaderText};
  font-weight: 700;
  font-size: 20px;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    font-size: 26px;
  }
`;

const PhotoGallery = styled.div`
  -webkit-column-count: 2;
  -moz-column-count: 2;
  column-count: 2;
  -webkit-column-width: 33%;
  -moz-column-width: 33%;
  column-width: 200px;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    -webkit-column-count: 3;
    -moz-column-count: 3;
    column-count: 3;
    -webkit-column-width: 33%;
    -moz-column-width: 33%;
  }
`;
const Images = styled.img`
  width: 100%;
  border-radius: 10px;
  margin: 10px 10px 5px 0;
`;

const Photos = styled.div`
  -webkit-transition: all 350ms ease;
  transition: all 350ms ease;
  cursor: pointer;
`;

const Load = styled.div`
  height: 42px;
  background: ${(props) => props.theme.Colors.LoadBg};
  border-radius: 12px;
  margin: 20px;
  cursor: pointer;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    height: 53px;
  }
`;

const Text = styled.h1`
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  font-style: normal;
  font-weight: 500;
  font-size: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  letter-spacing: 0.15px;
  color: ${(props) => props.theme.Colors.Load};
  height: 42px;

  @media ${(props) => props.theme.MediaQueries.m.query} {
    font-size: 18px;
    height: 53px;
  }
`;

const Sticky = styled.div`
  top: 0px;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    position: sticky;
    top: 76px;
  }
  &.active {
    position: unset;
  }
`;

const EditButton = styled.button`
  cursor: pointer;
  width: 100%;
  height: 40px;
  text-align: center;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 10px;
  border: 1.5px solid;
  font-size: 20px;
  font-weight: 700;
  color: #4198ff;  
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  background-color: ${(props) => props.theme.Colors.PageBg};
  border-color: ${(props) => props.theme.Colors.PlaceholderBorder};
  @media ${(props) => props.theme.MediaQueries.m.query} {
    height: 50px;
  }
`;

const Align = styled.div`
  width: 300px;
  display: flex;
  justify-content: center;
  margin: 20px auto;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    margin: 50px auto;
  }
`;

const AboutContainer = styled.div`
  background: ${(props) => props.theme.Colors.PageBg};
  border-radius: 20px;
  border: 1px solid ${(props) => props.theme.Colors.PlaceholderBorder};
  padding: 20px;
`;

const AboutHeading = styled.h1`
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  font-size: 20px;
  color: ${(props) => props.theme.Colors.HeaderText};

  @media ${(props) => props.theme.MediaQueries.m.query} {
    font-size: 26px;
  }
`;

const AboutText = styled.p`
  font-family: ${(props) => props.theme.Fonts.Inter};
  font-size: 14px;
  line-height: 20px;
  color: ${(props) => props.theme.Colors.BodyText};

  @media ${(props) => props.theme.MediaQueries.m.query} {
    font-size: 16px;
    line-height: 26px;
  }
  & p {
    & span {
      color: ${(props) => props.theme.Colors.BodyText} !important;
    }
  }
`;

const Filter = styled.div`
  /* padding: 0 10px; */
  width: 300px;
  margin: 0 auto;
  /* @media ${(props) => props.theme.MediaQueries.l.query} { */
  border: 1.5px solid ${(props) => props.theme.Colors.PlaceholderBorder};
  display: flex;
  flex-direction: column;
  justify-content: space-evenly;
  padding: 25px;
  height: 130px;

  /* margin: 0 auto; */
  /* width: 350px; */
  border-radius: 28px;
  /* margin-left: 20px; */
  /* } */
`;

const Year = styled.h1`
  color: ${(props) => props.theme.Colors.HeaderText};
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  font-weight: 700;
  font-size: 20px;
  margin-bottom: 16px;
`;

const Form = styled.form`
  margin-bottom: 10px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  @media ${(props) => props.theme.MediaQueries.l.query} {
    flex-direction: row;
  }
`;
const Select = styled.select`
  width: 200px;
  height: 50px;
  border: 0.7px solid ${(props) => props.theme.Colors.PlaceholderBorder};
  box-sizing: border-box;
  border-radius: 10px;
  margin-right: 22px;
  font-size: 16px;
  padding-left: 10px;
  color: ${(props) => props.theme.Colors.PlaceholderText};
  background-color: ${(props) => props.theme.Colors.PlaceholderBg};
  @media ${(props) => props.theme.MediaQueries.m.query} {
    width: 600px;
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    width: 250px;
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

const Empty = styled.div`
  @media ${(props) => props.theme.MediaQueries.l.query} {
    min-width: 590px;
  }
  @media ${(props) => props.theme.MediaQueries.xl.query} {
    min-width: 800px;
  }
`;

const EmptyImg = styled.div`
  width: 200px;
  margin: 0 auto;
  display: flex;
  justify-content: center;
  @media ${(props) => props.theme.MediaQueries.l.query} {
    width: 300px;
  }
`;

const EmptyMsg = styled.p`
  text-align: center;
  font-family: ${(props) => props.theme.Fonts.Inter};
  font-size: 14px;
  color: ${(props) => props.theme.Colors.LabelText};
`;

const NoAbout = styled.p`
  font-family: ${(props) => props.theme.Fonts.Inter};
  font-size: 14px;
  line-height: 20px;
  color: ${(props) => props.theme.Colors.BodyText};
  @media ${(props) => props.theme.MediaQueries.m.query} {
    font-size: 16px;
    line-height: 26px;
  }
`;

const EachTeam = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const userSlug = useSelector((state) => state.user.slug);
  let limit = 6;

  const [toggleState, setToggleState] = useState(1);
  const [team, setTeam] = useState({
    createdBy: {
      name: "",
    },
    socialProfile: {
      instagram: "",
      facebook: "",
      linkedin: "",
    },
  });
  const [currentMembers, setCurrentMembers] = useState([]);
  const [counter, setCounter] = useState(0);
  const [count, setCount] = useState(0);
  const [gallery, setGallery] = useState([]);
  const [year, setYear] = useState("2023-24");
  const [tempYear, setTempYear] = useState("2023-24");
  const [noOfElements, setNoOfElements] = useState(6);
  const [model, setModel] = useState(false);
  const [image, setImage] = useState("");
  const [teamMember, setTeamMember] = useState([]);
  const [loading, setLoading] = useState(false);
  const [recentEvent, setRecentEvent] = useState([]);
  const [upcomingEvent, setUpcomingEvent] = useState([]);
  const [totalPages, setTotalPages] = useState(0);
  const [page, setPage] = useState(1);

  const pageChange = (pageNo) => {
    setPage(pageNo);
  };

  useEffect(() => {
    setLoading(true);
    getTeam(slug, year, page, limit)
      .then((result) => {
        document.title = `Team | ${result.data.data.team.createdBy.name}`;
        setTeam(result.data.data.team);
        setCurrentMembers(result.data.data.currentTeamMembers);
        if (counter === 0) {
          setYear(result.data.data.team.currentYear);
          setCounter(1);
        }
        setCount(result.data.data.totalMember);
        setGallery(result.data.data.team.gallery);
        setTeamMember(result.data.data.team.teamMember);
        setUpcomingEvent(result.data.data.upcomingEvents);
        setRecentEvent(result.data.data.recentEvents);
        setTotalPages(result.data.data.totalPage);
        setLoading(false);
      })
      .catch((err) => {
        toast.warn(err.response.data.message);
        setLoading(false);
      });
  }, [slug, year, page, limit]);

  return (
    <>
      {loading && <Loader />}
      {model && <ImagePopup setModel={setModel} Image={image} />}
      <MainWrapper>
        <LeftSection>
          <Sticky className={toggleState === 0 ? "active" : null}>
            <TeamCard team={team} count={count} teamMember={currentMembers} setImage={setImage} setModel={setModel} />
            <Wrapper
              className={toggleState === 2 ? "active-content" : "content"}
            >
              <Filter>
                <Year>Select Year</Year>
                <Form>
                  <Select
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
                  </Select>
                  <Button type="button" onClick={() => setYear(tempYear)}>
                    Go
                  </Button>
                </Form>
              </Filter>
            </Wrapper>

            {userSlug === slug && (
              <Align>
                <EditButton
                  onClick={() => {
                    navigate(`${ROUTES.EDITTEAMPROFILE.split(":")[0]}${slug}`, {
                      replace: false,
                    });
                  }}
                >
                  Edit Profile
                </EditButton>
              </Align>
            )}
          </Sticky>
        </LeftSection>

        <RightSection>
          <Tabs>
            <Tab
              className={toggleState === 1 ? "tabs active-tabs" : "tabs"}
              onClick={() => setToggleState(1)}
            >
              {" "}
              Overview
            </Tab>
            <Tab
              className={toggleState === 2 ? "tabs active-tabs" : "tabs"}
              onClick={() => setToggleState(2)}
            >
              Our Team
            </Tab>
            <Tab
              className={toggleState === 3 ? "tabs active-tabs" : "tabs"}
              onClick={() => setToggleState(3)}
            >
              Events
            </Tab>
          </Tabs>
          <Content>
            <Wrapper
              className={toggleState === 1 ? "active-content" : "content"}
            >
              <AboutContainer>
                <AboutHeading>About us</AboutHeading>
                {team.body &&
                DOMPurify.sanitize(team.body) !== "<p><br></p>" ? (
                  <AboutText
                    dangerouslySetInnerHTML={{
                      __html: DOMPurify.sanitize(team.body),
                    }}
                  />
                ) : (
                  <NoAbout>No description added yet</NoAbout>
                )}
              </AboutContainer>
              <Heading>Gallery</Heading>

              {gallery.length !== 0 ? (
                <>
                  <PhotoGallery>
                    {gallery.slice(0, noOfElements).map((item, index) => {
                      return (
                        <Photos
                          key={index}
                          onClick={() => {
                            setImage(item);
                            setModel(true);
                          }}
                        >
                          <Images src={item} />
                        </Photos>
                      );
                    })}
                  </PhotoGallery>

                  {gallery.length > noOfElements && (
                    <Load onClick={() => setNoOfElements(noOfElements + 6)}>
                      <Text> Load more photos</Text>
                    </Load>
                  )}
                </>
              ) : (
                <Empty>
                  <EmptyImg>
                    <img src={empty} alt="Empty"></img>
                  </EmptyImg>
                  <EmptyMsg>No Photos Uploaded</EmptyMsg>
                </Empty>
              )}
            </Wrapper>

            <Wrapper
              className={toggleState === 2 ? "active-content" : "content"}
            >
              <Title>Team {year}</Title>
              {teamMember.length !== 0 ? (
                <CardContainer>
                  {teamMember.map((cards, index) => (
                    <ProfileCard
                      Name={cards.member.name}
                      RoleName={cards}
                      ProfileImage={cards.member}
                      SocialProfiles={cards.member.role.socialProfile}
                      isGstian
                      studentTeam
                      email={cards.member.email}
                      key={index}
                      slug={cards.member.role.slug}
                    />
                  ))}
                </CardContainer>
              ) : (
                <Empty>
                  <EmptyImg>
                    <img src={empty} alt="Empty"></img>
                  </EmptyImg>
                  <EmptyMsg>Nothing to see here</EmptyMsg>
                </Empty>
              )}

              {/* <Pagination
                pageChange={pageChange}
                totalPages={totalPages}
                page={page}
              /> */}
            </Wrapper>

            <Wrapper
              className={toggleState === 3 ? "active-content" : "content"}
              events
            >
              <EventsComponent
                upcomingEvent={upcomingEvent}
                recentEvent={recentEvent}
                totalPages={totalPages}
                pageChange={pageChange}
                page={page}
              />
            </Wrapper>
          </Content>
        </RightSection>
      </MainWrapper>
    </>
  );
};

export default EachTeam;
