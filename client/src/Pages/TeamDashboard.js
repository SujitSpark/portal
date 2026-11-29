import React, { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import styled from "styled-components";
import DashboardImg from "../Images/DashboardImg.png";
// import MemberPhoto from "../Images/CommonComponents/img (32).jpg";
import empty from "../Images/CommonComponents/Empty.svg";
import * as ROUTES from "../Constants/routes";
import { getDashboard } from "./../Services/dashboard";
import Loader from "./../Components/CommonComponents/Loader";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import DOMPurify from "dompurify";

const Container = styled.main`
  margin: 0 auto;
  max-width: 300px;
  @media ${(props) => props.theme.MediaQueries.s.query} {
    max-width: 500px;
  }
  @media ${(props) => props.theme.MediaQueries.m.query} {
    max-width: 760px;
    padding-left: 15px;
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    max-width: 992px;
    padding-top: 100px;
    padding-left: 73px;
  }
  @media ${(props) => props.theme.MediaQueries.xxl.query} {
    max-width: 1400px;
  }
`;

const Head = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #06141c;
  border-radius: 20px;
  box-shadow: 0px 42px 193px rgba(0, 0, 0, 0.06),
    0px 17.1113px 34.9987px rgba(0, 0, 0, 0.0279534),
    0px 9.4682px 3.4133px rgba(0, 0, 0, 0.00917414);
  width: 300px;
  margin: 20px auto 10px auto;
  @media ${(props) => props.theme.MediaQueries.l.query} {
    width: 620px;
    height: 130px;
    margin-bottom: 30px;
    justify-content: center;
    padding-left: 20px;
  }
  @media ${(props) => props.theme.MediaQueries.xxl.query} {
    margin-bottom: 0px;
    margin-right: 25px;
    margin: 0;
  }
`;

const Heading = styled.h1`
  font-family: ${(props) => props.theme.Fonts.Poppins};
  font-weight: 600;
  font-size: ${(props) => (props.head ? "20px" : "18px")};
  margin-bottom: ${(props) => (props.head || props.subhead ? "0px" : "20px")};
  color: ${(props) => (props.head ? "#BDE7FF" : props.theme.Colors.HeaderText)};
  padding-left: ${(props) => (props.unset ? "0px" : "10px")};
`;

const Img = styled.img`
  height: 85px;
  @media ${(props) => props.theme.MediaQueries.l.query} {
    height: 100px;
  }
`;

const CardWrapper = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    justify-content: center;
    margin: 0 auto;
    gap: 20px;
  }
`;

const Card = styled.div`
  margin-top: 10px;
  width: 145px;
  height: 100px;
  padding: 15px 0;
  background: ${(props) => props.theme.Colors.NavbarSideNavBg};
  border-radius: 20px;
  box-shadow: 0px 42px 193px rgba(0, 0, 0, 0.06),
    0px 17.1113px 34.9987px rgba(0, 0, 0, 0.0279534),
    0px 9.4682px 3.4133px rgba(0, 0, 0, 0.00917414);
  @media ${(props) => props.theme.MediaQueries.l.query} {
    width: 200px;
    height: 130px;
    margin-top: 0;
  }
`;

const Num = styled.p`
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  margin: 0;
  font-weight: bold;
  font-size: 40px;
  text-align: center;
  color: ${(props) =>
    props.events
      ? "#FF6779"
      : props.blogs
      ? "#FFC267"
      : props.announcements
      ? "#8567FF"
      : "#4198FF"};
  @media ${(props) => props.theme.MediaQueries.l.query} {
    font-size: 46px;
    padding-top: 0px;
  }
`;

const Text = styled.p`
  font-family: ${(props) => props.theme.Fonts.Inter};
  font-weight: 600;
  font-size: 11px;
  text-align: center;
  margin: 0;
  color: ${(props) => props.theme.Colors.LabelText};

  @media ${(props) => props.theme.MediaQueries.l.query} {
    font-size: 14px;
    margin-top: 10px;
  }
`;

const EventsContainer = styled.div`
  margin-top: 30px;
`;

const FlexDiv = styled.div`
  display: flex;
  align-items: ${(props) => (props.center ? "center" : null)};
  justify-content: ${(props) =>
    props.justify
      ? "center"
      : props.between
      ? "space-between"
      : props.start
      ? "flex-start"
      : null};
  margin: ${(props) => (props.top ? "15px 0 0px" : null)};
  align-items: center;
  cursor: ${(props) => (props.pointer ? "pointer" : null)};
`;

const ImageContainer = styled.div`
  display: flex;
  /* width: 230px; */
  overflow: hidden;
  /* @media ${(props) => props.theme.MediaQueries.m.query} {
    width: 620px;
  } */
  /* @media ${(props) => props.theme.MediaQueries.l.query} {
    width: 1300px;
  } */
  /* @media ${(props) => props.theme.MediaQueries.xxl.query} {
    width: 91.46%;
  } */
`;

const Holder = styled.div`
  cursor: pointer;
  position: relative;
  @media ${(props) => props.theme.MediaQueries.l.query} {
    &.holder .ImgDiv {
      display: none;
      top: 100%;
      position: absolute;
      z-index: 1;
    }
    &.holder:hover .ImgDiv {
      display: block;
      position: absolute;
      top: 0;
    }
    &.holder:hover .image {
      opacity: 0.4;
      transition: 0.2s;
    }
  }
`;

const Image = styled.img`
  width: 110px;
  height: 110px;
  border-radius: 20px;
  margin-right: 8px;
  object-fit: cover;
  &.image3 {
    display: none;
  }
  &.image4 {
    display: none;
  }
  @media ${(props) => props.theme.MediaQueries.m.query} {
    width: 200px;
    height: 200px;
    &.image3 {
      display: block;
    }
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    width: 270px;
    height: 270px;
    margin-right: 15px;
  }
  @media ${(props) => props.theme.MediaQueries.xxl.query} {
    width: 280px;
    height: 280px;
    &.image4 {
      display: block;
    }
  }
`;

const ImageDiv = styled.div`
  display: none;
  &.ImgDiv > * {
    transform: translateY(280px);
    transition: transform 0.25s;
  }
  &.ImgDiv:hover > * {
    transform: translateY(40px);
    transition: transform 0.25s;
  }
  @media ${(props) => props.theme.MediaQueries.m.query} {
    padding: 70px 20px 15px 20px;
    border-radius: 20px;
    margin-right: 8px;
    width: 200px;
    height: 200px;
    /* background: ${(props) => props.theme.Colors.PageBg}; */
    box-shadow: 0px 42px 193px rgba(0, 0, 0, 0.06),
      0px 17.1113px 34.9987px rgba(0, 0, 0, 0.0279534),
      0px 9.4682px 3.4133px rgba(0, 0, 0, 0.00917414);
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    display: block;
    width: 270px;
    height: 270px;
    margin-right: 15px;
  }
  @media ${(props) => props.theme.MediaQueries.xxl.query} {
    width: 280px;
    height: 280px;
  }
`;

const Div = styled.div`
  margin: auto 0 auto 16px;
  @media ${(props) => props.theme.MediaQueries.xxl.query} {
    /* width: 100px; */
    margin-left: 0px;
  }
`;

const More = styled.p`
  font-family: ${(props) => props.theme.Fonts.Inter};
  font-weight: 600;
  font-size: 10px;
  text-align: center;
  color: #4198ff;
  @media ${(props) => props.theme.MediaQueries.l.query} {
    width: 67px;
    font-size: 13px;
  }
`;

const DivContainer = styled.div`
  border-radius: 20px;
  border: 1px solid ${(props) => props.theme.Colors.PlaceholderBorder};
  margin-top: ${(props) => (props.forms ? "10px" : "40px")};
  padding: 20px;
  overflow-y: auto;
  height: ${(props) => (props.height ? "auto" : "355px")};
  box-shadow: 0px 42px 193px rgba(0, 0, 0, 0.06),
    0px 17.1113px 34.9987px rgba(0, 0, 0, 0.0279534),
    0px 9.4682px 3.4133px rgba(0, 0, 0, 0.00917414);
  @media ${(props) => props.theme.MediaQueries.m.query} {
    width: ${(props) =>
      props.announce ? "400px" : props.forms ? "300px" : "300px"};
    margin-right: 15px;
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    width: ${(props) =>
      props.announce ? "500px" : props.forms ? "400px" : "350px"};
  }
  @media ${(props) => props.theme.MediaQueries.xxl.query} {
    width: ${(props) =>
      props.announce ? "900px" : props.forms ? "440px" : "350px"};
  }
`;

const Content = styled.div`
  /* width: 220px; */
  @media ${(props) => props.theme.MediaQueries.m.query} {
    width: unset;
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    /* padding-bottom: 40px; */
  }
`;

const Title = styled.h1`
  font-family: ${(props) => props.theme.Fonts.Inter};
  font-weight: bold;
  font-size: 16px;
  color: ${(props) => props.theme.Colors.HeaderText};
`;

const Body = styled.div`
  font-family: ${(props) => props.theme.Fonts.Inter};
  width: 260px;
  height: 40px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-weight: 500;
  font-size: 14px;
  line-height: 20px;
  color: ${(props) => props.theme.Colors.BodyText};
  margin: 0;
  @media ${(props) => props.theme.MediaQueries.s.query} {
    width: 460px;
  }
  @media ${(props) => props.theme.MediaQueries.m.query} {
    width: 350px;
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    width: 450px;
  }
  @media ${(props) => props.theme.MediaQueries.xxl.query} {
    width: 850px;
  }
`;

const Time = styled.div`
  font-family: ${(props) => props.theme.Fonts.Inter};
  font-weight: 500;
  font-size: 12px;
  margin: 0;
  /* width: 100px; */
  /* margin: 10px 0; */
  /* text-align: right; */
  color: ${(props) => props.theme.Colors.LabelText};
  @media ${(props) => props.theme.MediaQueries.l.query} {
    /* width: 80px; */
    /* margin: 16px 0; */
  }
`;

const Photo = styled.img`
  width: 60px;
  height: 60px;
  object-fit: cover;
  border-radius: 7px;
  margin-right: 10px;
`;

const Name = styled.h1`
  font-family: ${(props) => props.theme.Fonts.Inter};
  font-weight: 600;
  font-size: 14px;
  color: ${(props) => props.theme.Colors.HeaderText};
  @media ${(props) => props.theme.MediaQueries.l.query} {
    font-size: 16px;
  }
`;

const DateDiv = styled.p`
  font-family: ${(props) => props.theme.Fonts.Inter};
  font-weight: 500;
  font-size: 12px;
  margin-bottom: 4px;
  margin-top: 8px;
  color: ${(props) => props.theme.Colors.LabelText};
`;

const Arrow = styled.div`
  & box-icon {
    width: 30px;
    height: 30px;
    fill: ${(props) => props.theme.Colors.LabelText};
    margin-left: 15px;
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    /* margin-left: 30px; */
  }
`;

// const Deadline = styled.p`
//   font-family: ${(props) => props.theme.Fonts.Inter};
//   font-weight: 500;
//   font-size: 14px;
//   color: ${(props) => props.theme.Colors.BodyText};
// `;

// const Forms = styled.div`
//   margin-top: 40px;
// `;

// const Number = styled.p`
//   font-family: ${(props) => props.theme.Fonts.Poppins};
//   font-weight: 600;
//   font-size: 16px;
//   margin-right: 10px;
//   margin-bottom: 0;
//   color: #00c013;
//   margin-top: 4px;
// `;

// const TeamPhoto = styled.img`
//   width: 45px;
//   height: 45px;
//   border: 7px solid;
//   border-color: ${(props) => props.theme.Colors.PageBg};
//   border-radius: 50%;
//   margin-left: -16px;
//   margin-top: 8px;
// `;

// const Button = styled.button`
//   cursor: pointer;
//   background: ${(props) => props.theme.Colors.YellowBtn};
//   border-radius: 100px;
//   font-family: ${(props) => props.theme.Fonts.Inter};
//   font-size: 11px;
//   border: 0;
//   padding: 10px 60px;
//   color: #ffffff;
//   &:hover {
//     background: ${(props) => props.theme.Colors.YellowBtnHover};
//   }
//   @media ${(props) => props.theme.MediaQueries.l.query} {
//     font-size: 13px;
//   }
// `;

// const Btn = styled.div`
//   text-align: center;
//   margin: 10px 0 0 0;
//   @media ${(props) => props.theme.MediaQueries.l.query} {
//   }
// `;

const Wrap = styled.div`
  @media ${(props) => props.theme.MediaQueries.m.query} {
    display: flex;
    justify-content: space-between;
    flex-wrap: wrap;
  }
`;

const CardTitle = styled.h1`
  font-family: ${(props) => props.theme.Fonts.Inter};
  font-style: normal;
  font-weight: bold;
  font-size: 22px;
  color: ${(props) => props.theme.Colors.HeaderText};
`;

// const CardBody = styled.p`
//   font-family: ${(props) => props.theme.Fonts.Inter};
//   font-style: normal;
//   font-weight: 500;
//   font-size: 13px;
//   color: ${(props) => props.theme.Colors.HeaderText};
//   margin-top: 20px;
//   overflow: hidden;
//   text-overflow: ellipsis;
//   line-height: 16px;
//   max-height: 80px;
// `;

const CardDate = styled.p`
  font-family: ${(props) => props.theme.Fonts.Inter};
  font-style: normal;
  font-weight: 500;
  font-size: 12px;
  color: ${(props) => props.theme.Colors.HeaderText};
  /* padding-top: 10px; */
`;

const Empty = styled.div`
  /* @media ${(props) => props.theme.MediaQueries.l.query} {
    max-width: 590px;
  }
  @media ${(props) => props.theme.MediaQueries.xl.query} {
    min-width: 800px;
  } */
  padding-top: 20px;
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

const TeamDashboard = () => {
  const navigate = useNavigate();
  const [response, setResponse] = useState([]);
  const [announcement, setAnnouncement] = useState([]);
  const [upcomingEvents, setUpcomingEvents] = useState([]);
  const [recentEvents, setRecentEvents] = useState([]);
  // const [team, setTeam] = useState([]);
  const [loading, setLoading] = useState(false);

  const user = useSelector((state) => state.user);

  const [width, setWidth] = useState(
    window.innerWidth < 578
      ? 2
      : window.innerWidth < 768
      ? 3
      : window.innerWidth < 1400
      ? 3
      : 4
  );

  let displayDate;
  let currentDate = new Date();

  const valueCrossed = (name, value) => {
    if (value === name) {
      return false;
    } else {
      return true;
    }
  };

  useEffect(() => {
    setLoading(true);
    getDashboard()
      .then((result) => {
        document.title = `Dashboard | ${user.name}`;
        setResponse(result.data.data);
        setRecentEvents(result.data.data.recentEvent);
        setUpcomingEvents(result.data.data.upcomingEvent);
        setAnnouncement(result.data.data.announcement);
        // setTeam(result.data.data.team.teamMember);
        setLoading(false);
      })
      .catch((err) => {
        setLoading(false);
        toast.warn(err.response.data.message);
      });
  }, []);

  window.onresize = (e) => {
    if (e.target.innerWidth < 576) {
      setWidth(2);
    } else if (e.target.innerWidth < 768) {
      setWidth(3);
    } else if (e.target.innerWidth < 1400) {
      setWidth(3);
    } else {
      setWidth(4);
    }
  };

  return (
    <>
      {loading && <Loader />}
      <Container>
        <Wrap>
          <Head>
            <Heading head>Hey, {user.name} of SIES GST!</Heading>
            <Img src={DashboardImg}></Img>
          </Head>
          <CardWrapper>
            {/* <Card className="cardone">
              <Num>2</Num>
              <Text>Forms Active</Text>
             </Card> */}
            {/* Todo: Not a feature */}
            <Card className="cardtwo">
              <Num events>{response.totalEvent}</Num>
              <Text>Total Events</Text>
            </Card>
            <Card>
              <Num blogs>{response.totalBlog}</Num>
              <Text>Total Blogs</Text>
            </Card>
            <Card>
              <Num announcements>{response.totalAnnouncement}</Num>
              <Text>Total Announcements</Text>
            </Card>
          </CardWrapper>
        </Wrap>
        <EventsContainer>
          <FlexDiv>
            <Heading>Recent Events</Heading>
          </FlexDiv>
          {recentEvents.length !== 0 ? (
            <FlexDiv start>
              <ImageContainer>
                {recentEvents.slice(0, width).map((recentEvents, index) => (
                  <Holder
                    onClick={() =>
                      navigate(
                        `${ROUTES.EACHEVENT.split(":")[0]}${recentEvents.slug}`,
                        {
                          replace: false,
                        }
                      )
                    }
                    className="holder"
                    key={index}
                  >
                    <ImageDiv className="ImgDiv">
                      <CardTitle>{recentEvents.name}</CardTitle>
                      <CardDate>
                        {new Date(
                          recentEvents.eventDates.startDate
                        ).toDateString()}
                      </CardDate>
                    </ImageDiv>
                    <Image src={recentEvents.image} className="image"></Image>
                  </Holder>
                ))}
              </ImageContainer>
              <Div>
                <Link to={ROUTES.MYEVENT}>
                  <More>View More</More>
                </Link>
              </Div>
            </FlexDiv>
          ) : (
            <Empty>
              <EmptyImg>
                <img src={empty} alt="Empty"></img>
              </EmptyImg>
              <EmptyMsg>No Recent Events</EmptyMsg>
            </Empty>
          )}
        </EventsContainer>
        <Wrap>
          <DivContainer announce>
            <FlexDiv between>
              <Heading unset subhead>Our Latest Announcements</Heading>
              {announcement.length !== 0 ? (
                <Div>
                  <Link to={ROUTES.MYANNOUNCEMENT}>
                    <More>View More</More>
                  </Link>
                </Div>
              ) : (
                <></>
              )}
            </FlexDiv>
            {announcement.length !== 0 ? (
              <>
                {announcement.slice(0, 5).map((announcement, index) => {
                  let year = new Date(announcement.createdAt).getFullYear();
                  let month = parseInt(announcement.createdAt.slice(5, 7));
                  let date = new Date(announcement.createdAt).getDate();
                  let hours = new Date(announcement.createdAt).getHours();
                  let minutes = new Date(announcement.createdAt).getMinutes();
               
                  valueCrossed(month, currentDate.getMonth()+1)
                    ? (displayDate =
                       new Date(announcement.createdAt).toDateString().slice(4, 7) + " " + date + " " + year)
                    : valueCrossed(date, currentDate.getDate())
                    ? (displayDate = currentDate.getDate() - date + "d ago")
                    : valueCrossed(hours, currentDate.getHours())
                    ? (displayDate = currentDate.getHours() - hours + "h ago")
                    : valueCrossed(minutes, currentDate.getMinutes())
                    ? (displayDate = currentDate.getMinutes() - minutes + "m ago")
                    : (displayDate = "just now");
                  return (
                    <FlexDiv top between key={index}>
                      <Content>
                        <FlexDiv between>
                          <Title>{announcement.title}</Title>
                          <Time>{displayDate}</Time>
                        </FlexDiv>
                        <Body
                          dangerouslySetInnerHTML={{
                            __html: DOMPurify.sanitize(announcement.body),
                          }}
                        />
                      </Content>
                    </FlexDiv>
                  );
                })}
              </>
            ) : (
              <Empty>
                <EmptyImg>
                  <img src={empty} alt="Empty"></img>
                </EmptyImg>
                <EmptyMsg>No Announcements Yet</EmptyMsg>
              </Empty>
            )}
          </DivContainer>

          <DivContainer height>
            <FlexDiv between>
              <Heading unset subhead>Upcoming Events</Heading>
              {upcomingEvents.length !== 0 ? (
                <Div>
                  <Link to={ROUTES.MYEVENT}>
                    <More>View More</More>
                  </Link>
                </Div>
              ) : (
                <></>
              )}
            </FlexDiv>
            {upcomingEvents.length !== 0 ? (
              <>
                {upcomingEvents.slice(0, 5).map((upcomingEvents, index) => (
                  <>
                    <FlexDiv
                      pointer
                      onClick={() =>
                        navigate(
                          `${ROUTES.EACHEVENT.split(":")[0]}${
                            upcomingEvents.slug
                          }`,
                          {
                            replace: false,
                          }
                        )
                      }
                      between
                    >
                      <FlexDiv center top key={index}>
                        <div>
                          <Photo src={upcomingEvents.image}></Photo>
                        </div>
                        <div>
                          <Name>{upcomingEvents.name} </Name>
                          <DateDiv>
                            {new Date(
                              upcomingEvents.eventDates.startDate
                            ).toDateString()}
                          </DateDiv>
                        </div>
                      </FlexDiv>

                      <Arrow>
                        <box-icon
                          onClick={() =>
                            navigate(`../events/${upcomingEvents.slug}`, {
                              replace: false,
                            })
                          }
                          name="chevron-right"
                        ></box-icon>
                      </Arrow>
                    </FlexDiv>
                  </>
                ))}
              </>
            ) : (
              <Empty>
                <EmptyImg>
                  <img src={empty} alt="Empty"></img>
                </EmptyImg>
                <EmptyMsg>No Upcoming Events</EmptyMsg>
              </Empty>
            )}
          </DivContainer>
        </Wrap>
        <Wrap>
          {/* <Forms>
            <FlexDiv>
              <Heading space>Active Forms</Heading>
            </FlexDiv>
            <Wrap>
              <DivContainer forms>
                <Name>Tech Connect Session feedback form </Name>
                <Deadline>Form closes in 2 days</Deadline>
                <FlexDiv center>
                  <Number>94</Number>
                  <DateDiv>Total Responses</DateDiv>
                </FlexDiv>
              </DivContainer>
              <DivContainer forms>
                <Name>Tech Connect Session feedback form </Name>
                <Deadline>Form closes in 2 days</Deadline>
                <FlexDiv center>
                  <Number>94</Number>
                  <DateDiv>Total Responses</DateDiv>
                </FlexDiv>
              </DivContainer>
            </Wrap>
          </Forms>
          <DivContainer height>
            <FlexDiv>
              <Heading unset space>
                Our Team
              </Heading>
            </FlexDiv>
            <FlexDiv justify center>
              <FlexDiv className="members">
                <TeamPhoto src={MemberPhoto} />
                <TeamPhoto src={MemberPhoto} />
                <TeamPhoto src={MemberPhoto} />
                <TeamPhoto src={MemberPhoto} />
                <TeamPhoto src={MemberPhoto} />
              </FlexDiv>
              <DateDiv>+20 members</DateDiv>
            </FlexDiv>
            <Btn>
              <Button>ADD MEMBER</Button>
            </Btn>
          </DivContainer> */}
        </Wrap>
      </Container>
    </>
  );
};

export default TeamDashboard;
