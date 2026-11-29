import React, { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import styled from "styled-components";
import RegDeskImg from "../Images/JumbotronViolet.png";
import location from "../Images/bluelocation.svg";
import rupee from "../Images/bluerupee.svg";
import Hands from "../Images/Hands.svg";
import ProfileCard from "../Components/CommonComponents/ProfileCard";
import Loader from "../Components/CommonComponents/Loader";
import * as ROUTES from "../Constants/routes";
import { eachEvent } from "./../Services/event";
import { useParams, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import DOMPurify from "dompurify";
import { checkRegistration, gstianRegistration } from "../Services/tml";
import SuccessPopup from "../Components/SuccessPopup";
import TmlGstianPopUp from "../Components/TmlGstianPopUp";
import GroupRegistrationPopup from "../Components/GroupRegistrationPopup";

const MainWrapper = styled.div`
  background: #000000 !important;
  margin-top: 64px;
  padding-bottom: 0;
  @media ${(props) => props.theme.MediaQueries.l.query} {
    margin-left: 52px;
  }
`;

const Wrapper = styled.div`
  background: url(${RegDeskImg});
  background-position: center;
  background-size: cover;
  height: 250px;
  width: auto;
  background-position: center;
  background-size: cover;
`;

const TWrapper = styled.div`
  margin: 0 auto;
  padding: 0 15px;
  /* max-width: 300px; */
  @media ${(props) => props.theme.MediaQueries.m.query} {
    max-width: 740px;
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    max-width: 1400px;
  }
`;

const Start = styled.h5`
  text-align: center;
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  color: ${(props) => props.theme.Colors.White};
  padding-top: 50px;
  margin-bottom: 30px;
  display: block;
  @media ${(props) => props.theme.MediaQueries.s.query} {
    padding-top: 50px;
    font-size: 20px;
    margin-bottom: 25px;
  }

  &.end {
    font-size: 32px;
    padding-top: 85px;
    @media ${(props) => props.theme.MediaQueries.s.query} {
      padding-top: 105px;
    }
  }
`;

const Timer = styled.div`
  display: flex;
  justify-content: center;
`;

const Count = styled.div`
  display: flex;
  justify-content: center;
  flex-direction: column;
  text-align: center;
`;

const Countdown = styled.p`
  font-size: 37px;
  font-weight: 800;
  width: 50px;
  font-family: ${(props) => props.theme.Fonts.Inter};
  color: ${(props) => props.theme.Colors.White};
  margin: 0;
  @media ${(props) => props.theme.MediaQueries.s.query} {
    font-size: 55px;
    width: 70px;
  }
`;

const Unit = styled.p`
  font-size: 12px;
  font-family: ${(props) => props.theme.Fonts.Poppins};
  color: ${(props) => props.theme.Colors.White};
  margin-top: 3px;
`;

const Colon = styled.p`
  font-size: 37px;
  font-weight: 800;
  font-family: ${(props) => props.theme.Fonts.Inter};
  color: ${(props) => props.theme.Colors.White};
  margin: 0 5px;
  @media ${(props) => props.theme.MediaQueries.s.query} {
    font-size: 55px;
    margin: 0 15px;
  }
`;

const EventDate = styled.div`
  background-color: #25c4ff;
  width: 50px;
  padding: 5px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  text-align: center;
  border-radius: 8px;
  position: absolute;
  right: 55px;
  top: 289.5px;
  @media ${(props) => props.theme.MediaQueries.s.query} {
    width: 70px;
    height: 80px;
    padding: 10px;
    top: 270px;
  }
  @media (min-width: 1700px) {
    right: 200px;
  }
`;

const Day = styled.p`
  font-size: 18px;
  font-weight: 600;
  font-family: ${(props) => props.theme.Fonts.Inter};
  color: ${(props) => props.theme.Colors.White};
  margin: 0;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    font-size: 22px;
  }
`;

const Month = styled.p`
  font-size: 16px;
  font-weight: 400;
  font-family: ${(props) => props.theme.Fonts.Inter};
  color: ${(props) => props.theme.Colors.White};
  margin: 0px 0 0 0;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    font-size: 19px;
  }
`;

const EventFlex = styled.div`
  display: flex;
  justify-content: center;
  flex-direction: column;
  align-items: center;
  margin-top: 30px;

  @media ${(props) => props.theme.MediaQueries.l.query} {
    flex-direction: row-reverse;
    justify-content: left;
    align-items: flex-start;
    margin-bottom: 20px;
  }
`;

const EventInfo = styled.div`
  max-width: 768px;

  @media ${(props) => props.theme.MediaQueries.l.query} {
    margin-left: 30px;
    max-width: 950px;
  }
`;

const HeadingFlexDiv = styled.div`
  display: flex;
  justify-content: space-between;
  flex-direction: column;
  align-items: flex-start;
  margin: 20px 0 16px 0;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    justify-content: flex-start;
    align-items: center;
    flex-direction: row;
  }
`;

const Heading = styled.h1`
  color: #ffffff;
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  font-weight: 800;
  font-size: 27px;
  margin: 0;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    font-size: 36px;
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
  }
`;

const TeamBadge = styled.a`
  cursor: pointer;
  font-size: 13px;
  color: #25c4ff;
  font-family: ${(props) => props.theme.Fonts.Poppins};
  padding: 5px 15px;
  border: 1px solid #25c4ff;
  border-radius: 50px;
  margin: 16px 0;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    margin: 0 0 0 16px;
  }
`;

const Content = styled.p`
  font-size: 14px;
  color: #999999;
  font-family: ${(props) => props.theme.Fonts.Inter};
  margin-top: 0;
  @media ${(props) => props.theme.MediaQueries.l.query} {
    font-size: 16px;
  }
`;

const EventBanner = styled.img`
  margin: 10px 0 30px 0;
  border-radius: 50px;
  aspect-ratio: 1/1;
  object-fit: cover;
  max-width: min(350px, 100%);
  @media ${(props) => props.theme.MediaQueries.l.query} {
    max-width: 400px;
  }
`;

const WinnerText = styled.h1`
  color: #ffffff;
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  font-weight: 800;
  font-size: 22px;
  @media ${(props) => props.theme.MediaQueries.l.query} {
    font-size: 24px;
  }
`;

const FlexDiv = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    justify-content: flex-start;
  }

  &.margin {
  }
`;

// const Arrow = styled.a`
//   & box-icon {
//     fill: ${(props) => props.theme.Colors.HeaderText};
//     margin-top: 2px;
//   }
//   @media ${(props) => props.theme.MediaQueries.m.query} {
//     margin-left: 10px;
//     margin-bottom: -8px;
//   }
// `;

const ProfileCardDiv = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  grid-gap: 10px;
  margin: 20px 0;
  place-items: center;
`;

const CenterDiv = styled.div`
  display: flex;
  justify-content: center;
  margin-left: -32px;
`;

const HandsImg = styled.img`
  width: 250px;
  margin: 16px auto 0;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    width: 350px;
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    width: 400px;
  }
`;

const RegisterLinkDiv = styled.a`
  /* background: ${(props) => props.theme.Colors.YellowBtn}; */
  background: linear-gradient(5.55deg, #009cd6 0%, #25c4ff 100%);

  box-shadow: 0px 26px 130px rgba(255, 192, 68, 0.13),
    0px 9.49043px 47.4521px rgba(255, 192, 68, 0.0896976),
    0px 4.60743px 23.0371px rgba(255, 192, 68, 0.0723178),
    0px 2.25865px 11.2932px rgba(255, 192, 68, 0.0576822),
    0px 0.893072px 4.46536px rgba(255, 192, 68, 0.0403024);
  width: 120px;
  height: 120px;
  border-radius: 50%;
  margin: 32px auto 0 auto;
  text-align: center;
  cursor: pointer;
  display: flex;
  justify-content: center;
  align-items: center;
  /* box-shadow: 0px 26px 130px rgba(255, 192, 68, 0.13),
    0px 9.49043px 47.4521px rgba(255, 192, 68, 0.0896976),
    0px 4.60743px 23.0371px rgba(255, 192, 68, 0.0723178),
    0px 2.25865px 11.2932px rgba(255, 192, 68, 0.0576822),
    0px 0.893072px 4.46536px rgba(255, 192, 68, 0.0403024); */
`;

const RegisterLink = styled.a`
  color: ${(props) => props.theme.Colors.White};
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  font-weight: 800;
  font-size: 16px;
`;

const RegisterArrow = styled.div`
  & box-icon {
    fill: #ffff;
    margin-top: 5px;
    height: 20.8px;
  }
`;

const Flexdiv = styled.div`
  display: flex;
  align-items: center;
  margin-bottom: 10px;
`;

const Icon = styled.img`
  height: 20px;
  width: 20px;
  margin-right: 10px;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    height: 25px;
  }
`;
const SubContent = styled.p`
  color: #ffffff;
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  font-weight: 600;
  font-size: 20px;
  margin: 0;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    font-size: 25px;
  }
`;

const TmlEachEvent = () => {
  const { isLoggedIn } = useSelector((state) => state.user);
  const navigate = useNavigate();
  const { slug } = useParams();
  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "June",
    "July",
    "Aug",
    "Sept",
    "Oct",
    "Nov",
    "Dec",
  ];
  const [event, setEvent] = useState({
    createdBy: {
      name: "",
      role: {
        slug: "",
      },
    },
    eventDates: {
      startDate: "",
      endDate: "",
    },
    numberOfParticipant: "",
  });
  const [organizer, setOrganizer] = useState([
    {
      contactNumber: "",
      position: "",
      user: {
        name: "",
        role: {
          socialProfile: "",
        },
      },
    },
  ]);
  const [timerDays, settimerDays] = useState("00");
  const [timerHours, settimerHours] = useState("00");
  const [timerMinutes, settimerMinutes] = useState("00");
  const [timerSeconds, settimerSeconds] = useState("00");
  const [endText, setendText] = useState(0);
  const [loading, setLoading] = useState(false);
  const [eventName, setEventName] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [show, setShow] = useState(false);

  const timer = (startDate) => {
    const countdown = new Date(startDate).getTime();

    let interval = setInterval(() => {
      const current = new Date().getTime();
      const remaining = countdown - current;

      const days = Math.floor(remaining / (1000 * 60 * 60 * 24));
      const hours = Math.floor(
        (remaining % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
      );
      const minutes = Math.floor((remaining % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((remaining % (1000 * 60)) / 1000);

      if (remaining < 0) {
        setendText(1);
        clearInterval(interval.current);
      } else {
        setendText(0);
        settimerDays(days);
        settimerHours(hours);
        settimerMinutes(minutes);
        settimerSeconds(seconds);
      }
    }, 1000);
    return () => {
      clearInterval(interval.current);
    };
  };

  const Registration = () => {
    gstianRegistration(slug)
      .then((result) => {
        if (result.data.success) {
          setShowModal(false);
          setShow(true);
        } else {
          toast.warn(result.data.message);
        }
      })
      .catch((err) => {
        toast.warn(err.response.data.message);
      });
  };

  const Register = () => {
    // if (endText === 0 && isReg !== true) {
    if (isReg) {
      return <></>;
    } else {
      return (
        <RegisterLinkDiv
          onClick={() => {
            if (event.registrationLink)
              window.open(event.registrationLink, "_blank");
            else {
              setShowModal(true);
              setEventName(event.name);
            }
          }}
        >
          <RegisterLink>Register</RegisterLink>
          <RegisterArrow>
            <box-icon name="right-arrow-alt"></box-icon>
          </RegisterArrow>
        </RegisterLinkDiv>
      );
    }
    // } else return <></>;
  };

  const TimerText = () => {
    return endText === 1 ? (
      JSON.stringify(new Date()) > JSON.stringify(event.eventDates.endDate) ? (
        <Start className="end">This event has already ended!</Start>
      ) : (
        <Start className="end">This event is going on!</Start>
      )
    ) : (
      <>
        <Start>Event starting in:</Start>
        <Timer>
          <Count>
            <Countdown>{timerDays}</Countdown>
            <Unit>Days</Unit>
          </Count>
          <Colon>:</Colon>
          <Count>
            <Countdown>{timerHours}</Countdown>
            <Unit>Hours</Unit>
          </Count>
          <Colon>:</Colon>
          <Count>
            <Countdown>{timerMinutes}</Countdown>
            <Unit>Minutes</Unit>
          </Count>
          <Colon>:</Colon>
          <Count>
            <Countdown>{timerSeconds}</Countdown>
            <Unit>Seconds</Unit>
          </Count>
        </Timer>
      </>
    );
  };

  const user = useSelector((state) => state.user);
  const [isReg, setIsReg] = useState(false);

  useEffect(() => {
    if (user.isLoggedIn) {
      checkRegistration(slug)
        .then((result) => {
          setIsReg(result.data.data);
        })
        .catch((err) => {
          toast.warn(err.response.data.message);
        });
    }
  }, []);

  useEffect(() => {
    setLoading(true);
    eachEvent(slug)
      .then((result) => {
        setEvent(result.data.data);
        setOrganizer(result.data.data.organiser);
        timer(result.data.data.eventDates.startDate);
        document.title = `Events | ${result.data.data.name}`;
        setLoading(false);
      })
      .catch((err) => {
        toast.warn(err.response.data.message);
        setLoading(false);
      });
  }, [slug]);

  return (
    <>
      {loading && <Loader />}
      {event.isGroupEvent !== true ? (
        <TmlGstianPopUp
          showModal={showModal}
          setShowModal={setShowModal}
          register={Registration}
          eventName={eventName}
        />
      ) : (
        <GroupRegistrationPopup
          showModal={showModal}
          setShowModal={setShowModal}
          setShow={setShow}
          // register={Registration}
          numberOfParticipants={event.numberOfParticipant}
          slug={slug}
          eventName={eventName}
        />
      )}

      <SuccessPopup show={show} setShow={setShow} eventName={eventName} />
      <MainWrapper>
        <Wrapper>{TimerText()}</Wrapper>
        <EventDate>
          <Day>{new Date(event.eventDates.startDate).getDate()}</Day>
          <Month>
            {months[new Date(event.eventDates.startDate).getMonth()]}
          </Month>
        </EventDate>
        <TWrapper>
          <EventFlex>
            <EventInfo>
              <HeadingFlexDiv>
                <Heading>{event.name}</Heading>
                <TeamBadge
                  onClick={() =>
                    navigate(
                      `${ROUTES.EACHTEAM.split(":")[0]}${
                        event.createdBy.role.slug
                      }`,
                      {
                        replace: false,
                      }
                    )
                  }
                >
                  {event.createdBy.name}
                </TeamBadge>
              </HeadingFlexDiv>
              <Flexdiv>
                <Icon src={location} />
                <SubContent>{event.location}</SubContent>
              </Flexdiv>
              <Flexdiv>
                <Icon src={rupee} />
                <SubContent>{event.fee}</SubContent>
              </Flexdiv>
              <Content
                dangerouslySetInnerHTML={{
                  __html: DOMPurify.sanitize(event.body),
                }}
              ></Content>
            </EventInfo>
            <EventBanner src={event.image} />
          </EventFlex>
          {organizer.length !== 0 ? (
            <>
              <FlexDiv>
                <WinnerText>Event Organizers</WinnerText>
                {/* <Arrow>
                  <box-icon name="chevron-right"></box-icon>
                </Arrow> */}
              </FlexDiv>
              <ProfileCardDiv>
                {organizer.map((organizer, index) => (
                  <ProfileCard
                    key={index}
                    Name={organizer.user.name}
                    RoleName={organizer}
                    ProfileImage={organizer.user}
                    SocialProfiles={organizer.user.role.socialProfile}
                    slug={organizer.user.role.slug}
                    organizer
                    Whatsapp={organizer.contactNumber}
                    isGstian
                    eachTeam
                  />
                ))}
              </ProfileCardDiv>
            </>
          ) : (
            <></>
          )}
          {Register()}
          <CenterDiv>
            <HandsImg src={Hands} />
          </CenterDiv>
        </TWrapper>
      </MainWrapper>
    </>
  );
};

export default TmlEachEvent;
