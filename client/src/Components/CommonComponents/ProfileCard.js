import React, { useState } from "react";
import styled from "styled-components";
import ImagePopup from "./ImagePopup";
import * as ROUTES from "../../Constants/routes";
import { useNavigate } from "react-router-dom";

const Card = styled.div`
  border: 1.5px solid ${(props) => props.theme.Colors.PlaceholderBorder};
  width: 180px;
  height: 240px;
  top: 2472px;
  border-radius: 28px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-evenly;
  /* margin-bottom: 20px; */
  &.developer {
    padding: 20px;
    width: 200px;
    height: 250px;
  }
  &.teamcard {
    padding-top: 20px;
    height: 220px;
  }
`;

const ProfilePic = styled.img`
  object-fit: cover;
  cursor: pointer;
  width: 69px;
  height: 69px;
  top: 2225px;
  border-radius: 54.5px;
  &.developer {
    width: 100px;
    height: 100px;
  }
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
  &.developer {
    margin-top: 15px;
  }
`;

const Role = styled.h5`
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  font-weight: 500;
  font-size: 14px;
  line-height: 26px;
  color: ${(props) =>
    props.year ? props.theme.Colors.LabelText : props.theme.Colors.BodyText};
  text-align: center;
`;

const Social = styled.div`
  display: flex;
  height: 28px;
`;
const GithubLogo = styled.a`
  padding-right: 10px;
  & box-icon {
    fill: ${(props) => props.theme.Colors.GithubBg} !important;
  }

  &.organizer {
    display: none;
  }

  &.no-padding {
    padding: 0;
  }
`;
const LinkedinLogo = styled.a`
  &.organizer {
    display: none;
  }
`;

const WhatsappLogo = styled.a`
  &.winner {
    display: none;
  }
`;

const PseudoProfile = styled.div`
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 35.2px;
  font-weight: 500;
  background: ${(props) => props.theme.Colors.PseudoProfile};
  color: white;
  width: 69px;
  height: 69px;
  border-radius: 54.5px;
  &.developer {
    font-size: 45px;
    width: 100px;
    height: 100px;
  }
`;
const EmailIcon = styled.a`
  cursor: pointer;
  & box-icon {
    fill: ${(props) => props.theme.Colors.LabelText};
    // it should be labeltext
  }
`;

const ProfileCard = ({
  Name,
  RoleName,
  winner,
  organizer,
  ProfileImage,
  Whatsapp,
  SocialProfiles,
  isGstian,
  slug,
  developer,
  teamcard,
  eachTeam,
  studentTeam,
  email,
  student,
  alumni,
}) => {
  let card;
  const navigate = useNavigate();
  const [model, setModel] = useState(false);
  const [isImageValid, setIsImageValid] = useState(true);
  if (isGstian) {
    card = (
      <>
        {ProfileImage.profile && isImageValid ? (
          <ProfilePic
            className={developer ? "developer" : null}
            src={ProfileImage.profile}
            onError={() => setIsImageValid(false)}
            onClick={() => {
              setModel(true);
            }}
          />
        ) : (
          <>
            <PseudoProfile
              className={developer ? "developer" : null}
              dangerouslySetInnerHTML={{
                __html: Name.toUpperCase().split("")[0],
              }}
            />
          </>
        )}
        <div>
          <ProfileText
            className={developer ? "developer" : null}
            onClick={() =>
              teamcard
                ? navigate(`${ROUTES.EACHTEAM.split(":")[0]}${slug}`, {
                    replace: false,
                  })
                : alumni
                ? navigate(`${ROUTES.ALUMNIPROFILE.split(":")[0]}${slug}`)
                : navigate(`${ROUTES.PROFILE.split(":")[0]}${slug}`, {
                    replace: false,
                  })
            }
          >
            {Name}
          </ProfileText>
          {!winner &&
            (student ? (
              RoleName.currentPosition ? (
                <Role>{RoleName.currentPosition}</Role>
              ) : (
                <Role>Student</Role>
              )
            ) : studentTeam ? (
              RoleName.position ? (
                <Role>{RoleName.position}</Role>
              ) : (
                <Role>Student</Role>
              )
            ) : null)}
          {!winner && (alumni ? <Role>Alumni</Role> : null)}
          {RoleName.year && teamcard && <Role year>{RoleName.year}</Role>}
          {winner ? <>{RoleName && <Role>{RoleName}</Role>}</> : <></>}
        </div>
      </>
    );
  } else {
    card = (
      <>
        <PseudoProfile
          dangerouslySetInnerHTML={{ __html: Name.toUpperCase().split("")[0] }}
          className={developer ? "developer" : null}
        />
        <div>
          <ProfileText>{Name}</ProfileText>
          {RoleName.position ? (
            <Role>{RoleName.position}</Role>
          ) : (
            <Role>Student</Role>
          )}
          {winner ? <>{RoleName && <Role>{RoleName}</Role>}</> : <></>}
        </div>
      </>
    );
  }

  return (
    <>
      {model && (
        <ImagePopup
          model={model}
          setModel={setModel}
          Image={ProfileImage.profile}
        />
      )}
      <Card className={developer ? "developer" : teamcard ? "teamcard" : null}>
        {card}
        <Social>
          {SocialProfiles && SocialProfiles.github && (
            <GithubLogo
              href={SocialProfiles.github}
              target="_blank"
              className={
                (SocialProfiles.linkedin ? null : "no-padding",
                organizer ? "organizer" : null)
              }
            >
              <box-icon type="logo" name="github"></box-icon>
            </GithubLogo>
          )}
          {SocialProfiles && SocialProfiles.linkedin && (
            <LinkedinLogo
              href={SocialProfiles.linkedin}
              target="_blank"
              className={organizer ? "organizer" : null}
            >
              <box-icon
                name="linkedin-square"
                type="logo"
                color="#0077b5"
              ></box-icon>
            </LinkedinLogo>
          )}

          {SocialProfiles &&
            !eachTeam &&
            !SocialProfiles.github &&
            !SocialProfiles.linkedin && (
              <EmailIcon href={`mailto:${email}`}>
                <box-Icon name="envelope" type="logo"></box-Icon>
              </EmailIcon>
            )}

          {Whatsapp && (
            <WhatsappLogo
              href={"https://wa.me/+91" + String(Whatsapp)}
              target="_blank"
              className={winner ? "winner" : null}
            >
              <box-icon type="logo" name="whatsapp" color="#25D366"></box-icon>
            </WhatsappLogo>
          )}
        </Social>
      </Card>
    </>
  );
};

export default ProfileCard;
