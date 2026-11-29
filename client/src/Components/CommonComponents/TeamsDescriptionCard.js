import React, { useState } from "react";
import styled from "styled-components";
import ImagePopup from "./ImagePopup";
import Instagram from "../../Images/CommonComponents/Instagram.svg";
import { useNavigate } from "react-router-dom";
import DOMPurify from "dompurify";

const TeamCard = styled.div`
  text-align: center;
  width: 290px;
  border-radius: 28px;
  border: 1.5px solid;
  border-color: ${(props) => props.theme.Colors.PlaceholderBorder};
`;

const TeamCoverImg = styled.img`
  width: 100%;
  cursor: pointer;
  height: 140px;
  border-radius: 28px 28px 0 0;
  object-fit: cover;
`;

const TeamSymbol = styled.img`
  cursor: pointer;
  width: 95px;
  height: auto;
  aspect-ratio: 1;
  object-fit: cover;
  border: 6px solid;
  border-color: ${(props) => props.theme.Colors.PageBg};
  border-radius: 50%;
  margin-top: -44.8px;
  z-index: 10;
  position: relative;
`;

const TeamTitle = styled.h1`
  cursor: pointer;
  color: ${(props) => props.theme.Colors.HeaderText};
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  font-weight: 700;
  font-size: 17.6px;
`;

const Description = styled.p`
  color: ${(props) => props.theme.Colors.BodyText};
  font-family: ${(props) => props.theme.Fonts.Inter};
  font-size: 12px;
  margin: 0 16px 16px;
  overflow: hidden;
  text-overflow: ellipsis;
  line-height: 18px;
  height: 108px;
`;

const PseudoProfile = styled.div`
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 35.2px;
  font-weight: 600;
  background: ${(props) => props.theme.Colors.PseudoProfile};
  color: white;
  width: 95px;
  height: auto;
  aspect-ratio: 1;
  object-fit: cover;
  border: 6px solid;
  border-color: ${(props) => props.theme.Colors.PageBg};
  border-radius: 50%;
  /* margin-top: -44.8px; */
  margin: -44.8px auto 4px;
  z-index: 10;
  position: relative;
`;

const LinkedinLogo = styled.a`
  height: 16px;
  width: 16px;
  & box-icon {
    fill: #0077b5;
    height: 16px;
    width: 16px;
  }
`;
const InstagramLogo = styled.a`
  height: 16px;
  width: 16px;
`;

const FbLogo = styled.a`
  height: 16px;
  width: 16px;
  & box-icon {
    fill: #3c5a9a;
    height: 16px;
    width: 16px;
  }
`;

const IconDiv = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 12px;
  gap: 15px;
`;
const EmailIcon = styled.a`
  cursor: pointer;
  height: 16px;
  width: 16px;
  & box-icon {
    fill: ${(props) => props.theme.Colors.LabelText};
    height: 16px;
    width: 16px;
  }
`;

const TeamsDescriptionCard = ({
  Backcover,
  Profile,
  Name,
  Slug,
  About,
  SocialProfiles,
  Email,
  Core,
}) => {
  const navigate = useNavigate();
  const [model, setModel] = useState(false);
  const [image, setImage] = useState("");
  const [isImageValid, setIsImageValid] = useState(true);
  return (
    <>
      {model && !Core && <ImagePopup setModel={setModel} Image={image} />}
      <TeamCard>
        <TeamCoverImg
          src={Backcover}
          onClick={() => {
            setImage(Backcover);
            setModel(true);
          }}
          alt=""
        />
        {Profile && isImageValid ? (
          <TeamSymbol
            src={Profile}
            onError={() => setIsImageValid(false)}
            onClick={() => {
              setImage(Profile);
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
        <TeamTitle
          onClick={() =>
            Core
              ? navigate(`../team/student-council`, { replace: false })
              : navigate(`../team/${Slug}`, { replace: false })
          }
        >
          {Name}
        </TeamTitle>
        {SocialProfiles &&
        (SocialProfiles.linkedin ||
          SocialProfiles.instagram ||
          SocialProfiles.facebook) ? (
          <IconDiv>
            {SocialProfiles.linkedin && (
              <LinkedinLogo href={SocialProfiles.linkedin} target="_blank">
                <box-icon name="linkedin" type="logo"></box-icon>
              </LinkedinLogo>
            )}
            {SocialProfiles.instagram && (
              <InstagramLogo href={SocialProfiles.instagram} target="_blank">
                <img src={Instagram} alt="Instagram Logo"></img>
              </InstagramLogo>
            )}
            {SocialProfiles.facebook && (
              <FbLogo href={SocialProfiles.facebook} target="_blank">
                <box-icon name="facebook" type="logo"></box-icon>
              </FbLogo>
            )}
          </IconDiv>
        ) : (
          !Core && (
            <IconDiv>
              <EmailIcon href={`mailto:${Email}`}>
                <box-Icon name="envelope" type="logo"></box-Icon>
              </EmailIcon>
            </IconDiv>
          )
        )}
        <Description
          onClick={() =>
            !Core && navigate(`../team/${Slug}`, { replace: false })
          }
          dangerouslySetInnerHTML={{
            __html: DOMPurify.sanitize(About, {
              ALLOWED_TAGS: [],
              KEEP_TEXT: true,
            }),
          }}
        />
      </TeamCard>
    </>
  );
};

export default TeamsDescriptionCard;
