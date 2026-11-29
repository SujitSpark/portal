import React, { useState } from "react";
import styled from "styled-components";
import ImagePopup from "./ImagePopup";
import * as ROUTES from "../../Constants/routes";
import { useNavigate } from "react-router-dom";
import image from "../../Images/Profile.jpg";
import { useSelector } from "react-redux";

const Card1 = styled.div`
  position: relative;
  border: 1.5px solid ${(props) => props.theme.Colors.Card};
  width: 190px;
  height: 240px;
  border-radius: 25px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-evenly;
  padding-top: 20px;
  padding-right: 8px;
`;

const Card2 = styled.div`
  position: absolute;
  border: 1.5px solid ${(props) => props.theme.Colors.GithubBg};
  width: 190px;
  height: 240px;
  border-radius: 25px;
  top: 6px;
  left: -8px;
  z-index: 0;
`;

const ProfilePic = styled.img`
  object-fit: cover;
  cursor: pointer;
  /* margin-top: 30px; */
  border-radius: 50%;
  width: 90px;
  height: 90px;
  z-index: 10;
`;

const ProfileText = styled.h2`
  cursor: pointer;
  width: 150px;
  color: ${(props) => props.theme.Colors.HeaderText};
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  font-size: 16px;
  text-align: center;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  z-index: 1;
`;

const Role = styled.h5`
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  font-weight: 500;
  font-size: 14px;
  color: ${(props) => props.theme.Colors.BodyText};
  text-align: center;
`;

const Social = styled.div`
  display: flex;
  height: 28px;
  z-index: 1;
`;
const GithubLogo = styled.a`
  padding-right: 10px;
  & box-icon {
    fill: ${(props) => props.theme.Colors.GithubBg} !important;
  }
`;
const LinkedinLogo = styled.a``;

const PseudoProfile = styled.div`
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 35.2px;
  font-weight: 500;
  background: ${(props) => props.theme.Colors.PseudoProfile};
  color: white;
  width: 90px;
  height: 90px;
  border-radius: 54.5px;
`;
const EmailIcon = styled.a`
  cursor: pointer;
  & box-icon {
    fill: ${(props) => props.theme.Colors.LabelText};
  }
`;

const CoreMember = ({ Name, role, Profile, SocialProfiles, slug, email }) => {
  const user = useSelector((state) => state.user);
  const navigate = useNavigate();
  const [model, setModel] = useState(false);

  return (
    <>
      {model && (
        <ImagePopup model={model} setModel={setModel} Image={Profile} />
      )}
      <Card1>
        <Card2></Card2>
        {Profile ? (
          <ProfilePic
            src={Profile}
            onClick={() => {
              setModel(true);
            }}
          />
        ) : (
          <>
            <PseudoProfile
              dangerouslySetInnerHTML={{
                __html: Name.toUpperCase().split("")[0],
              }}
            />
          </>
        )}
        <ProfileText
          onClick={() =>
            user.isLoggedIn &&
            navigate(`${ROUTES.PROFILE.split(":")[0]}${slug}`, {
              replace: false,
            })
          }
        >
          {Name}
        </ProfileText>
        <Role>{role}</Role>
        <Social>
          {SocialProfiles &&
          (SocialProfiles.github || SocialProfiles.linkedin) ? (
            <>
              {SocialProfiles.github && (
                <GithubLogo href={SocialProfiles.github} target="_blank">
                  <box-icon type="logo" name="github"></box-icon>
                </GithubLogo>
              )}
              {SocialProfiles.linkedin && (
                <LinkedinLogo href={SocialProfiles.linkedin} target="_blank">
                  <box-icon
                    name="linkedin-square"
                    type="logo"
                    color="#0077b5"
                  ></box-icon>
                </LinkedinLogo>
              )}
            </>
          ) : (
            <>
              {email && (
                <EmailIcon href={`mailto:${email}`}>
                  <box-Icon name="envelope" type="logo"></box-Icon>
                </EmailIcon>
              )}
            </>
          )}
        </Social>
      </Card1>
    </>
  );
};

export default CoreMember;
