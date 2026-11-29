import React, { useState, useEffect } from "react";
import { useSelector } from "react-redux";

import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import styled from "styled-components";
import "../Components/LandingPage.css";
import Hand from "../Images/Waving Hand.png";
import MicrosoftLogo from "../Images/Microsoft.svg";
import GoogleLogo from "../Images/Google.svg";
import HeaderPic from "../Images/Saly-1.png";
import About from "../Images/Tech-Team 25-26.jpg";
// import About from "../Images/Tech Team 22-23.jpg";
import PnCLogo from "../Images/PnC logo.png";
import EventsCard from "../Components/CommonComponents/EventsCard";
import Location from "../Images/Location.png";
import Call from "../Images/Call.png";
import Message from "../Images/Message.png";
// import FooterIcon from "../Components/Icon";
import NavTogglerImage from "../Images/CommonComponents/NavToggler.svg";
import RedLine from "../Images/Red.png";
import YellowLine from "../Images/Yellow.png";
import BlueLine from "../Images/Blue.png";
import WaveImg from "../Images/wave.png";
import * as ROUTES from "../Constants/routes";
import GoogleLogin from "react-google-login";
import MicrosoftLogin from "react-microsoft-login";
import { googleLogin, outlookLogin } from "../Services/authorization";
import { getEvent } from "./../Services/event";
import { login } from "../Redux/authorization";
import { toast } from "react-toastify";
const { REACT_APP_GOOGLE, REACT_APP_OUTLOOK, REACT_ENV, REACT_APP_GOOGLE_DEV } =
  process.env;
// import { useGoogleLogout } from "react-google-login";

const MainWrapper = styled.main`
  background: white;
  padding: 0;
  max-width: unset;
  scroll-padding: 10px;
`;

const Navbar = styled.div`
  width: 100%;
  height: 64px;
  display: flex;
  flex-direction: column;
  background: #001d2d;
  align-items: center;
  justify-content: center;
  position: sticky;
  top: 0px;
  z-index: 3;
  padding: 40px 0;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    flex-direction: row;
    justify-content: center;
    height: 60px;
  }
  &.active {
    background: #fff;
    box-shadow:
      0px 0px 100px rgba(0, 0, 0, 0.06),
      0px 17.1113px 34.9987px rgba(0, 0, 0, 0.0279534),
      0px 9.4682px 3.4133px rgba(0, 0, 0, 0.00917414);
  }
`;

const HeaderContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  width: 90%;
  /* max-width: 300px; */
  @media ${(props) => props.theme.MediaQueries.m.query} {
    max-width: 740px;
    flex-direction: row;
    align-items: center;
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    max-width: 1250px;
  }
`;

const HeaderLogo = styled.a`
  color: #bde7ff;
  font-weight: 800;
  font-size: 20.8px;
  font-family: ${(props) => props.theme.Fonts.Inter};
  &.colorChange {
    color: #043d5d;
  }
`;

const SubHeader = styled.div`
  display: flex;
  align-items: center;
  @media ${(props) => props.theme.MediaQueries.l.query} {
    justify-content: space-between;
  }
`;

const SubNav = styled.nav`
  display: flex;
  flex-direction: column;
  visibility: hidden;
  @media ${(props) => props.theme.MediaQueries.l.query} {
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    visibility: visible;
  }
`;

const NavLink = styled.a`
  cursor: pointer;
  color: #7395a8;
  font-weight: 500;
  font-size: 16px;
  font-family: ${(props) => props.theme.Fonts.Inter};
  color: "#317AA3";
  @media ${(props) => props.theme.MediaQueries.m.query} {
    display: block;
    padding: 0 10px;
    font-size: 18px;
  }
  &:hover {
    color: #bde7ff;
    // color: ${(props) => props.theme.Colors.Title};
  }
  &:active {
    color: #bde7ff;
    // color: ${(props) => props.theme.Colors.Title};
  }
  &.active {
    &:hover {
      color: #043d5d;
    }
    &:active {
      color: #043d5d;
    }
  }
`;

const Header = styled.section`
  width: 100%;
  height: 740px;
  background: #001d2d;
  border-radius: 0px 0px 80px 80px;
  display: flex;
  justify-content: center;
  margin: 0;
  padding: 0 20px;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    height: 480px;
    border-radius: 0;
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    height: 600px;
    padding: 0 30px;
  }
`;

const Wave = styled.img`
  display: none;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    display: block;
    width: 100%;
    height: 120px;
    margin: 0;
    padding: 0;
  }
`;

const Wrapper = styled.div`
  display: flex;
  flex-direction: column-reverse;
  flex-wrap: wrap;
  align-items: center;
  justify-content: flex-end;
  /* max-width: 300px; */
  @media ${(props) => props.theme.MediaQueries.m.query} {
    justify-content: center;
    flex-wrap: nowrap;
    max-width: 740px;
    flex-direction: row;
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    max-width: 1250px;
  }
`;

const Welcome = styled.div`
  /* width: 300px; */
  display: flex;
  flex-direction: column;
  justify-content: center;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    width: 400px;
    height: 300px;
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    width: 600px;
  }
`;
const Br = styled.br`
  display: block;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    display: none;
  }
`;
const Title = styled.h1`
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  font-size: 26px;
  font-style: normal;
  font-weight: 700;
  line-height: 50px;
  letter-spacing: 0.32px;
  text-align: left;
  color: #bde7ff;
  @media ${(props) => props.theme.MediaQueries.l.query} {
    font-size: 36px;
  }
`;

const FlexTitle = styled.div`
  display: flex;
`;

const Desc = styled.p`
  color: #6990a5;
  font-size: 16px;
  font-family: ${(props) => props.theme.Fonts.Inter};
  padding-bottom: 20px;
  line-height: 25px;
`;

const Button = styled.div`
  cursor: pointer;
  margin-left: 10px;
  padding: 5px 20px;
  background: #4198ff;
  border: 1px solid #4098ff;
  border-radius: 50px;
  color: #ffffff;
  font-weight: 600;
  font-size: 16px;
  display: flex;
  align-items: center;
  justify-content: space-around;
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  @media ${(props) => props.theme.MediaQueries.l.query} {
    /* width: 250px; */
    font-size: 18px;
  }
`;

const HeaderImg = styled.img`
  width: 320px;
  @media ${(props) => props.theme.MediaQueries.l.query} {
    width: 550px;
  }
`;

// ____________Landing Page Cards_________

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

//_________________Events____________________
const BodyTitle = styled.h1`
  text-align: center;
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  font-size: 26px;
  color: #043d5d;
  padding-bottom: 20px;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    padding-bottom: 0px;
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    font-size: 36px;
  }
`;

const Events = styled.section`
  display: flex;
  flex-direction: column;
  padding: 0 20px;
  @media ${(props) => props.theme.MediaQueries.l.query} {
    padding: 80px 30px 30px;
  }
`;

//Card content
const Container = styled.div`
  display: flex;
  justify-content: center;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    align-items: center;
    flex-direction: row;
    justify-content: space-around;
  }
`;

const EventDiv = styled.div`
  display: flex;
  flex-wrap: wrap;
  flex-direction: row;
  justify-content: space-evenly;
  align-items: center;
  margin-top: 30px;
  /* width: 300px; */
  @media ${(props) => props.theme.MediaQueries.m.query} {
    width: 740px;
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    width: 1250px;
    margin-top: 60px;
  }
`;

//_____________about us_____________________
const AboutUs = styled.section`
  margin-top: 30px;
  padding: 0 20px;
  display: flex;
  flex-direction: column-reverse;
  justify-content: center;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    max-width: 740px;
    padding-top: 60px;
    margin: 0 auto;
    flex-direction: row;
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    max-width: 1250px;
    padding: 80px 30px 30px;
    justify-content: space-between;
  }
`;

const LandingPageTitle = styled.h1`
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  font-size: 24px;
  font-weight: 700;
  color: #043d5d;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    font-size: 32px;
    padding-bottom: 5px;
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    font-size: 48px;
    padding: 0;
    font-weight: 700;
  }
`;

const LandingPageSubtitle = styled.h2`
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  font-size: 16px;
  color: ${(props) => (props.about ? "#4098FF" : "#FFC267")};
  @media ${(props) => props.theme.MediaQueries.l.query} {
    font-size: 20px;
  }
`;

const LandingPageCard = styled.div`
  position: relative;
  width: 260px;
  height: 260px;
  top: -85px;
  background: #fff;
  box-shadow:
    0px 79px 183px rgba(123, 167, 200, 0.14),
    0px 28.8363px 66.798px rgba(123, 167, 200, 0.0965974),
    0px 13.9995px 32.4292px rgba(123, 167, 200, 0.0778807),
    0px 6.86281px 15.8974px rgba(123, 167, 200, 0.0621193),
    0px 2.71357px 6.28585px rgba(123, 167, 200, 0.0434026);
  border-radius: 64px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-evenly;
  margin-bottom: 20px;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    top: -50px;
    width: 220px;
    height: 220px;
    padding: 10px;
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    top: -70px;
    width: 280px;
    height: 280px;
    padding: 0px;
  }
`;

const LandIcon = styled.a`
  & box-icon {
    width: 50px;
    height: 50px;
    @media ${(props) => props.theme.MediaQueries.m.query} {
      width: 40px;
      height: 40px;
    }
  }
`;
// Title
const CardTitle = styled.h2`
  width: 100%;
  color: #838383;
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  font-size: 20px;
  padding-bottom: 5px;
  text-align: center;
`;

const AboutImg = styled.img`
  width: 100%;
  border-radius: 30px;
  height: 95%;
  object-fit: cover;
  margin: 0 auto 30px auto;
  max-width: 400px;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    width: 40%;
    max-width: 450px;
    margin: 0;
    // aspect-ratio: 1;
  }
`;

const AboutDesc = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  margin: 0 auto;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    width: 50%;
  }
`;
const Content = styled.p`
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  font-weight: 500;
  font-size: 16px;
  line-height: 26px;
  color: #afafaf;
`;

//contact cards
const ContactUs = styled.section`
  padding: 30px 20px 0 20px;
  margin: 0 auto;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    max-width: 740px;
    padding: 60px 0 30px 0;
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    padding: 80px 30px 80px 30px;
    max-width: 1300px;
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
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  font-weight: 500;
  font-size: 16px;
  line-height: 26px;
  color: #afafaf;
  width: ${(props) => (props.max ? "100%" : "150px")};
  text-align: center;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    text-align: ${(props) => (props.primary ? "center" : "left")};
    width: 200px;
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

const Options = styled.div`
  cursor: pointer;
  position: absolute;
  top: 27px;
  display: flex;
  & box-icon {
    fill: ${(props) => props.theme.Colors.HeaderText};
    font-size: 12.8px;
  }
  /* @media ${(props) => props.theme.MediaQueries.m.query} {
    top: 20px;
  } */
`;

const LoginDiv = styled.button`
  cursor: pointer;
  text-align: center;
  padding: 10px 20px;
  background: #022a40;
  // background: ${(props) => props.theme.Colors.NavbarSideNavBg};
  border: 1px solid #4098ff;
  border-radius: 50px;
  display: flex;
  justify-content: center;
  align-items: center;
  @media ${(props) => props.theme.MediaQueries.s.query} {
    padding: 10px 30px;
  }
`;

const ButtonDiv = styled.div`
  display: flex;
  justify-content: flex-start;
  align-items: center;
  margin: 15px 0 0 0;
  @media ${(props) => props.theme.MediaQueries.xl.query} {
    margin: 0 0 0 15px;
  }
`;

const ButtonIcon = styled.img`
  height: 18px;
  width: 18px;
`;

const ButtonText = styled.p`
  margin: 0 0 0 10px;
  color: #bde7ff;
  // color: ${(props) => props.theme.Colors.HeaderText};
  font-family: ${(props) => props.theme.Fonts.Poppins};
  font-size: 14px;
`;

const Or = styled.p`
  margin: 0 10px;
  color: #bde7ff;
  // color: ${(props) => props.theme.Colors.HeaderText};
  font-family: ${(props) => props.theme.Fonts.Poppins};
  font-size: 16px;
  @media ${(props) => props.theme.MediaQueries.s.query} {
    margin: 0 20px;
  }
  @media ${(props) => props.theme.MediaQueries.m.query} {
    margin: 0 30px;
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    font-size: 18px;
  }
`;

const SideNavContainer = styled.nav`
  height: auto;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
`;

const SideNavLinkComponent = styled.a`
  display: flex;
  align-items: center;
  font-weight: 600;
  font-size: 14.4px;
  font-family: ${(props) => props.theme.Fonts.Inter};
  color: #317aa3;
  cursor: pointer;
  border-bottom: 1px solid #1d516f91;
  padding: 12px 10px;
  &:hover {
    color: #bde7ff;
    // color: ${(props) => props.theme.Colors.HeaderText};
  }
  & box-icon {
    height: 19px;
    width: 19px;
    margin-right: 8px;
    transition: width 0.3s;
    fill: ${(props) => props.theme.Colors.LabelText} !important;
  }
  &:hover box-icon {
    fill: ${(props) => props.theme.Colors.HeaderText} !important;
  }
  &.active {
    color: ${(props) => props.theme.Colors.HeaderText};
  }
  &.active box-icon {
    fill: ${(props) => props.theme.Colors.HeaderText} !important;
  }
`;

const SideNav = styled.div`
  position: fixed;
  top: 58px;
  left: -100%;
  height: 100vh;
  padding: 15px 0 15px 10px;
  background-color: #001d2d;
  box-shadow: 1px 0 0 rgba(22, 8, 43, 0.1);
  z-index: 100;
  width: 60%;
  transition: left 0.5s;

  &.toggleNav {
    left: 0;
  }

  @media ${(props) => props.theme.MediaQueries.l.query} {
    display: none;
  }
`;

const HeaderToggle = styled.img`
  width: 23px;
  height: 23px;
  cursor: pointer;
  margin-right: 11.2px;
  @media ${(props) => props.theme.MediaQueries.l.query} {
    display: none;
  }
`;

const More = styled.p`
  cursor: pointer;
  font-family: ${(props) => props.theme.Fonts.Inter};
  font-weight: 600;
  font-size: 16px;
  text-align: center;
  width: 200px;
  color: #4198ff;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    width: 270px;
  }
  @media ${(props) => props.theme.MediaQueries.xl.query} {
    width: auto;
  }
`;

const Logo = styled.img`
  width: 40px;
  height: auto;
  aspect-ratio: 1;
  object-fit: cover;
  margin-right: 10px;
  margin-top: -7px;
`;

const LandingPage = ({ onMsalInstanceChange }) => {
  let role;
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const auth = useSelector((state) => state.authorization);

  const [recentEvents, setRecentEvents] = useState([]);
  const [navOpen, setNavOpen] = useState(false);
  const [width, setWidth] = useState(
    window.innerWidth < 640
      ? 4
      : window.innerWidth < 768
        ? 2
        : window.innerWidth < 992
          ? 4
          : window.innerWidth < 1240
            ? 2
            : 4,
  );
  window.onresize = (e) => {
    setWidth(
      e.target.innerWidth < 640
        ? 4
        : e.target.innerWidth < 768
          ? 2
          : e.target.innerWidth < 992
            ? 4
            : e.target.innerWidth < 1240
              ? 2
              : 4,
    );
  };

  const handleGoogleLogin = async (googleData) => {
    googleLogin(googleData)
      .then((result) => {
        const role = result.data.data.roleModel; // use const, no external variable
        dispatch(login(result.data));

        // Faculty check first
        if (role.startsWith("Faculty")) {
          navigate(ROUTES.PERMISSIONDASHBOARD); // <-- add this route
        }
        // Existing routes
        else if (role === "Student") navigate(ROUTES.ACADEMICCALENDAR);
        else if (role === "Team") navigate(ROUTES.TEAMDASHBOARD);
        else if (role === "Railway") navigate(ROUTES.RAILWAYADMIN);
        else if (role === "Council") navigate(ROUTES.EVENTREPORTS);
        else if (role === "EventHead") navigate(ROUTES.EVENTS);
        else if (role === "RegDesk") navigate(ROUTES.TML_REGDESKDASHBOARD);
        else if (role === "Alumni") navigate(ROUTES.ALUMNIDASHBOARD);
        else if (role === "AlumniAdmin") navigate(ROUTES.EXPLOREPAGE);
      })
      .catch((err) => {
        if (err.response?.data?.message) toast.warn(err.response.data.message);
        else toast.warn("Login failed, please try again");
      });
  };

  const handleMicrosoftLogin = async (err, data, msal) => {
    if (err) {
      toast.warn("Login failed, please try again");
      toast.warn("Allow pop-ups and turn on third party cookies to sign in.");
      return;
    }
    outlookLogin(data)
      .then((result) => {
        onMsalInstanceChange(msal);
        const role = result.data.data.roleModel; // use const, no external variable
        dispatch(login(result.data));

        // Faculty check first
        if (role.startsWith("Faculty")) {
          navigate(ROUTES.PERMISSIONDASHBOARD); // <-- add this route
        }
        // Existing routes
        else if (role === "Student") navigate(ROUTES.EVENTS);
        else if (role === "Team") navigate(ROUTES.TEAMDASHBOARD);
        else if (role === "Railway") navigate(ROUTES.RAILWAYADMIN);
        else if (role === "EventHead") navigate(ROUTES.EVENTS);
        else if (role === "Council") navigate(ROUTES.EVENTREPORTS);
        else if (role === "RegDesk") navigate(ROUTES.TML_REGDESKDASHBOARD);
        else if (role === "Alumni") navigate(ROUTES.ALUMNIDASHBOARD);
      })
      .catch((err) => {
        if (err.response?.data?.message) toast.warn(err.response.data.message);
        else toast.warn("Login failed, please try again");
      });
  };

  const handleFailure = (err) => {
    if (
      err.error === "popup_closed_by_user" ||
      err.error === "idpiframe_initialization_failed"
    ) {
      toast.warn("Allow pop-ups and turn on third party cookies to sign in.");
    } else {
      toast.warn("Login failed, please try again");
    }
  };

  const handleClickOutside = () => navOpen && setNavOpen(false);

  useEffect(() => {
    document.title = "SIESGST Portal";
    getEvent()
      .then((result) => {
        setRecentEvents(result.data.data.recent);
      })
      .catch((err) => {
        toast.warn(err.response.data.message);
      });
  }, []);

  return (
    <MainWrapper>
      <Navbar>
        <HeaderContainer>
          <SubHeader>
            <Options>
              <HeaderToggle
                src={NavTogglerImage}
                alt="nav-toggler"
                onClick={() => setNavOpen(!navOpen)}
              />
              <Logo src={PnCLogo} alt="Logo" />
              <HeaderLogo href="#">SIESGST Portal</HeaderLogo>
            </Options>
            <SideNav className={navOpen ? "toggleNav" : null}>
              <SideNavContainer>
                <SideNavLinkComponent
                  href={ROUTES.TML_LANDING_PAGE}
                  onClick={() => {
                    handleClickOutside();
                  }}
                  activeClassName="active"
                >
                  TML
                </SideNavLinkComponent>
                <SideNavLinkComponent
                  onClick={() => {
                    handleClickOutside();
                    document.getElementById("events").scrollIntoView({
                      behavior: "smooth",
                    });
                  }}
                  activeClassName="active"
                >
                  Events
                </SideNavLinkComponent>
                <SideNavLinkComponent
                  href={ROUTES.TEAMS}
                  activeClassName="active"
                  onClick={handleClickOutside}
                >
                  Teams
                </SideNavLinkComponent>
                <SideNavLinkComponent
                  href={ROUTES.BLOGS_ALL}
                  activeClassName="active"
                  onClick={handleClickOutside}
                >
                  Blogs
                </SideNavLinkComponent>

                <SideNavLinkComponent
                  onClick={() => {
                    handleClickOutside();
                    document.getElementById("about").scrollIntoView({
                      behavior: "smooth",
                    });
                  }}
                  activeClassName="active"
                >
                  About
                </SideNavLinkComponent>
                <SideNavLinkComponent
                  onClick={() => {
                    handleClickOutside();
                    document.getElementById("contact").scrollIntoView({
                      behavior: "smooth",
                    });
                  }}
                  activeClassName="active"
                >
                  Contact
                </SideNavLinkComponent>
                <SideNavLinkComponent
                  onClick={() => {
                    navigate(ROUTES.USERREGISTRAION);
                    handleClickOutside();
                  }}
                  activeClassName="active"
                >
                  Register
                </SideNavLinkComponent>
                <SideNavLinkComponent
                  onClick={() => {
                    navigate(ROUTES.ALUMNIREGISTRATION);
                    handleClickOutside();
                  }}
                  activeClassName="active"
                >
                  Alumni Register
                </SideNavLinkComponent>
              </SideNavContainer>
            </SideNav>
          </SubHeader>

          <SubNav>
            <NavLink href={ROUTES.TML_LANDING_PAGE}> TML </NavLink>
            <NavLink
              onClick={() =>
                document.getElementById("events").scrollIntoView({
                  behavior: "smooth",
                })
              }
            >
              Events
            </NavLink>
            <NavLink href={ROUTES.TEAMS}> Teams </NavLink>
            <NavLink href={ROUTES.BLOGS_ALL}> Blogs </NavLink>
            <NavLink
              onClick={() =>
                document.getElementById("about").scrollIntoView({
                  behavior: "smooth",
                })
              }
            >
              About
            </NavLink>
            <NavLink
              onClick={() =>
                document.getElementById("contact").scrollIntoView({
                  behavior: "smooth",
                })
              }
            >
              Contact
            </NavLink>
            <Button onClick={() => navigate(ROUTES.USERREGISTRAION)}>
              Register
            </Button>
            <Button onClick={() => navigate(ROUTES.ALUMNIREGISTRATION)}>
              Alumni Register
            </Button>
          </SubNav>
        </HeaderContainer>
      </Navbar>
      <div
        style={navOpen ? { filter: "blur(0px)" } : null}
        onClick={handleClickOutside}
      >
        <Header id="">
          <Wrapper>
            <Welcome>
              <FlexTitle>
                <Title>
                  Welcome to Portal 2.0
                  <img src={Hand} width="36px" alt="Waving Hand emoji" />
                </Title>
              </FlexTitle>
              <Desc>
                A college portal that keeps you connected to the college from
                anywhere and everywhere!
              </Desc>
              <ButtonDiv>
                <GoogleLogin
                  clientId="762768919343-nupuvkq6iqso8gh92esvpa1dl6rgjmd4.apps.googleusercontent.com"
                  onSuccess={handleGoogleLogin}
                  onFailure={handleFailure}
                  cookiePolicy="single_host_origin"
                  render={(counter) => (
                    <LoginDiv
                      onClick={counter.onClick}
                      disabled={counter.disabled}
                      type="button"
                    >
                      <ButtonIcon src={GoogleLogo} alt="Google Logo" />
                      <ButtonText>Sign in</ButtonText>
                    </LoginDiv>
                  )}
                />
                <Or>OR</Or>
                <MicrosoftLogin
                  clientId="ae59662e-3b34-4b07-bdc6-3f7f257f49b6"
                  authCallback={handleMicrosoftLogin}
                  children={
                    <LoginDiv type="button">
                      <ButtonIcon src={MicrosoftLogo} />
                      <ButtonText>Sign in</ButtonText>
                    </LoginDiv>
                  }
                />
              </ButtonDiv>
            </Welcome>
            <HeaderImg
              src={HeaderPic}
              alt="Girl working on a laptop sitting on a rocket"
            />
          </Wrapper>
        </Header>
        <Wave src={WaveImg} alt="wave" />

        <Cards>
          <LandingPageCard>
            <LandIcon>
              <box-icon name="calendar-alt" color="#ffc267" />
            </LandIcon>
            <div>
              <CardTitle>Events</CardTitle>
              <CardText primary>
                Stay on track with all the events occurring right within SIES
                GST so that you don't miss out on those valuable memories.
              </CardText>
            </div>
          </LandingPageCard>
          <LandingPageCard>
            <LandIcon>
              <box-icon name="group" type="solid" color="#4098ff" />
            </LandIcon>
            <div>
              <CardTitle>Teams</CardTitle>
              <CardText primary>
                Meet all the teams who are the driving force towards our
                institute's success.
              </CardText>
            </div>
          </LandingPageCard>
          <LandingPageCard>
            <LandIcon>
              <box-icon name="heart" type="solid" color="#ff6779" />
            </LandIcon>
            <div>
              <CardTitle>Blogs</CardTitle>
              <CardText primary>
                Pick your favorite flavor and indulge in any of these profound
                blogs written by our very own GSTians.
              </CardText>
            </div>
          </LandingPageCard>
        </Cards>

        <Events id="events">
          <BodyTitle>Recent Events</BodyTitle>
          <Container>
            <EventDiv>
              {recentEvents.slice(0, width).map((event, index) => (
                <EventsCard
                  image={event.image}
                  title={event.name}
                  body={event.eventDates.startDate}
                  slug={event.slug}
                  key={index}
                />
              ))}
              <More onClick={() => navigate(ROUTES.EVENTS)}>
                View More -{">"}{" "}
              </More>
            </EventDiv>
          </Container>
        </Events>

        <AboutUs id="about">
          <AboutImg src={About} />
          <AboutDesc>
            <LandingPageSubtitle about>ABOUT US</LandingPageSubtitle>
            <LandingPageTitle>The Technical Team, SIESGST</LandingPageTitle>
            <Content>
              Our main motto is to follow the transaction 'Information-&gt;
              Knowledge-&gt; Wisdom': We strive to share technical 'information'
              with everyone, convert this information to 'knowledge' by
              implementing it, and finally add to our 'wisdom' by improving
              those implementations on a constant basis. A team that believes in
              sharing and experimenting while never ceasing to demonstrate its
              love for technology.
            </Content>
          </AboutDesc>
        </AboutUs>

        <ContactUs id="contact">
          <LandingPageSubtitle>CONTACT US</LandingPageSubtitle>
          <LandingPageTitle>
            Have any queries or suggestions? Get in touch with us.
          </LandingPageTitle>
          <Cards primary>
            <ContactCard>
              <ContactIcon>
                <img src={Location} alt="blue line" />
              </ContactIcon>
              <Flex>
                <Line src={RedLine} />
                <CardText>SIES GST, Nerul, Maharashtra, India 400602</CardText>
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
      </div>
    </MainWrapper>
  );
};

export default LandingPage;
