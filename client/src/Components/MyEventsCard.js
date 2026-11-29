import React, { useState, useEffect } from "react";
import styled from "styled-components";
import { eachEvent, deleteEvent, deleteNotification , deleteTMLEvent } from "../Services/event";
import Popup from "./Popup";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import ReportPopup from "./ReportPopup";

const ContainerWrap = styled.div`
  position: relative;
  margin-bottom: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 25px 20px 25px 20px;
`;

const CardContainer = styled.div`
  background: ${(props) => props.theme.Colors.NavbarSideNavBg};
  box-shadow: 0px 0px 100px rgba(0, 0, 0, 0.06),
    0px 17.1113px 34.9987px rgba(0, 0, 0, 0.0279534),
    0px 9.4682px 3.4133px rgba(0, 0, 0, 0.00917414);
  border-radius: 20px;
  width: 160px;
  height: 210px;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    width: 230px;
    height: 305px;
    border-radius: 36.8px;
  }
`;

const ImageDiv = styled.div`
  position: absolute;
  width: 180px;
  height: 180px;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    width: 250px;
    height: 250px;
  }
`;

const ImageContainer = styled.img`
  cursor: pointer;
  position: absolute;
  top: -33px;
  z-index: 1;
  width: 180px;
  height: 180px;
  border-radius: 25px;
  object-fit: cover;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    width: 250px;
    height: 250px;
    border-radius: 36.8px;
  }
`;

const CardTitle = styled.div`
  cursor: pointer;
  /* height: 13.48px; */
  font-family: ${(props) => props.theme.Fonts.Poppins};
  font-weight: bold;
  font-size: 14.4px;
  color: ${(props) => props.theme.Colors.HeaderText}; 
  padding: 0 16px;
  padding-top: 166px;
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  -webkit-box-orient: vertical;
  display: -webkit-box;
  -webkit-line-clamp:1;
  overflow:hidden ;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    font-weight: 600;
    font-size: 16px;
    padding: 0 27.7px;
    padding-top: 252.8px;
  }
`;

const CardBody = styled.p`
  font-family: ${(props) => props.theme.Fonts.Inter};
  font-weight: 500;
  font-size: 11.2px;
  padding: 0px 15px;
  color: ${(props) => props.theme.Colors.LabelText}; 
  margin-top:0;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    font-weight: 400;
    font-size: 12.8px;
    padding: 0px 28px;
  }
`;

const StatusButton = styled.a`
  cursor: pointer;
  position: absolute;
  left: 2%;
  top: -1%;
  z-index: 2;
  color: white;
  background: #FFFFFF80;
  border-radius: 15px;
  text-align: center;
  width: 110px;
  height: 25px;
  padding: 5px 10px;
  font-size: 16px;
  font-family: ${(props) => props.theme.Fonts.Poppins};
  display: flex;
  justify-content: space-evenly;
  align-items: center;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    left: 5%;
    top: 5%;
    width: 100px;
    height: 31px;
  }
  & box-icon {
    height: 20px;
    padding-left: 5px;
  }

  &.pending {
    background: #083F5FCC;
    width: 111px;
    & box-icon {
    height: 18px;
    padding-left: 5px;
  }
  }

  &.approved {
    background: #23B33ACC;
  }

  &.rejected {
    background: #FE5D5DCC;
  }
`;

const OptionListDiv = styled.ul`
  position: relative;
  background-color: none;
  width: 177px;
  z-index: 1;
  visibility: hidden;
  text-align: left;
  margin-left: -160px;
  transition: all 0.1s;
`;

const Options = styled.div`
  cursor: pointer;
  z-index: 10;
  position: absolute;
  top: 166px;
  left: 130px;
  height: 24px;
  & box-icon {
    fill: ${(props) => props.theme.Colors.HeaderText};
    font-size: 12.8px;
  }
  @media ${(props) => props.theme.MediaQueries.m.query} {
    top: 250px;
    left: 190px;
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    top: 256px;
    left: 200px;
  }
  &:hover ${OptionListDiv} {
    visibility: visible;
  }
`;

const OptionList = styled.a`
  z-index: 101;
  position: relative;
  color: ${(props) => props.theme.Colors.LabelText};
  background-color: ${(props) => props.theme.Colors.NavbarSideNavBg};
  font-family: ${(props) => props.theme.Fonts.Inter};
  font-size: 18px;
  padding: 12.5px 15px;
  display: flex;
  justify-content: flex-start;
  align-items: center;
  cursor: pointer;
  &:hover {
    background-color: ${(props) => props.theme.Colors.PlaceholderBorder};
  }
  & box-icon {
    height: 16px;
    width: auto;
    margin-right: 12px;
  }
  &:hover {
    background-color: ${(props) => props.theme.Colors.PlaceholderBorder};
    color: ${(props) => props.theme.Colors.HeaderText};
  }
  & box-icon {
    height: 18px;
    color: ${(props) => props.theme.Colors.HeaderText}; 
  }
  &:hover box-icon {
    fill: ${(props) => props.theme.Colors.HeaderText}; 
  }
  &:active {
    color: ${(props) => props.theme.Colors.HeaderText};
  }
  &:active box-icon {
    fill: ${(props) => props.theme.Colors.HeaderText};
  }
  &.delete box-icon {
    fill: #ff5d61;
  }
`;

const OptionReportList = styled.a`
  z-index: 101;
  position: relative;
  color: ${(props) => props.theme.Colors.LabelText};
  background-color: ${(props) => props.theme.Colors.NavbarSideNavBg};
  font-family: ${(props) => props.theme.Fonts.Inter};
  font-size: 18px;
  padding: 12.5px 15px;
  display: flex;
  justify-content: flex-start;
  align-items: center;
  cursor: pointer;
  &:hover {
    background-color: ${(props) => props.theme.Colors.PlaceholderBorder};
  }
  & box-icon {
    height: 16px;
    width: auto;
    margin-right: 12px;
  }
  &:hover {
    background-color: ${(props) => props.theme.Colors.PlaceholderBorder};
    color: ${(props) => props.theme.Colors.HeaderText};
  }
  & box-icon {
    height: 18px;
    fill: ${(props) => props.theme.Colors.LabelText};
  }
  &:hover box-icon {
    fill: ${(props) => props.theme.Colors.HeaderText};
  }
  &:active {
    color: ${(props) => props.theme.Colors.HeaderText};
  }
  &:active box-icon {
    fill: ${(props) => props.theme.Colors.HeaderText};
  }
`;

const OptionContent = styled.button`
  cursor: pointer;
  font-size: 12.8px;
  background: none;
  border: none;
  color: ${(props) => props.theme.Colors.HeaderText}; 
  font-family: ${(props) => props.theme.Fonts.Poppins};
  font-weight: 400;
  &.delete {
    color: #ff5d61;
  }
`;

const Container = styled.div`
  display: flex;
  position: relative;
`;


const MyEventsCard = ({ image, title, body, slug, report, status, setValue,setLoading ,fest, eventId, reason}) => {
  let navigate = useNavigate();
  const [buttonPop, setButtonPop] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [showTeam, setShowTeam] = useState(true);
  const [event, setEvent] = useState({});
  const [rejected, setRejected] = useState({
    rejectedBy : {
      name: ""
    },
    reason: ""
  })

  const [created, setCreated] = useState({
    createdBy: {
      name: ""
    }
  })

  const openModal = (index) => {
    setShowModal((index) => !index);
  };

  const deleteEvents = () => {
    setLoading(true);
    if (fest !== "TML"){
      deleteTMLEvent(slug)
      .then((result) => {
        setLoading(false);
        toast.success("TML Event Delete successfully");
        setButtonPop(false);
        setValue(true);
        if(result){
          deleteNotification(slug)
          .then((result) =>{
            if(result.data.success){
              console.log("Notification deleted")
            }
          })
        }
      })
      .catch((err) => {
        setLoading(false);
        toast.warn(err.response.data.message);
        setButtonPop(false);
      });

    }
    else{

      deleteEvent(slug)
        .then((result) => {
          setLoading(false);
          toast.success("Event Delete successfully");
          setButtonPop(false);
          setValue(true);
          if(result){
            deleteNotification(slug)
            .then((result) =>{
              if(result.data.success){
                console.log("Notification deleted")
              }
            })
          }
        })
        .catch((err) => {
          setLoading(false);
          toast.warn(err.response.data.message);
          setButtonPop(false);
        });
    }

    }
  
  const eventDetails = (slug) => {
    setLoading(true);
    eachEvent(slug)
      .then((result) => {
        setEvent(result.data.data);
        setRejected(result.data.data.reportRejection)
        setCreated(result.data.data.createdBy);
        setLoading(false);
      })
      .catch((err) => {
        setLoading(false);
      });
  };

  return (
    <>
      {" "}
      {/* <Link to={ROUTES.EACHEVENT}> */}
      <ReportPopup
        showModal={showModal}
        setShowModal={setShowModal}
        eventName={title}
        id={eventId}
        rejectedBy= {rejected.rejectedBy.name}
        reason= {reason}
        showTeam= {showTeam}
        setShowTeam= {setShowTeam}
        slug= {slug}
        createdBy= {created.name}
        fest= {event.fest}
      />
      <ContainerWrap>
        <ImageDiv>
          <ImageContainer
            onClick={() => {
              if (fest !== "TML")
                navigate(`../events/${slug}`, { replace: false });
              else navigate(`../tml/${slug}`, { replace: false });
            }}
            src={image} alt=""></ImageContainer>
        </ImageDiv>
        <CardContainer>
          {report ? (
            <>
              {status == "Unapproved" ? (
                <StatusButton className="pending">
                  Pending
                  <box-icon name='loader-alt' color='white'></box-icon>
                </StatusButton>
              ) : null}

              {status == "Approved" ? (
                <StatusButton className="approved">
                  Approved
                </StatusButton>
              ) : null}

              {status == "Rejected" ? (
                <StatusButton className="rejected" 
                onClick={() => {
                  openModal();
                  eventDetails(`${slug}`);
                  }}
                >
                  Rejected
                </StatusButton>
              ) : null}
            </>
          ) : (
            <StatusButton href= {`../events/update/${slug}`}>
              Report
              <box-icon name='upload' color='white' ></box-icon>
            </StatusButton>
          )}

          <Container>
            <CardTitle
            onClick={() => {
              if (fest !== "TML")
                navigate(`../events/${slug}`, { replace: false });
              else navigate(`../tml/${slug}`, { replace: false });
            }}
            >{title}</CardTitle>
            <Options>
              <box-icon name="dots-vertical-rounded"></box-icon>
              <OptionListDiv>
                <OptionList
                  onClick={() =>
                    navigate(`../events/update/${slug}`, { replace: false })
                  }
                >
                  <box-icon type="solid" name="pencil"></box-icon>
                  <OptionContent>Edit Event</OptionContent>
                </OptionList>

                {report && (
                  <OptionReportList href={report} target="_blank">
                    <box-icon type="solid" name="file-blank"></box-icon>
                    <OptionContent>Access Report</OptionContent>
                  </OptionReportList>
                )}

                <OptionList
                  className="delete"
                  onClick={() => {
                    setButtonPop(true);
                  }}
                >
                  <box-icon type="solid" name="trash-alt"></box-icon>
                  <OptionContent type="button" className="delete">
                    Delete Event
                  </OptionContent>
                </OptionList>
              </OptionListDiv>
            </Options>
          </Container>
          {buttonPop && (
            <Popup
              setTrigger={setButtonPop}
              type="Event"
              name={title}
              deletes={deleteEvents}
            />
          )}
          <CardBody>{new Date(body).toDateString()}</CardBody>
        </CardContainer>
      </ContainerWrap>
      {/* </Link> */}
    </>
  );
};

export default MyEventsCard;
