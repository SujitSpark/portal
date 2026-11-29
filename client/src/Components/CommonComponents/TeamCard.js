import styled from "styled-components";
import Instagram from "../../Images/CommonComponents/Instagram.svg";
import { useNavigate } from "react-router-dom";
import * as ROUTES from "../../Constants/routes";
import { useState } from "react";
const MainWrapper = styled.div`
  text-align: center;
  margin-bottom: 20px !important;
  margin-top: 10px !important;
  width: 300px;
  height: 400px;
  margin: 0 auto;
  border-radius: 28px;
  border: 1.5px solid;
  border-color: ${(props) => props.theme.Colors.PlaceholderBorder};
  @media ${(props) => props.theme.MediaQueries.l.query} {
    height: 380px;
  }
`;

const TeamCoverImg = styled.img`
  cursor: pointer;
  width: 100%;
  border-radius: 28px 28px 0 0;
  height: 160px;
  padding: 0px;
  object-fit: cover;
`;

const TeamSymbol = styled.img`
  width: 123px;
  height: 123px;
  border: 6px solid;
  border-color: ${(props) => props.theme.Colors.PageBg};
  border-radius: 50%;
  margin-top: -64px;
  position: relative;
  z-index: 10;
  object-fit: cover;
  cursor: pointer;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    width: 90px;
    height: 90px;
    margin-top: -48px;
  }
`;

const TeamTitle = styled.h1`
  cursor: pointer;
  color: ${(props) => props.theme.Colors.HeaderText};
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  font-weight: bold;
  font-size: 22px;
  padding: 0 5px;
`;

const IconDiv = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 8px;
  gap: 20.8px;
  margin: 0 8px 5px 8px;
`;

const FlexDiv = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  padding-bottom: 5px;
  /* margin-left: 10px; */
  &.members {
    margin-left: 16px;
  }
`;

const TeamPhoto = styled.img`
  width: 40px;
  height: 40px;
  aspect-ratio: 1;
  object-fit: cover;
  border: 4px solid;
  border-color: ${(props) => props.theme.Colors.PageBg};
  border-radius: 50%;
  margin-left: -16px;
`;

const MemberCount = styled.h2`
  color: ${(props) => props.theme.Colors.CardBorder};
  font-family: ${(props) => props.theme.Fonts.Inter};
  font-weight: 500;
  font-size: 12px;
  @media ${(props) => props.theme.MediaQueries.l.query} {
    font-size: 14px;
  }
`;

const LinkedinLogo = styled.a`
  & box-icon {
    fill: #0077b5;
  }
`;
const InstagramLogo = styled.a``;

const FbLogo = styled.a`
  & box-icon {
    fill: #3c5a9a;
  }
`;

const GroupIcon = styled.span`
  & box-icon {
    fill: #ffc267;
    height: 22.4px;
    margin-right: 3.2px;
  }
`;

const PseudoProfile = styled.div`
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 16px;
  font-weight: 500;
  background: ${(props) => props.theme.Colors.PseudoProfile};
  color: white;
  width: 40px;
  height: 40px;
  aspect-ratio: 1;
  border: 4px solid;
  border-color: ${(props) => props.theme.Colors.PageBg};
  border-radius: 50%;
  margin-left: -16px;
`;

const PseudoTeamProfile = styled.div`
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 35.2px;
  font-weight: 500;
  background: ${(props) => props.theme.Colors.PseudoProfile};
  color: white;
  height: auto;
  aspect-ratio: 1;
  object-fit: cover;
  margin: -66px auto 0;

  width: 123px;
  border: 6px solid;
  border-color: ${(props) => props.theme.Colors.PageBg};
  border-radius: 50%;
  position: relative;
  z-index: 10;
  @media ${(props) => props.theme.MediaQueries.l.query} {
    width: 90px;
    height: 90px;
    margin: -50px auto 0;
  }
`;

const EmailIcon = styled.a`
  cursor: pointer;
  & box-icon {
    fill: ${(props) => props.theme.Colors.LabelText};
  }
`;

const TeamCard = ({ team, count, teamMember, setImage, setModel }) => {
  const navigate = useNavigate();
  const [isImageValid, setIsImageValid] = useState(true);
  return (
    <>
      <MainWrapper>
        <TeamCoverImg
          src={team.backcover}
          onClick={() => {
            setImage(team.backcover);
            setModel(true);
          }}
          alt=""
        />
        {team.createdBy.profile && isImageValid? (
          <TeamSymbol
            src={team.createdBy.profile}
            onError={() => setIsImageValid(false)}
            onClick={() => {
              setImage(team.createdBy.profile);
              setModel(true);
            }}
            alt=""
          />
        ) : (
          <>
            <PseudoTeamProfile
              dangerouslySetInnerHTML={{
                __html: team.createdBy.name.toUpperCase().split("")[0],
              }}
            />
          </>
        )}
        <TeamTitle
          onClick={() => {
            navigate(`${ROUTES.EACHTEAM.split(":")[0]}${team.slug}`, { replace: false });
          }}
        >
          {team.createdBy.name}
        </TeamTitle>

        {team.socialProfile.linkedin ||
        team.socialProfile.instagram ||
        team.socialProfile.facebook ? (
          <IconDiv>
            {team.socialProfile.linkedin && (
              <LinkedinLogo href={team.socialProfile.linkedin}>
                <box-icon name="linkedin" type="logo"></box-icon>
              </LinkedinLogo>
            )}
            {team.socialProfile.instagram && (
              <InstagramLogo
                href={team.socialProfile.instagram}
                target="_blank"
              >
                <img src={Instagram} alt="Instagram Logo"></img>
              </InstagramLogo>
            )}
            {team.socialProfile.facebook && (
              <FbLogo href={team.socialProfile.facebook}>
                <box-icon name="facebook" type="logo"></box-icon>
              </FbLogo>
            )}
          </IconDiv>
        ) : (
          <IconDiv>
            <EmailIcon href={`mailto:${team.createdBy.email}`}>
              <box-Icon name="envelope" type="logo"></box-Icon>
            </EmailIcon>
          </IconDiv>
        )}

        <FlexDiv className="members">
          {teamMember.slice(0, 5).map((teamMember, index) => {
            return teamMember.member.profile ? (
              <TeamPhoto src={teamMember.member.profile} alt="" key={index} />
            ) : (
              <>
                <PseudoProfile
                  dangerouslySetInnerHTML={{
                    __html: teamMember.member.name.toUpperCase().split("")[0],
                  }}
                  key={index}
                />
              </>
            );
          })}
        </FlexDiv>
        <FlexDiv>
          <GroupIcon>
            <box-icon type="solid" name="group"></box-icon>
          </GroupIcon>
          <MemberCount>{count} members</MemberCount>
        </FlexDiv>
      </MainWrapper>
    </>
  );
};

export default TeamCard;
