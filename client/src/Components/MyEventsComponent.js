import React, { useState, useEffect } from "react";
import styled from "styled-components";
import MyEventsCard from "./MyEventsCard";
import Pagination from "./CommonComponents/Pagination";
import Carousel from "react-elastic-carousel";
import { getMyEvent } from "../Services/event";
import { toast } from "react-toastify";
import empty from "../Images/CommonComponents/Empty.svg";
import Loader from "../Components/CommonComponents/Loader";

const TabWrap = styled.div`
  max-width: 1300px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
`;

const Wrapper = styled.div``;

const Heading = styled.h1`
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  font-size: 22px;
  font-weight: 700;
  padding: 0 20px 23px 20px;
  color: ${(props) => props.theme.Colors.HeaderText};
  /* text-align: center; */
  @media ${(props) => props.theme.MediaQueries.s.query} {
    text-align: unset;
    padding-left: 30px;
  }
  @media ${(props) => props.theme.MediaQueries.m.query} {
    font-size: 26px;
  }
`;

const CardWrapper = styled.div`
  display: grid;
  justify-items: center;
  grid-template-columns: repeat(auto-fill, minmax(187px, 1fr));
  grid-gap: 20px;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  }
`;

const Container = styled.div`
  display: flex;
  position: relative;
  ${(props) => props.theme.Colors.PageBg};

  .rec-item-wrapper {
    justify-content: space-evenly;
    padding: 0 20px !important;
    @media ${(props) => props.theme.MediaQueries.m.query} {
      justify-content: flex-start;
      width: 380px !important;
      padding: 0 50px !important;
    }
    @media ${(props) => props.theme.MediaQueries.l.query} {
      padding: 0 25px !important;
      width: 320px !important;
    }
  }
  .rec-arrow-left {
    position: absolute;
    z-index: 2;
    top: -48px;
    right: 48px;

    @media ${(props) => props.theme.MediaQueries.m.query} {
      top: -60px;
      right: 95px;
    }
  }
  .rec-arrow-right {
    position: absolute;
    z-index: 1;
    top: -48px;
    right: 15px;
    @media ${(props) => props.theme.MediaQueries.m.query} {
      top: -60px;
      right: 32px;
    }
  }
  .rec-arrow {
    color: ${(props) => props.theme.Colors.HeaderText};
    min-width: unset;
    line-height: unset;
    width: 25px;
    height: 25px;
    font-size: 14.4px;
    margin-left: 25px;
    @media ${(props) => props.theme.MediaQueries.m.query} {
      width: 40px;
      height: 40px;
      font-size: 22px;
      line-height: 40px;
      margin-left: unset;
    }
  }
  .rec-arrow:hover:enabled,
  .rec-arrow:focus:enabled {
    background-color: ${(props) => props.theme.Colors.NavbarSideNavBg};
    color: ${(props) => props.theme.Colors.HeaderText};
  }
  .rec-pagination {
    display: none;
  }
  .rec-item-wrapper {
    overflow-x: clip;
    overflow-y: visible;
  }
  .rec-slider-container {
    overflow-x: clip;
    overflow-y: visible;
  }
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

const breakPoints = [
  { width: 1, itemsToShow: 1 },
  { width: 425, itemsToShow: 2 },
  { width: 820, itemsToShow: 3 },
  { width: 1100, itemsToShow: 4 },
];

const MyEventsComponent = (props, approved, notapproved) => {
  const [recentEvent, setRecentEvent] = useState([]);
  const [upcomingEvent, setUpcomingEvent] = useState([]);
  const [totalPages, setTotalPages] = useState(0);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [value, setValue] = useState(false);
  const pageChange = (pageNo) => {
    setPage(pageNo);
  };

  useEffect(() => {
    setLoading(true);
    setValue(false);
    getMyEvent(page, props.cardNo)
      .then((result) => {
        const eventData = result.data.data;
        setRecentEvent(eventData.recent);
        setUpcomingEvent(eventData.upcoming);
        setTotalPages(result.data.data.totalPage);
        setLoading(false);
      })
      .catch((err) => {
        toast.warn("Something went wrong");
      });
  }, [page,value]);

  return (
    <>
      {loading && <Loader />}
      <TabWrap>
        <Wrapper>
          {upcomingEvent.length !== 0 ? (
            <>
              <Heading>Upcoming Events</Heading>
              <Container>
                <Carousel breakPoints={breakPoints}>
                  {upcomingEvent.map((cards, index) => {
                  return(
                    <>
                    {cards.reportRejection? (
                    <MyEventsCard
                      key={index}
                      image={cards.image}
                      title={cards.name}
                      body={cards.eventDates.startDate}
                      report={cards.report}
                      slug={cards.slug}
                      fest={cards.fest}
                      status= {cards.reportStatus}
                      id= {cards._id}
                      rejectedBy= {cards.reportRejection.rejectedBy.name}
                      reason= {cards.reportRejection.reason}
                      setValue={setValue}
                      setLoading={setLoading}
                    />
                    ): (
                      <MyEventsCard
                      key={index}
                      image={cards.image}
                      title={cards.name}
                      body={cards.eventDates.startDate}
                      report={cards.report}
                      slug={cards.slug}
                      fest={cards.fest}
                      status= {cards.reportStatus}
                      id= {cards._id}
                      setValue={setValue}
                      setLoading={setLoading}
                    />
                    )}
                    </>
                  )})}
                </Carousel>
              </Container>
            </>
          ) : (
            <></>
          )}
        </Wrapper>

        <Wrapper>
          <Heading>Recent events</Heading>
          {recentEvent.length !== 0 ? (
            <>
              <CardWrapper>
                {recentEvent.map((cards, index) => {
                  return(
                  <>
                  {cards.reportRejection? (
                  <MyEventsCard
                    key={index}
                    image={cards.image}
                    title={cards.name}
                    body={cards.eventDates.startDate}
                    report={cards.report}
                    slug={cards.slug}
                    fest={cards.fest}
                    status= {cards.reportStatus}
                    id= {cards._id}
                    reason= {cards.reportRejection.reason}
                    setValue={setValue}
                    setLoading={setLoading}
                  />
                  ): (
                    <MyEventsCard
                    key={index}
                    image={cards.image}
                    title={cards.name}
                    body={cards.eventDates.startDate}
                    report={cards.report}
                    slug={cards.slug}
                    fest={cards.fest}
                    status= {cards.reportStatus}
                    id= {cards._id}
                    setValue={setValue}
                    setLoading={setLoading}
                  />
                  )}
                  </>
                )})}
              </CardWrapper>
              <Pagination
                pageChange={pageChange}
                totalPages={totalPages}
                page={page}
              />
            </>
          ) : (
            <Empty>
              <EmptyImg>
                <img src={empty} alt="Empty"></img>
              </EmptyImg>
              <EmptyMsg>No recent event</EmptyMsg>
            </Empty>
          )}
        </Wrapper>
      </TabWrap>
    </>
  );
};

export default MyEventsComponent;
