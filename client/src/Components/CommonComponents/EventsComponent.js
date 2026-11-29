import React from "react";
import styled from "styled-components";
import EventsCard from "./EventsCard";
import Carousel from "react-elastic-carousel";
import Pagination from "./Pagination";
import empty from "../../Images/CommonComponents/Empty.svg";

const TabWrap = styled.div`
  max-width: 1300px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
`;

const Heading = styled.h1`
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  font-size: 20px;
  font-weight: 700;
  padding: ${(props) => (props.top ? "50px 20px 23px" : "23px 20px")};
  color: ${(props) => props.theme.Colors.HeaderText};
  @media ${(props) => props.theme.MediaQueries.s.query} {
    text-align: unset;
    padding-left: 30px;
  }
  @media ${(props) => props.theme.MediaQueries.m.query} {
    font-size: 26px;
  }
`;

const CardWrapper = styled.div`
  padding: 0 20px;
  display: grid;
  justify-items: center;
  grid-template-columns: repeat(auto-fill, minmax(187px, 1fr));
  grid-gap: 20px;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    padding: 0 35px;
    justify-items: flex-start;
    grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  }
`;

const Container = styled.div`
  display: flex;
  position: relative;
  ${(props) => props.theme.Colors.PageBg};
  padding-left: 25px;

  .rec-item-wrapper {
    justify-content: space-evenly;
    padding-right: 20px !important;
    @media ${(props) => props.theme.MediaQueries.m.query} {
      justify-content: flex-start;
      width: 380px !important;
      padding-right: 50px !important;
    }
    @media ${(props) => props.theme.MediaQueries.l.query} {
      padding: 0 0 !important;
      width: 330px !important;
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
  { width: 631, itemsToShow: 3 },
  { width: 728, itemsToShow: 2 },
  { width: 810, itemsToShow: 3 },
  { width: 1100, itemsToShow: 4 },
];

const EventsComponent = ({
  upcomingEvent,
  recentEvent,
  totalPages,
  page,
  pageChange,
}) => {
  return (
    <>
      <TabWrap>
        {upcomingEvent.length !== 0 ? (
          <>
            <Heading>Upcoming events </Heading>
            <Container>
              <Carousel breakPoints={breakPoints}>
                {upcomingEvent.map((cards, index) => (
                  <EventsCard
                    image={cards.image}
                    title={cards.name}
                    body={cards.eventDates.startDate}
                    slug={cards.slug}
                    fest={cards.fest}
                    key={index}
                  />
                ))}
              </Carousel>
            </Container>
          </>
        ) : (
          <></>
        )}

        <Heading>Recent events</Heading>
        {recentEvent.length !== 0 ? (
          <>
            <CardWrapper>
              {recentEvent.map((cards, index) => (
                <EventsCard
                  image={cards.image}
                  title={cards.name}
                  body={cards.eventDates.startDate}
                  slug={cards.slug}
                  fest={cards.fest}
                  key={index}
                />
              ))}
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
      </TabWrap>
    </>
  );
};

export default EventsComponent;
