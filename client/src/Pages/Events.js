import React, { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import styled from "styled-components";
import Loader from "../Components/CommonComponents/Loader";
import EventsComponent from "../Components/CommonComponents/EventsComponent";
import Emoji from "../Images/Emoji.svg";
import Carousel1 from "../Images/TML2025 - 1.jpg";
import Carousel2 from "../Images/TML2025 - 2.jpg";
import Carousel3 from "../Images/TML2025 - 3.jpg";
import Carousel4 from "../Images/TML2025 - 4.jpg";
import Carousel5 from "../Images/TML2025 - 5.jpg";
import Carousel6 from "../Images/TML2025 - 6.jpg";
import Carousel7 from "../Images/TML2025 - 7.jpg";
import Carousel from "react-elastic-carousel";
// import { getEvent } from "../Services/event";
// import Loader from "../Components/CommonComponents/Loader";
import { getEvent } from "./../Services/event";
import { toast } from "react-toastify";
import AcademicCalendar from "./AcademicCalendar";

const Container = styled.main`
  margin-top: 20px;
  padding-bottom: 30px;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    margin-top: 40px;
    max-width: unset;
    padding-left: 10px;
    padding-right: 10px;
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    padding-left: 58px;
    max-width: 1400px;
  }
`;

const Heading = styled.div`
  margin-left: 24px;
  @media ${(props) => props.theme.MediaQueries.l.query} {
    margin-left: 40px;
    margin-top: 20px;
  }
`;

const Title = styled.h1`
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  font-weight: 700;
  font-size: 22px;
  color: ${(props) => props.theme.Colors.Title};
  @media ${(props) => props.theme.MediaQueries.l.query} {
    font-size: 36px;
  }
`;

const SubTitle = styled.h2`
  font-family: ${(props) => props.theme.Fonts.Inter};
  padding-top: 6.4px;
  font-weight: 500;
  font-size: 15px;

  color: ${(props) => props.theme.Colors.SubTitle};
  @media ${(props) => props.theme.MediaQueries.l.query} {
    font-size: 18px;
  }
`;

const Image = styled.img`
  border-radius: 33px;
  height: 222px;
  object-fit: cover;
  width: 100%;
  /* mask-image: linear-gradient(rgba(0, 0, 0, 0.8) 0%, rgba(0, 0, 0, 0.8) 99%); */
  background: linear-gradient(180deg, rgba(0, 0, 0, 0) 10.94%, #000000 100%);
  @media ${(props) => props.theme.MediaQueries.l.query} {
    height: 310px;
  }
`;

const ImageContainer = styled.div`
  width: 100%;
`;

const Slider = styled.div`
  margin-top: 24px;
  margin: 24px 5px 0 5px;
  .rec-arrow {
    display: none;
  }
  .rec-pagination {
  }
  .rec-dot {
    width: 6px;
    height: 6px;
    background-color: ${(props) => props.theme.Colors.BellIcon};
    border: 0;
    box-shadow: unset;
    margin: 3px;
  }
  .rec-dot_active {
    background-color: ${(props) => props.theme.Colors.Load};
  }
  .rec-slider-container {
    border-radius: 33px;
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    margin: 24px 10px 0 10px;
  }
`;

const ImageContent = styled.p`
  position: absolute;
  color: white;
  bottom: 10px;
  padding-left: 20px;
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  font-weight: 700;
  font-size: 18px;
  color: ${(props) => props.theme.Colors.ImageText};
  @media ${(props) => props.theme.MediaQueries.l.query} {
    font-size: 26px;
    bottom: 2px;
    padding-left: 25px;
  }
`;

const MainWrapper = styled.main`
  margin: 60px 20px 10px;
  padding: 0;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    max-width: 740px;
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    max-width: 900px;
  }
  @media ${(props) => props.theme.MediaQueries.xl.query} {
    max-width: 1100px;
  }
  @media ${(props) => props.theme.MediaQueries.xxl.query} {
    max-width: 1400px;
  }
`;

const Tabs = styled.div`
  display: flex;
  justify-content: start;
  gap: 10px;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    justify-content: start;
  }
`;

const Tab = styled.div`
  font-weight: 700;
  font-size: 20px;
  margin: 0 5px;
  border: none;
  background: ${(props) => props.theme.Colors.PageBg};
  color: ${(props) => props.theme.Colors.BlogAuthor};
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  &:hover {
    color: ${(props) => props.theme.Colors.GithubBg};
  }
  &.active-tabs {
    color: ${(props) => props.theme.Colors.GithubBg};
  }
  @media ${(props) => props.theme.MediaQueries.m.query} {
    padding: 10px 20px 10px 0;
    width: fit-content;
    font-size: 26px;
    font-weight: 700;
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
    padding: 0 0 15px;
    cursor: pointer;
    box-sizing: content-box;
    position: relative;
    outline: none;
  }
  &.active-tabs::after {
    content: "";
    position: absolute;
    top: 25px;
    left: 50%;
    transform: translateX(-50%);
    width: 50px;
    height: 2px;
    //normal
    background: #83ccff;
    border: 1px solid #83ccff;
    border-radius: 18px;
    @media ${(props) => props.theme.MediaQueries.m.query} {
      top: 35px;
    }
  }
`;

const Wrapper = styled.div`
  width: 100%;
  padding-bottom: 30px;
  position: sticky;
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

const Events = () => {
  const carouselRef = React.useRef();
  const user = useSelector((state) => state.user);
  let resetTimeout;

  const [toggleState, setToggleState] = useState(1);

  const [loading, setLoading] = useState(false);
  const [recentEvent, setRecentEvent] = useState([]);
  const [upcomingEvent, setUpcomingEvent] = useState([]);
  const [totalPages, setTotalPages] = useState(0);
  const [page, setPage] = useState(1);
  const pageChange = (pageNo) => {
    setPage(pageNo);
  };
  let limit = 8;

  useEffect(() => {
    document.title = "Events";
    setLoading(true);
    getEvent(page, limit)
      .then((result) => {
        const eventData = result.data.data;
        setRecentEvent(eventData.recent);
        setUpcomingEvent(eventData.upcoming);
        setTotalPages(eventData.totalPage);
        setLoading(false);
      })
      .catch((err) => {
        toast.warn(err.response.data.message);
      });
    return () => {
      clearTimeout(resetTimeout);
    };
  }, [page, limit, resetTimeout]);

  return (
    <>
      {loading && <Loader />}
      <Container>
        <Heading>
          <Title>
            Hello {user.name} <img src={Emoji} alt="Emoji"></img>
          </Title>
          <SubTitle> Welcome to the SIES GST Portal.</SubTitle>
        </Heading>

        <Slider>
          <Carousel
            ref={carouselRef}
            enableAutoPlay={true}
            enableSwipe={true}
            enableMouseSwipe={true}
            preventDefaultTouchmoveEvent={true}
            onNextEnd={({ index }) => {
              if (index + 1 === 7) {
                resetTimeout = setTimeout(() => {
                  if (carouselRef.current) carouselRef.current.goTo(0);
                }, 1500);
              }
            }}
          >
            <ImageContainer>
              <Image src={Carousel1} alt=""></Image>
              <ImageContent>Glimpses of TML 2025</ImageContent>
            </ImageContainer>
            <ImageContainer>
              <Image src={Carousel2} alt=""></Image>
              <ImageContent>Glimpses of TML 2025</ImageContent>
            </ImageContainer>
            <ImageContainer>
              <Image src={Carousel3} alt=""></Image>
              <ImageContent>Glimpses of TML 2025</ImageContent>
            </ImageContainer>
            <ImageContainer>
              <Image src={Carousel4} alt=""></Image>
              <ImageContent>Glimpses of TML 2025</ImageContent>
            </ImageContainer>
            <ImageContainer>
              <Image src={Carousel5} alt=""></Image>
              <ImageContent>Glimpses of TML 2025</ImageContent>
            </ImageContainer>
            <ImageContainer>
              <Image src={Carousel6} alt=""></Image>
              <ImageContent>Glimpses of TML 2025</ImageContent>
            </ImageContainer>
            <ImageContainer>
              <Image src={Carousel7} alt=""></Image>
              <ImageContent>Glimpses of TML 2025</ImageContent>
            </ImageContainer>
          </Carousel>
        </Slider>

        <MainWrapper>
          <Tabs>
            <Tab
              className={toggleState === 1 ? "tabs active-tabs" : "tabs"}
              onClick={() => {
                setToggleState(1);
              }}
            >
              Events
            </Tab>
            <Tab
              className={toggleState === 2 ? "tabs active-tabs" : "tabs"}
              onClick={() => {
                setToggleState(2);
              }}
            >
              Academic Calendar
            </Tab>
          </Tabs>
        </MainWrapper>

        <Wrapper className={toggleState === 1 ? "active-content" : "content"}>
          <EventsComponent
            upcomingEvent={upcomingEvent}
            recentEvent={recentEvent}
            totalPages={totalPages}
            pageChange={pageChange}
            page={page}
          />
        </Wrapper>
        <Wrapper className={toggleState === 2 ? "active-content" : "content"}>
          <AcademicCalendar />
        </Wrapper>
      </Container>
    </>
  );
};

export default Events;
