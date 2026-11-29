import React, { useState, useEffect } from "react";
import TmlCard from "../Components/TmlCard";
import styled from "styled-components";
// import Pepsi from "../Images/Pepsi.png";
import RedLine from "../Images/Red.png";
import YellowLine from "../Images/Yellow.png";
import BlueLine from "../Images/Blue.png";
import Call from "../Images/Call.png";
import Message from "../Images/Message.png";
import LocationImg from "../Images/Location.png";
import Loader from "../Components/CommonComponents/Loader";
import {
  getTmlEvents,
  gstianRegistration,
  getLeaderboard,
} from "../Services/tml";
// import Mayanagari from "../Images/tmlMayanagari.png";
// import tmlBackground from "../Images/tmlBackground.png";
// import Cave from "../Images/cave.png";
// import mayanagariLand from "../Images/mayanagariLand.png";
import TmlGstianPopUp from "../Components/TmlGstianPopUp";
import { useSelector } from "react-redux";
import SuccessPopup from "../Components/SuccessPopup";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import TmlIcon1 from "../Images/tmlIcons1.png";
import TmlIcon2 from "../Images/tmlIcons2.png";
import * as ROUTES from "../Constants/routes";
import LeaderBoardCard from "../Components/CommonComponents/LeaderBoardCard";
// import Sponsor1 from "../Images/PinItUp.png";
// import Sponsor2 from "../Images/ApolloHosp.jpeg";
// import Sponsor3 from "../Images/CondorFootwear.jpg";
import GroupRegistrationPopup from "../Components/GroupRegistrationPopup";
// import empty from "../Images/CommonComponents/Empty.svg";
import AtrangBg from "../Images/tmltheme_atrang_bg.png";
import AtrangLogo from "../Images/tmltheme_atrang_.png";
import AtrangSide from "../Images/tmltheme_atrang2.png";

const Container = styled.main`
  background: black !important;
  max-width: unset;
  padding-right: 0;
  padding-bottom: 20px !important;
  padding-top: 0 !important;
  font-family: ${(props) => props.theme.Fonts.Inter};
  @media ${(props) => props.theme.MediaQueries.l.query} {
    padding-top: 0 !important;
    padding-left: 53px;
  }
`;

const TmlBanner = styled.div`
  position: relative;
  z-index: 1;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 5vw 5vw 0 5vw;
  padding-top: 250px;
  min-height: 500px;
  @media ${(props) => props.theme.MediaQueries.ts.query} {
    margin: 60px 0 118px 0;
  }
`;

const TmlHeader = styled.img`
  position: absolute;
  z-index: 0;
  width: 100%;
  height: auto;
  object-fit: contain;
  opacity: 0.4;

  @media ${(props) => props.theme.MediaQueries.m.query} {
    margin-top: 65px;
    width: 100%;
    object-fit: contain;
  }
  @media ${(props) => props.theme.MediaQueries.ts.query} {
    object-fit: contain;
    width: 100%;
  }
`;

const TmlLogo = styled.img`
  position: relative;
  z-index: 2;
  width: 441px;
  height: auto;
  filter: drop-shadow(0 0 20px rgba(212, 175, 55, 0.3));
  @media ${(props) => props.theme.MediaQueries.m.query} {
    width: 559px;
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    width: 70%;
  }
`;

const Heading = styled.h1`
  text-align: center;
  /* color: white; */
  /* text-fill-color: transparent;
        background-clip: text;
  background: linear-gradient(270deg, #35398D 0%, #090F2A 100%); */

  background: linear-gradient(to right, #D4AF37 0%, #f5deb3 50%, #c9a961 100%);

  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  font-size: 80px;
  font-family: ${(props) => props.theme.Fonts.Poppins};
  font-style: normal;
  font-weight: 400;
  z-index: 1;
  font-size: 20px;
  margin-top: ${(props) => (props.primary ? "100px" : "0")};
  @media ${(props) => props.theme.MediaQueries.m.query} {
    text-align: ${(props) => (props.left ? "left" : "center")};
    font-size: 45px;
  }
  @media ${(props) => props.theme.MediaQueries.ts.query} {
    font-size: 35px;
  }
`;

const Wrapper = styled.div``;

const CardWrap = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px 10px;
  display: grid;
  justify-items: center;
  grid-gap: 40px;
  @media ${(props) => props.theme.MediaQueries.s.query} {
    grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  }
`;

const LogoWrap = styled.div`
  display: flex;
  align-items: center;
  gap: 50px;
  /* overflow-x: scroll; */
  padding: 50px 30px;
  max-width: 1200px;
  margin: 0 auto;
`;

const LogoDiv = styled.div`
  width: 300px;
  height: 100px;
  /* background: #74747454; */
  border-radius: 10px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: white;
  font-family: ${(props) => props.theme.Fonts.Poppins};
  font-style: normal;
  font-size: 20px;
`;

const Logo = styled.img`
  height: 100px;
`;

const ContactUs = styled.section`
  padding: 30px 20px 0 20px;
  margin: 0 auto;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    max-width: 740px;
    padding: 60px 0 30px 0;
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    padding: 80px 30px 80px 30px;
    max-width: 1200px;
  }
`;

const ContactCard = styled.div`
  position: relative;
  top: -35px;
  background: transparent;
  display: flex;
  flex-direction: column;
  margin: 20px 0;
  align-items: center;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    padding-left: 15px;
    align-items: flex-start;
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    width: 220px;
  }
`;

const ContactIcon = styled.a`
  width: 25px;
  height: 25px;
  display: flex;
  align-items: center;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    width: 40px;
    height: 30px;
    padding-left: 5px;
  }
`;

//Card content
const CardText = styled.div`
  font-family: ${(props) => props.theme.Fonts.Inter};
  font-weight: 500;
  font-size: 16px;
  line-height: 26px;
  color: #aeaeae;
  width: 150px;
  text-align: center;
  overflow-wrap: break-word;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    text-align: ${(props) => (props.primary ? "center" : "left")};
    width: 210px;
  }
`;

const Line = styled.img`
  display: none;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    display: block;
    padding-right: 15px;
    height: 25px;
  }
`;

const Flex = styled.div`
  display: flex;
  align-items: flex-start;
  padding-top: 20px;
`;

const LandingPageTitle = styled.h1`
  font-family: ${(props) => props.theme.Fonts.Poppins};
  font-size: 24px;
  font-weight: 700;
  color: white;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    font-size: 32px;
    padding-bottom: 5px;
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    font-size: 40px;
    padding: 0;
    font-weight: 700;
  }
`;
const Cards = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-top: ${(props) => (props.primary ? "50px" : "0")};
  margin: 0 auto;
  @media ${(props) => props.theme.MediaQueries.s.query} {
    flex-direction: ${(props) => (props.primary ? "row" : "column")};
    justify-content: space-evenly;
  }
  @media ${(props) => props.theme.MediaQueries.m.query} {
    flex-direction: row;
    max-width: ${(props) => (props.primary ? "650px" : "740px")};
    align-items: ${(props) => (props.primary ? "flex-start" : "center")};
    padding-top: ${(props) => (props.primary ? "70px" : "0")};
    /* padding-bottom: ${(props) => (props.primary ? "70px" : "0")}; */
    height: ${(props) => (props.primary ? "auto" : "120px")};
    justify-content: space-between;
    margin-bottom: 60px;
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    max-width: ${(props) => (props.primary ? "800px" : "1200px")};
    padding: ${(props) => (props.primary ? "80px 0 0px 0" : "0 30px")};
    margin: ${(props) => (props.primary ? "0  0 0 30px" : "0 auto")};
    height: ${(props) => (props.primary ? "auto" : "160px")};
  }
`;

const Frame = styled.iframe`
  border: 0;
  filter: invert(90%);
  width: 100%;
  height: 100%;
`;

const Map = styled.div`
  padding: 2em 20px;
  height: 350px;
  max-width: 1200px;
  margin: 0 auto;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    height: 570px;
  }
`;

const Wrap = styled.div`
  max-width: 1200px;
  margin: 0 auto;
`;

const Desc = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  display: ${(props) => (props.center ? "flex" : null)};
  flex-direction: ${(props) => (props.row ? "row" : "column")};
  justify-content: ${(props) => (props.center ? "center" : "space-between")};
  align-items: center;
  padding: 0 10px;
  padding-bottom: ${(props) => (props.center ? "40px" : "0")};
  flex-wrap: ${(props) => (props.wrap ? "wrap" : null)};
  @media ${(props) => props.theme.MediaQueries.m.query} {
    /* max-width: 700px; */
    flex-direction: row;
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    /* max-width: 1200px; */
  }
`;

const Youtube = styled.iframe`
  display: flex;
  justify-content: center;
  margin: 50px auto;
  width: 308px;
  height: 200px;

  @media ${(props) => props.theme.MediaQueries.m.query} {
    width: 600px;
    height: 400px;
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    width: 900px;
    height: 600px;
  }
  @media ${(props) => props.theme.MediaQueries.xl.query} {
    width: 1000px;
    height: 700px;
  }
`;
// const BG = styled.img`
//   height: 300px;
//   object-fit: cover;
//   @media ${(props) => props.theme.MediaQueries.m.query} {
//     height: 400px;
//     object-fit: cover;
//   }
// `;

const BG = styled.img`
  display: none;
  object-fit: contain;
  @media ${(props) => props.theme.MediaQueries.mtl.query} {
    display: block;
    margin-left: 2px !important;
    object-fit: contain;
    width: 320px;
    position: relative;
    top: 79px;
    height: auto;
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    display: block;
    margin-left: 16px !important;
    position: relative;
    top: 102px;
    right: 0px;
    width: 380px;
    height: auto;
  }
  @media ${(props) => props.theme.MediaQueries.xl.query} {
    display: block;
    margin-left: 95px !important;
    position: relative;
    height: auto;
    top: 140px;
    width: 420px;
  }
  @media ${(props) => props.theme.MediaQueries.xxl.query} {
    display: block;
    margin-left: 100px !important;
    height: auto;
    position: relative;
    top: 25px;
    left: 25px;
    width: 520px;
  }
`;

const GradientImg = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  padding-bottom: 50px;
  display: relative;
  bottom: 10px;
`;

const BottonImg = styled.img`
  object-fit: contain;
`;

const TmlInfo = styled.div``;

const Content = styled.p`
  line-height: 1.5;
  font-size: 18px;
  font-family: ${(props) => props.theme.Fonts.Inter};
  font-weight: 500;
  color: white;
  width: 300px;
  text-align: center;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    font-size: 18px;
    text-align: left;
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    font-size: 20px;
    font-weight: 600;
    width: 510px;
  }
`;

const ButtonLight = styled.button`
  cursor: pointer;
  border-radius: 10px 0 10px 0;
  border: 2px solid black;
  outline: none;
  font-size: 16px;
  font-weight: 500;
  font-family: ${(props) => props.theme.Fonts.Inter};
  padding: 10px 20px;
  color: #fff;
  margin-bottom: ${(props) => (props.primary ? "30px" : "0")};
  color: ${(props) => props.theme.Colors.White};
  // &:hover {
  // background: linear-gradient(180deg, #009cd6 0%, #25c4ff 100%);
  background: linear-gradient(
    0deg,
    #35398d 0%,
    #2c317a 10%,
    #1d2258 47.5%,
    #090f2a 100%
  );
  // }
`;

const TitleContainer = styled.div`
  margin-top: ${(props) => (props.primary ? "0px" : "20px")};
  color: ${(props) => props.theme.Colors["#656CFF"]};
  display: flex;
  justify-content: ${(props) => (props.primary ? "flex-start" : "center")};
  align-items: center;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    margin-top: ${(props) => (props.primary ? "0px" : "60px")};
  }
`;

const TmlIcon = styled.img`
  width: ${(props) => (props.primary ? "90px" : "80px")};
  object-fit: contain;
  padding: 0 10px;
`;

const SearchBox = styled.div`
  // display: none;
  // background: linear-gradient(270deg, #009cd6 0%, #25c4ff 100%);
  background: linear-gradient(
    0deg,
    #35398d 0%,
    #2c317a 10%,
    #1d2258 47.5%,
    #090f2a 100%
  );
  border: 1px solid transparent;
  padding: 20px 20px 10px 20px;
  border-radius: 20px;
  width: 250px;
  margin: 25px auto;
  color: ${(props) => props.theme.Colors.White};
  @media ${(props) => props.theme.MediaQueries.m.query} {
    display: flex;
    justify-content: space-between;
    align-items: center;
    width: 700px;
    height: 100px;
    /* background: linear-gradient(
      180deg,
      #fa0019 0%,
      rgba(250, 0, 25, 0.44) 100%
    );
    border: 1px solid transparent; */
    padding: 10px 10px 10px 40px;
    border-radius: 100px;
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    margin: 80px auto 40px auto;
  }
  @media ${(props) => props.theme.MediaQueries.ts.query} {
    margin: 284px auto 87px auto;
  }
  @media ${(props) => props.theme.MediaQueries.m.query} {
    margin: 51px auto 16px auto;
  }
`;

const Parameter = styled.h1`
  font-family: ${(props) => props.theme.Fonts.Inter};
  font-style: normal;
  font-weight: 500;
  font-size: ${(props) => (props.primary ? "16px" : "18px")};
  /* color: ${(props) => (props.primary ? "#FFAEAE" : "#FFF")}; */
  color: white;
  text-align: left;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    font-size: ${(props) => (props.primary ? "18px" : "20px")};
  }
`;

const Button = styled.a`
  cursor: pointer;
  width: 140px;
  margin: 0 auto;
  margin-top: 15px;
  color: ${(props) => props.theme.Colors.White};
  border-radius: 40px;
  padding: 10px;
  border: 0.7px solid ${(props) => props.theme.Colors.White};
  /* height: 70px; */
  font-size: 16px;
  font-weight: 500;
  // background-color: transparent;
  & box-icon {
    fill: ${(props) => props.theme.Colors.White};
  }
  @media ${(props) => props.theme.MediaQueries.m.query} {
    font-size: 20px;
    width: 180px;
    padding: 15px;
    margin-top: unset;
  }
`;

const Div = styled.div`
  margin-right: 15px;
  display: flex;
  flex-direction: column;
  justify-content: space-around;
  margin-bottom: 10px;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    margin-right: 30px;
    margin-bottom: unset;
  }
`;

const TmlDesc = styled.div`
  /* display: none; */
  position: relative;
  z-index: 3;
  margin-top: 40px;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    margin: 40px auto 0 auto;
    display: flex;
    justify-content: ${(props) => (props.center ? "center" : "space-between")};
    align-items: center;
    padding-bottom: 0;
    max-width: 700px;
    flex-direction: row;
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    max-width: 1200px;
  }
`;

const AboutDesc = styled.div`
  max-width: 700px;
  margin: 0 auto;
  margin-top: 30px;
  display: flex;
  flex-direction: column;
  justify-content: ${(props) => (props.center ? "center" : "space-between")};
  align-items: center;
  padding-bottom: ${(props) => (props.center ? "40px" : "0")};
  @media ${(props) => props.theme.MediaQueries.m.query} {
    max-width: 700px;
    flex-direction: row;
    margin-top: 70px;
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    max-width: 900px;
    margin-top: 80px;
  }
  @media ${(props) => props.theme.MediaQueries.xl.query} {
    max-width: 1200px;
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

  &.slogan {
    padding-left: 10px;
    padding-right: 10px;
    font-size: 30px;
    padding-top: 85px;
    /* position: absolute; */
    margin: 0 auto;
    font-family: ${(props) => props.theme.Fonts.Poppins};
    top: 70%;
    @media ${(props) => props.theme.MediaQueries.s.query} {
      padding-top: 105px;
      font-size: 40px;
    }
  }
`;

const Timer = styled.div`
  display: flex;
  justify-content: center;
  position: absolute;
  margin: 0 auto;
  top: 85%;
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
  background-color: rgba(255, 103, 121, 1);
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

const FlexDiv = styled.div`
  display: flex;
  flex-direction: column-reverse;
  align-items: center;
  position: absolute;
  // margin-top: 40px;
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

function TmlLandingPage() {
  let navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [index, setIndex] = useState(0);
  const [res, setRes] = useState([]);
  const [grp, setGrp] = useState(false);
  const [show, setShow] = useState(false);
  const [toggle, setToggle] = useState(false);
  const user = useSelector((state) => state.user);

  const [eventName, setEventName] = useState("");
  const [slug, setSlug] = useState("");
  const [timerDays, settimerDays] = useState("00");
  const [timerHours, settimerHours] = useState("00");
  const [timerMinutes, settimerMinutes] = useState("00");
  const [timerSeconds, settimerSeconds] = useState("00");
  const [endText, setendText] = useState(0);
  const [data, setData] = useState([
    {
      branch: "",
      points: "",
    },
  ]);
  const [maxPoints, setMaxPoints] = useState(0);
  let page, limit;
  let team = "";
  let name = "";

  const Registration = () => {
    gstianRegistration(slug)
      .then((result) => {
        if (result.data.success) {
          setShowModal(false);
          setShow(true);
          setToggle(true);
        } else {
          toast.warn(result.data.message);
        }
      })
      .catch((err) => {
        toast.warn(err.response.data.message);
      });
  };

  const timer = () => {
    const countdown = new Date("January 16,2024").getTime();
    let interval = setInterval(() => {
      const current = new Date().getTime();
      const remaining = countdown - current;

      const days = Math.floor(remaining / (1000 * 60 * 60 * 24));
      const hours = Math.floor(
        (remaining % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60),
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

  const TimerText = () => {
    return endText === 1 ? (
      JSON.stringify(new Date()) >
      JSON.stringify(new Date("31th January, 2025")) ? (
        <Start className="end">This event has already ended!</Start>
      ) : (
        <Start className="end">This event is going on!</Start>
      )
    ) : (
      <>
        <Start></Start>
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

  useEffect(() => {
    document.title = "TML";
    setLoading(true);
    setToggle(false);
    getTmlEvents(page, limit, team, name)
      .then((result) => {
        setResponse(result.data.data.result);
        setRes(result.data.data.result[index]);
        if (result.data.data.result[index].isGroupEvent === true) {
          setGrp(true);
        } else {
          setGrp(false);
        }

        setLoading(false);
        timer();
      })
      .catch((err) => {
        setResponse(null);
        setLoading(false);
      });
  }, [toggle, index]);

  useEffect(() => {
    setLoading(true);
    getLeaderboard()
      .then((result) => {
        setData(result.data.data);
        setLoading(false);
        setMaxPoints(result.data.data[0].points);
      })
      .catch((err) => {
        setData(null);
        setLoading(false);
        toast.warn(err.response.data.message);
      });
  }, []);
  return (
    <>
      {loading && <Loader />}
      {!grp ? (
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
          numberOfParticipants={res.numberOfParticipant}
          slug={slug}
          eventName={eventName}
        />
      )}
      {/* <TmlGstianPopUp
        showModal={showModal}
        setShowModal={setShowModal}
        register={Registration}
        eventName={eventName}
      /> */}
      <SuccessPopup show={show} setShow={setShow} eventName={eventName} />
      <Container>
        <TmlBanner>
          <TmlHeader src={AtrangBg} />
          <FlexDiv>
            <TmlLogo src={AtrangLogo} />
          </FlexDiv>
        </TmlBanner>
        <TmlDesc center>
          <SearchBox>
            <Div>
              <TitleContainer primary>
                <box-icon
                  name="calendar"
                  type="solid"
                  color="#fffefe"
                ></box-icon>
                <Parameter primary> Date</Parameter>
              </TitleContainer>
              <Parameter>30th - 31st January</Parameter>
            </Div>
            <Div>
              <TitleContainer primary>
                <box-icon name="map" type="solid" color="#fffefe"></box-icon>
                <Parameter primary> Venue</Parameter>
              </TitleContainer>
              <Parameter>SIES GST</Parameter>
            </Div>
            <Div>
              <Button href={ROUTES.TML_EVENTS}>Explore Events</Button>
            </Div>
          </SearchBox>
        </TmlDesc>
        {/* <Start className="slogan">#TML'23</Start> */}
        <AboutDesc>
          <TmlInfo>
            <Heading left>ATRANG</Heading>
            <Content>
              Atrang celebrates the vibrant spectrum of culture and creativity,
              bringing together diverse hues of talent and tradition.<br></br>
              From the rich tapestry of artistic expression to the dynamic
              energy of modern innovation, it illuminates every shade <br></br>
              of human achievement through captivating themes and unforgettable
              experiences.
            </Content>
          </TmlInfo>
          <TmlInfo>
            <BG src={AtrangSide} />
          </TmlInfo>
        </AboutDesc>
        <Desc>
          <Youtube
            src="https://www.youtube.com/embed/PkrsLmse-NA?si=d8j5MT-SjeniYiOy"
            frameBorder="0"
            allowfullscreen=""
            aria-hidden="false"
            tabindex="0"
          />
        </Desc>

        <Wrapper>
          {response && (
            <>
              <TitleContainer id="events" style={{ scrollMargin: "70px" }}>
                {<TmlIcon src={TmlIcon2} />}
                <Heading>TML Events</Heading>
                {<TmlIcon primary src={TmlIcon1} />}
              </TitleContainer>

              <CardWrap>
                {!response ? (
                  <></>
                ) : (
                  <>
                    {response.slice(0, 4).map((data, index) => {
                      return (
                        <TmlCard
                          index={index}
                          image={data.image}
                          location={data.location}
                          name={data.name}
                          slugTeam={data.createdBy.role.slug}
                          tag={data.createdBy.name}
                          body={data.body}
                          price={data.fee}
                          slug={data.slug}
                          startDate={data.eventDates.startDate}
                          regLink={data.registrationLink}
                          setShowModal={setShowModal}
                          setSlug={setSlug}
                          setEventName={setEventName}
                          toggle={toggle}
                          setIndex={setIndex}
                        />
                      );
                    })}
                  </>
                )}
              </CardWrap>
              <Desc center>
                <ButtonLight
                  onClick={() => navigate(`../tml/events`, { replace: false })}
                >
                  View More
                </ButtonLight>
              </Desc>
            </>
          )}
          <Wrapper>
            <TitleContainer id="events" style={{ scrollMargin: "70px" }}>
              {/* <TmlIcon src={TmlIcon2} /> */}
              <Heading>Lakshya Leaderboard</Heading>
              {/* <TmlIcon primary src={TmlIcon1} /> */}
            </TitleContainer>
            <Desc center row wrap>
              {data.slice(0, 3).map((data, index) => (
                <LeaderBoardCard
                  key={index}
                  branch={data.branch}
                  points={data.points}
                  rank={index + 1}
                />
              ))}
            </Desc>
            <Desc center>
              <ButtonLight
                onClick={() => navigate(ROUTES.LEADERBOARD, { replace: false })}
              >
                View More
              </ButtonLight>
            </Desc>
          </Wrapper>
          {/* <TitleContainer>
            <TmlIcon src={TmlIcon2} />
            <Heading>Our Sponsors</Heading>
            <TmlIcon primary src={TmlIcon1} />
          </TitleContainer>
          <Wrap>
            <marquee behavior="scroll" direction="left">
              <LogoWrap>
                <Logo src={Sponsor1}></Logo>
                <Logo src={Sponsor2}></Logo>
                <Logo src={Sponsor3}></Logo>
              </LogoWrap>
            </marquee>
            <Desc center>
              <ButtonLight
                primary
                onClick={() => navigate(`../tml/sponsors`, { replace: false })}
              >
                View More
              </ButtonLight>
            </Desc>
          </Wrap> */}
          <Map data-aos="fade-up">
            <Frame
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7543.104394394796!2d73.01942760712097!3d19.03944424643569!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c3db5e2c85cd%3A0xef26c52d7d73816e!2sSIES%20Graduate%20School%20of%20Technology!5e0!3m2!1sen!2sin!4v1597752442292!5m2!1sen!2sin"
              frameborder="0"
              allowfullscreen=""
              aria-hidden="false"
              tabindex="0"
            ></Frame>
          </Map>
          <ContactUs>
            <LandingPageTitle>
              Have any queries or suggestions?<br></br> Get in touch with us.
            </LandingPageTitle>
            <Cards primary>
              <ContactCard>
                <ContactIcon>
                  <img src={LocationImg} alt="blue line" />
                </ContactIcon>
                <Flex>
                  <Line src={RedLine} />
                  <CardText>
                    SIES GST, Nerul, Maharashtra, India 400602
                  </CardText>
                </Flex>
              </ContactCard>

              <ContactCard>
                <ContactIcon>
                  <img src={Call} alt="blue line" />
                </ContactIcon>
                <Flex>
                  <Line src={YellowLine} />
                  <div>
                    <a href="tel:+91 98338 75297">
                      <CardText>+91 98338 75297</CardText>
                    </a>
                    <a href="tel:+91 81047 28553">
                      <CardText>+91 81047 28553</CardText>
                    </a>
                  </div>
                </Flex>
              </ContactCard>

              <ContactCard>
                <ContactIcon>
                  <img src={Message} alt="blue line" />
                </ContactIcon>
                <Flex>
                  <Line src={BlueLine} />
                  <a href="mailto:council_tech@siesgst.ac.in">
                    <CardText max>council_tech@siesgst.ac.in</CardText>
                  </a>
                </Flex>
              </ContactCard>
            </Cards>
          </ContactUs>
        </Wrapper>
      </Container>
    </>
  );
}

export default TmlLandingPage;
