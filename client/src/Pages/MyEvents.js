import React, { useEffect } from "react";
import styled from "styled-components";
import MyEventsComponent from "../Components/MyEventsComponent";
import Jumbotron from "../Components/CommonComponents/Jumbotron";

const Container = styled.main`
  max-width: unset;
  margin: 0 auto;
  padding-right: 0;
  @media ${(props) => props.theme.MediaQueries.l.query} {
    padding-left: 53px;
  }
`;

const MyEvents = () => {
  useEffect(() => {
    document.title = "My Events";
  }, []);

  return (
    <>
      <Container>
        <Jumbotron
          label="My Events"
          disabled={true}
          BtnRed={true}
          ButtonTxt="Add new event"
          events
        />
        <MyEventsComponent cardNo={4} />
      </Container>
    </>
  );
};

export default MyEvents;
