import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import styled from "styled-components";
import { deleteBlog, likes , deleteNotification } from "../Services/blog";
import Popup from "./Popup";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import * as ROUTES from "../Constants/routes";
import { toast } from "react-toastify";
import jwt_decode from "jwt-decode";

const Card = styled.div`
  display: flex;
  flex-direction: column;
  position: relative;
  height: 100%;
  /* padding: 32px; */
  width: 310px;
  @media ${(props) => props.theme.MediaQueries.l.query} {
    flex: 0 0 50%;
    width: 320px;
  }
  @media ${(props) => props.theme.MediaQueries.xl.query} {
    flex: 0 0 30%;
  }
`;

const CardImage = styled.img`
  cursor: pointer;
  height: 200px;
  border-radius: 15px;
  width: 300px;
  object-fit: cover;
  display: block;
`;

const LikeButton = styled.i`
  position: absolute;
  top: 16px;
  right: 25px;
  cursor: pointer;
  /*&:after{
    content:"200";
    color:${(props) => props.theme.Colors.White};
    font-family: ${(props) => props.theme.Fonts.Poppins};
    position:absolute;
    left:0;
    top:19.2px;
    transform:translate(-8%,14%);
  }*/
  &.disabled {
    display: none;
  }
`;

const CardText = styled.p`
  cursor: pointer;
  font-size: 16.8px;
  font-family: ${(props) => props.theme.Fonts.Poppins};
  font-weight: 700;
  color: ${(props) => props.theme.Colors.GithubBg};
  max-width: 220px;
  margin: 7px 0px 2px 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  @media ${(props) => props.theme.MediaQueries.xl.query} {
    max-width: 272px;
  }
`;

const DetailsDiv = styled.div`
  display: flex;
  /* text-align: center; */
  flex-direction: column;
  justify-content: flex-start;
  /* padding: 0 8px 0; */
  padding: 0 10px;
`;

const Author = styled.p`
  font-size: 12px;
  font-family: ${(props) => props.theme.Fonts.Inter};
  font-weight: 700;
  margin: 0;
  color: ${(props) => props.theme.Colors.BlogAuthor};
`;

const Date = styled.p`
  font-size: 14px;
  font-family: ${(props) => props.theme.Fonts.Inter};
  font-weight: 600;
  margin: 3.2px 0 0;
  color: ${(props) => props.theme.Colors.LabelText};
`;

const OptionListDiv = styled.ul`
  position: relative;
  background-color: none;
  width: 177px;
  z-index: 0;
  visibility: hidden;
  text-align: left;
  margin-left: -160px;
  transition: all 0.1s;
  box-shadow: ${(props) => props.theme.Colors.Shadow};
`;

const Options = styled.div`
  cursor: pointer;
  z-index: 2;
  position: absolute;
  top: 207px;
  left: 248px;
  & box-icon {
    fill: ${(props) => props.theme.Colors.HeaderText};
    font-size: 12.8px;
  }
  @media ${(props) => props.theme.MediaQueries.m.query} {
    top: 210px;
    left: 280px;
  }

  &:hover ${OptionListDiv} {
    visibility: visible;
  }
  &.disabled {
    display: none;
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
    background-color: ${(props) =>
      props.main ? "" : props.theme.Colors.PlaceholderBorder};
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
  /* &:hover {
    background-color: ${(props) =>
    props.main ? "" : props.theme.Colors.PlaceholderBorder};
    color: ${(props) => props.theme.Colors.HeaderText};
  } */
  &.delete {
    color: #ff5d61;
  }
`;

const Container = styled.div`
  display: flex;
  padding-left: 10px;
`;

const BlogsCard = ({
  title,
  image,
  name,
  date,
  disabled,
  slug,
  setValue,
  likesCount,
}) => {
  let navigate = useNavigate();
  const user = useSelector((state) => state.user);
  const userId = user.isLoggedIn ? jwt_decode(user.accessToken).userId : null;
  const [buttonPop, setButtonPop] = useState(false);
  const [isLike, setIsLike] = useState(false);

  const likeBlog = () => {
    setValue(true);
    likes(isLike, slug)
      .then((result) => {
        if (!isLike) {
          setIsLike(true);
          toast.success(result.data.message);
        } else {
          setIsLike(false);
          toast.success(result.data.message);
        }
      })
      .catch((err) => {
        toast.warn(err.response.data.message);
      });
  };

  const deleteBlogs = () => {
    deleteBlog(slug)
      .then((result) => {
        toast.success(result.data.message);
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
        toast.warn(err.response.data.message);
        setButtonPop(false);
      });
  };

  useEffect(() => {
    if (disabled && likesCount.includes(userId)) {
      setIsLike(true);
    }
  }, [likesCount]);

  return (
    <>
      <Card>
        <CardImage
          src={image}
          onClick={() => navigate(`../blog/${slug}`, { replace: false })}
        />
        {user.isLoggedIn && (
          <LikeButton
            className={`${!disabled ? "disabled" : null}`}
            onClick={() =>
              user.isLoggedIn
                ? likeBlog(slug)
                : toast.warn("Sign in to like the blog")
            }
          >
            <box-icon
              name="heart"
              type="solid"
              color={
                disabled && likesCount.includes(userId) ? "#fe5d5d" : "#e5e5e5"
              }
            ></box-icon>
          </LikeButton>
        )}
        <Container>
          <CardText
            onClick={() => navigate(`../blog/${slug}`, { replace: false })}
          >
            {title}
          </CardText>
          <Options className={`${disabled ? "disabled" : "enabled"}`}>
            <box-icon name="dots-vertical-rounded"></box-icon>
            <OptionListDiv>
              <OptionList
                onClick={() =>
                  navigate(`../blog/update/${slug}`, {
                    replace: false,
                  })
                }
              >
                <box-icon name="pencil"></box-icon>
                <OptionContent>Edit your Blog</OptionContent>
              </OptionList>
              <OptionList
                type="submit"
                onClick={() => {
                  setButtonPop(true);
                }}
                className="delete"
              >
                <box-icon name="trash-alt" type="solid"></box-icon>
                <OptionContent className="delete">
                  Delete your Blog
                </OptionContent>
              </OptionList>
            </OptionListDiv>
          </Options>
        </Container>
        <DetailsDiv>
          <Author>{name}</Author>
          <Date>{date}</Date>
        </DetailsDiv>
        {buttonPop && (
          <Popup
            // trigger={buttonPop}
            setTrigger={setButtonPop}
            type="Blog"
            name={title}
            deletes={deleteBlogs}
          />
        )}
      </Card>
    </>
  );
};

export default BlogsCard;
