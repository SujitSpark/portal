import React, { useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import styled from "styled-components";
import Popup from "../Components/Popup";
import DOMPurify from "dompurify";
import * as ROUTES from "../Constants/routes";

const CardContainer = styled.div`
  position: relative;
  border: 1px solid ${(props) => props.theme.Colors.PlaceholderBorder};
  border-radius: 20px;
  margin: 0 20px;
  margin-bottom: 20px;
  padding-bottom: 40px;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    margin: 30px auto;
    max-width: 700px;
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    max-width: 800px;
  }
`;

const FlexDiv = styled.div`
  display: flex;
  flex-wrap: wrap;
  &.disabled {
    justify-content: ${(props) => (props.space ? "space-between" : null)};
  }
  align-items: center;
  padding: 7.2px;
  @media ${(props) => props.theme.MediaQueries.l.query} {
    padding-left: 17px;
    margin-top: ${(props) => (props.space ? "10px" : null)};
  }
`;

const Logo = styled.img`
  object-fit: cover;
  border-radius: 50%;
  width: 40px;
  height: 40px;
`;

const Name = styled.h1`
  cursor: pointer;
  font-family: ${(props) => props.theme.Fonts.Inter};
  font-size: 16px;
  font-weight: normal;
  padding-left: 11.2px;
  margin-bottom: 5px;
  display: flex;
  align-items: center;
  padding-top: 4px;
  /* color: ${(props) => props.theme.Colors.GithubBg}; */
  color: ${(props) => props.theme.Colors.BlogAuthor};
  &.graduate box-icon {
    fill: #0095f6;
    margin-left: 3px;
    margin-top: 3px;
    width: 23px;
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    font-size: 18px;
  }
`;

const Time = styled.p`
  font-family: ${(props) => props.theme.Fonts.Inter};
  font-weight: 500;
  font-size: 12px;
  padding-right: 9.6px;
  padding-left: 20px;
  color: ${(props) => props.theme.Colors.BodyText};
  @media ${(props) => props.theme.MediaQueries.l.query} {
    padding-right: 22px;
  }
`;

const For = styled.p`
  font-family: ${(props) => props.theme.Fonts.Inter};
  font-weight: 500;
  font-size: 14px;
  padding-left: 16px;
  padding-right: ${(props) => (props.year ? "35.2px" : "16px")};
  margin-top: 10px;
  margin-bottom: 0;
  color: ${(props) => props.theme.Colors.HeaderText};
  @media ${(props) => props.theme.MediaQueries.l.query} {
    margin-left: 8px;
  }
`;

const Tag = styled.p`
  border: 1px solid ${(props) => props.theme.Colors.PlaceholderBorder};
  border-radius: 23.5px;
  font-family: ${(props) => props.theme.Fonts.Inter};
  font-weight: 500;
  font-size: 14px;
  padding: 3px 15px;
  margin-left: 8px;
  margin-top: 10px;
  margin-bottom: 0;
  color: ${(props) => props.theme.Colors.HeaderText};
`;

const Image = styled.img`
  width: 100%;
  margin: 20px 0;
`;

const Title = styled.h1`
  font-family: ${(props) => props.theme.Fonts.Inter};
  font-weight: 500;
  font-size: 16px;
  padding-left: 20px;
  /* color: ${(props) => props.theme.Colors.HeaderText}; */
  color: ${(props) => props.theme.Colors.GithubBg};
  @media ${(props) => props.theme.MediaQueries.l.query} {
    padding-left: 35px;
    font-size: 18px;
  }
`;

const Content = styled.div`
  font-family: ${(props) => props.theme.Fonts.Inter};
  font-size: 14px;
  line-height: 25px;
  padding: 10px 20px 0 20px;
  overflow-wrap: break-word;
  color: ${(props) => props.theme.Colors.BodyText};
  @media ${(props) => props.theme.MediaQueries.l.query} {
    font-size: 16px;
    line-height: 32px;
    padding-left: 35px;
  }
  display: -webkit-box;
  -webkit-line-clamp: 16;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

const LinkDiv = styled.div`
  margin-top: 20px;
  display: flex;
`;

const LinkTag = styled.a`
  padding-left: 20px;
  cursor: pointer;
  &:hover {
    text-decoration: underline;
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    padding-left: 35px;
  }
  & box-icon {
    fill: #959aac; 
    transform: rotate(-50deg);
    padding-bottom: 8px;
  }
`;

const Div = styled.div`
  padding-right: 20px;
`;

const Link = styled.a`
  word-break: break-all;
  cursor: pointer;
  &:hover {
    text-decoration: underline;
  }
  font-family: ${(props) => props.theme.Fonts.Inter};
  font-style: normal;
  font-weight: normal;
  font-size: 12px;
  color: #4198ff; 
  @media ${(props) => props.theme.MediaQueries.l.query} {
    font-size: 14px;
  }
`;

const OptionListDiv = styled.ul`
  position: absolute;
  background-color: none;
  width: 220px;
  z-index: 0;
  display: none;
  text-align: left;
  margin-left: -180px;
  transition: all 0.1s;
`;

const Options = styled.div`
  &.disabled {
    display: none;
  }
  cursor: pointer;
  z-index: 2;
  position: absolute;
  top: 20px;
  right: 20px;
  & box-icon {
    fill: ${(props) => props.theme.Colors.PlaceholderText};
    font-size: 12.8px;
  }
  @media ${(props) => props.theme.MediaQueries.m.query} {
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
  }

  &:hover ${OptionListDiv} {
    display: block;
  }
`;

const OptionList = styled.li`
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
  &.delete box-icon {
    fill: #ff5d61;
  }
`;

const OptionContent = styled.a`
  font-size: 12.8px;
  color: ${(props) => props.theme.Colors.HeaderText};

  &.delete {
    color: #ff5d61;
  }
`;

const PseudoProfile = styled.div`
  background: ${(props) => props.theme.Colors.PseudoProfile};
  display: inline-block;
  font-size: 16px;
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  font-weight: 600;
  line-height: 35px;
  text-align: center;
  color: white;
  width: 33px;
  height: 33px;
  border-radius: 50%;
  @media ${(props) => props.theme.MediaQueries.l.query} {
    width: 40px;
    height: 40px;
    font-size: 22.4px;
    line-height: 40px;
  }
`;

const ReadMore = styled.a`
  color: ${(props) => props.theme.Colors.Load};
  font-family: ${(props) => props.theme.Fonts.Inter};
  cursor: pointer;
  padding: 0 40px 0 20px;
  float: right;
  font-size: 13px;
  display: ${(props) => (props.less ? "none" : null)};
  @media ${(props) => props.theme.MediaQueries.l.query} {
    font-size: 15px;
  }
`;

const AnnounceCard = ({
  delTitle,
  handleDelete,
  buttonPop,
  setButtonPop,
  deleteCard,
  name,
  profile,
  year,
  branch,
  time,
  title,
  content,
  img,
  link,
  disabled,
  slug,
  index,
  roleModel,
}) => {
  let navigate = useNavigate();
  const user = useSelector((state) => state.user);

  return (
    <>
      <CardContainer>
        <FlexDiv space className={`${disabled ? "disabled" : "enabled"}`}>
          <FlexDiv>
            {profile ? (
              <Logo src={profile} alt=""></Logo>
            ) : (
              <PseudoProfile
                dangerouslySetInnerHTML={{ __html: name.split("")[0] }}
              />
            )}
            <Name
              className="graduate"
              onClick={() => {
                if (roleModel === "Alumni") {
                  navigate(`${ROUTES.ALUMNIPROFILE.split(":")[0]}${slug}`, {
                    replace: false,
                  });
                } else {
                  navigate(`${ROUTES.EACHTEAM.split(":")[0]}${slug}`, {
                    replace: false,
                  });
                }
              }}
            >
              {name}
              {roleModel === "Alumni" && (
                <box-icon type="solid" name="graduation" size="sm"></box-icon>
              )}
            </Name>
          </FlexDiv>
          <Time className={`${disabled ? "disabled" : "enabled"}`}>{time}</Time>
          <Options className={`${disabled ? "disabled" : "enabled"}`}>
            <box-icon name="dots-vertical-rounded"></box-icon>
            <OptionListDiv>
              <OptionList
                // onClick={() =>
                //   navigate(`../announcements/update/${slug}`, {
                //     replace: false,
                //   })
                // }
                onClick={() => {
                  if (roleModel === "Alumni") {
                    console.log("Alumni");
                    navigate(`../alumni/update/internship/${slug}`, {
                      replace: false,
                    });
                  } else {
                    console.log("else");
                    navigate(`../announcements/update/${slug}`, {
                      replace: false,
                    });
                  }
                }}
              >
                <box-icon type="solid" name="pencil"></box-icon>
                <OptionContent>
                  {user.role === "Alumni"
                    ? "Edit Internship"
                    : "Edit Announcement"}
                </OptionContent>
              </OptionList>
              <OptionList
                type="submit"
                onClick={() => handleDelete()}
                className="delete"
              >
                <box-icon type="solid" name="trash-alt"></box-icon>
                <OptionContent className="delete">
                  Delete Announcement
                </OptionContent>
              </OptionList>
            </OptionListDiv>
          </Options>
        </FlexDiv>
        <FlexDiv>
          <For>For</For>
          {year.map((year, key) => {
            return <Tag key={key}>{year}</Tag>;
          })}
          {branch.map((branch, key) => {
            return <Tag key={key}>{branch}</Tag>;
          })}
          {roleModel === "Alumni" && <Tag>Internship</Tag>}
        </FlexDiv>
        <Image src={img} alt=""></Image>
        <Title>{title}</Title>
        {link && (
          <LinkDiv>
            <div>
              <LinkTag href={link} target="_blank">
                <box-icon name="paperclip"></box-icon>
              </LinkTag>
            </div>
            <Div>
              <Link href={link}>{link}</Link>
            </Div>
          </LinkDiv>
        )}
        <Content
          style={{ lineHeight: "25px" }}
          id={`content-${index}`}
          dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(content) }}
        ></Content>
        {document.getElementById(`content-${index}`) &&
          document.getElementById(`content-${index}`).offsetHeight /
            parseInt(
              document.getElementById(`content-${index}`).style.lineHeight
            ) >
            16 && (
            <>
              <ReadMore
                id={`read-more-${index}`}
                onClick={() => {
                  document.getElementById(
                    `content-${index}`
                  ).style.webkitLineClamp = "unset";
                  document.getElementById(`read-more-${index}`).style.display =
                    "none";
                  document.getElementById(`read-less-${index}`).style.display =
                    "block";
                }}
              >
                Read more
              </ReadMore>
              <ReadMore
                less
                id={`read-less-${index}`}
                onClick={() => {
                  document.getElementById(
                    `content-${index}`
                  ).style.webkitLineClamp = "16";
                  document.getElementById(`read-more-${index}`).style.display =
                    "block";
                  document.getElementById(`read-less-${index}`).style.display =
                    "none";
                }}
              >
                Read less
              </ReadMore>
            </>
          )}
        {buttonPop && (
          <Popup
            trigger={buttonPop}
            setTrigger={setButtonPop}
            type="Announcement"
            name={delTitle}
            deletes={() => deleteCard()}
          />
        )}
      </CardContainer>
    </>
  );
};

export default AnnounceCard;
