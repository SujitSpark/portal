import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import jwt_decode from "jwt-decode";
import styled from "styled-components";
import {
  singleBlog,
  commentBlog,
  likes,
  deleteComment,
} from "../Services/blog";
import Loader from "../Components/CommonComponents/Loader";
import * as ROUTES from "../Constants/routes";
import DOMPurify from "dompurify";
import { toast } from "react-toastify";
import {
  FacebookShareButton,
  TwitterShareButton,
  WhatsappShareButton,
  FacebookIcon,
  TwitterIcon,
  WhatsappIcon,
} from "react-share";
import Instagram from "../Images/CommonComponents/Instagram.svg";

const MainWrapper = styled.main`
  margin: 0 auto;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    max-width: 740px;
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    max-width: 1400px;
  }
`;

const Title = styled.h1`
  color: ${(props) => props.theme.Colors.GithubBg};
  font-family: ${(props) => props.theme.Fonts.Poppins};
  font-size: ${(props) => (props.smallfont ? "16px" : "26px")};
  max-width: 250px;
  text-align: center;
  margin: 40px auto 20px;
  font-weight: ${(props) => (props.smallfont ? "600" : "700")};
  @media ${(props) => props.theme.MediaQueries.m.query} {
    max-width: 500px;
    font-size: ${(props) => (props.smallfont ? "24px" : "36px")};
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    max-width: 700px;
  }
`;

const FlexDiv = styled.div`
  display: flex;
  justify-content: ${(props) => (props.space ? "space-around" : "center")};
  align-items: ${(props) => (props.start ? "flex-start" : "center")};
  flex-direction: ${(props) => (props.column ? "column" : "row")};
  max-width: 90%;
  margin: 0 auto;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    max-width: 70%;
  }
`;

const LikeLogo = styled.a`
  & box-icon {
    fill: #ff6779;
    height: 16px;
    margin-bottom: -40px;
  }
`;

const Logo = styled.a`
  cursor: pointer;
  & box-icon {
    fill: ${(props) => props.theme.Colors.HeaderText};
    width: ${(props) => (props.comment ? "20px" : "auto")};
  }

  &.delete box-icon {
    fill: #ff5d61;
  }
  @media ${(props) => props.theme.MediaQueries.m.query} {
    margin-left: 30px;
  }
`;

const LightText = styled.p`
  color: ${(props) => props.theme.Colors.BodyText};
  font-size: 14.4px;
  font-family: ${(props) => props.theme.Fonts.Inter};
  margin: 0 0;
`;

const Horizontalline = styled.div`
  &:after {
    content: "";
    display: block;
    height: 0.8px;
    width: 40%;
    margin: 10px auto;
    background-color: ${(props) => props.theme.Colors.PlaceholderBorder};
  }
`;

const Verticalline = styled.div`
  &:after {
    content: "";
    display: block;
    height: ${(props) => (props.short ? "15px" : "30px")};
    width: 0.8px;
    margin: 0 5px;
    padding: 2px 0;
    background-color: ${(props) => props.theme.Colors.PlaceholderBorder};
  }
`;

const HeaderText = styled.h2`
  cursor: pointer;
  color: ${(props) => props.theme.Colors.HeaderText};
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  font-size: 14.4px;
  text-transform: uppercase;
  display: flex;
  align-items: center;
  &.graduate box-icon {
    fill: #0095f6;
    margin-left: 3px;
    width: 20px;
  }
`;
const Linkedinlogo = styled.a`
  cursor: pointer;
  & box-icon {
    fill: #0077b5;
    height: 22.4px;
  }
`;

const Githublogo = styled.a`
  cursor: pointer;
  & box-icon {
    fill: ${(props) => props.theme.Colors.Blackwhite};
    height: 22.4px;
  }
`;

const Instalogo = styled.a`
  cursor: pointer;

  height: 22.4px;
`;

const Fblogo = styled.a`
  cursor: pointer;
  & box-icon {
    fill: #3c5a9a;
    height: 22.4px;
  }
`;

const Coverimage = styled.img`
  width: 100%;
  height: auto;
  object-fit: cover;
  margin: 0 0 32px 0;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    max-width: 760px;
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    max-width: 900px;
  }
`;
// const BlogContent = styled.p`
//   color: ${(props) => props.theme.Colors.GithubBg};
//   font-family: ${(props) => props.theme.Fonts.Quicksand};
//   font-size: 16px;
// `

const IconDiv = styled.div`
  display: flex;
  justify-content: space-between;
  border: 0.4px solid ${(props) => props.theme.Colors.PlaceholderBorder};
  border-radius: 4px;
  padding: 10px;
  margin: 0 auto;
  width: 130px;
`;
// const ShareIcon = styled.a`
//   cursor: pointer;
//   & box-icon {
//     fill: ${(props) => props.theme.Colors.GithubBg};
//     height: 19.2px;
//     margin: 0 5px;
//   }
// `;
const Tagdiv = styled.div`
  display: flex;
  justify-content: flex-start;
  align-items: center;
  flex-wrap: wrap;
  max-width: 90%;
  margin: 0 auto;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    max-width: 70%;
  }
`;
const Subcontent = styled.p`
  font-family: ${(props) => props.theme.Fonts.Inter};
  font-weight: 500;
  font-size: 16px;
  margin-right: 10px;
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
  font-size: 14.4px;
  padding: 3px 10px;
  margin-right: 5px;
  color: ${(props) => props.theme.Colors.BodyText};
`;
const LikeIcon = styled.div`
  cursor: pointer;
  text-align: center;
  margin-bottom: 30px;
  & box-icon {
    width: 60px;
    height: 60px;
    /* color: "#bde7ff";
    &.like{
      color:red;
    } */
  }
`;
const ProfilePic = styled.img`
  width: 30px;
  height: 30px;
  object-fit: cover;
  border-radius: 54.5px;
  margin-right: 10px;
`;

const PseudoProfile = styled.div`
  width: ${(props) => (props.comment ? "30px" : "35px")};
  height: ${(props) => (props.comment ? "30px" : "35px")};
  border-radius: 54.5px;
  margin-right: 10px;
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  color: white;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: ${(props) => (props.comment ? "14px" : "16px")};
  font-weight: 500;
  background: ${(props) => props.theme.Colors.PseudoProfile};
`;

const CommentForm = styled.form`
  width: 80%;
`;
const CommentText = styled.input`
  color: ${(props) => props.theme.Colors.BodyText};
  font-size: 12.8px;
  font-family: ${(props) => props.theme.Fonts.Inter};
  background: none;
  border: 1px solid ${(props) => props.theme.Colors.PlaceholderBorder};
  border-radius: 13px;
  padding: 10px 10px 60px 10px;
  width: 100%;
`;
const Submitbutton = styled.button`
  cursor: pointer;
  background-color: ${(props) => props.theme.Colors.YellowBtn};
  border: none;
  color: #ffffff;
  font-weight: 500;
  font-size: 14px;
  padding: 8px 20px;
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  box-shadow: 0px 26px 130px rgba(255, 192, 68, 0.13),
    0px 9.49043px 47.4521px rgba(255, 192, 68, 0.0896976),
    0px 4.60743px 23.0371px rgba(255, 192, 68, 0.0723178),
    0px 2.25865px 11.2932px rgba(255, 192, 68, 0.0576822),
    0px 0.893072px 4.46536px rgba(255, 192, 68, 0.0403024);
  border-radius: 9px;
  float: right;
  margin: 15px 0 30px 0;
`;

const CommentDiv = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: ${(props) => (props.main ? "flex-start" : "center")};
  margin: ${(props) => (props.main ? "0 auto 20px" : "0 0 10px 0px")};
  max-width: ${(props) => (props.main ? "90%" : "100%")};
  @media ${(props) => props.theme.MediaQueries.m.query} {
    max-width: ${(props) => (props.main ? "60%" : "100%")};
  }
`;

const CommentCase = styled.div`
  display: flex;
`;

const SubCommentDiv = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
`;

const CommentMessage = styled.div`
  font-family: ${(props) => props.theme.Fonts.Inter};
  color: ${(props) => props.theme.Colors.HeaderText};
  font-size: ${(props) => (props.Name ? "16px" : "14.4px")};
  font-weight: ${(props) => (props.Name ? "600" : "400")};
  &.msg {
    color: ${(props) => props.theme.Colors.BodyTextNav};
  }
  cursor: ${(props) => (props.Name ? "pointer" : null)};
`;

const Body = styled.p`
  color: ${(props) => props.theme.Colors.Blackwhite};
  font-family: ${(props) => props.theme.Fonts.Inter};
  font-weight: normal;
  font-size: 16px;
  overflow-wrap: anywhere;
  @media ${(props) => props.theme.MediaQueries.l.query} {
    font-size: 18px;
  }
`;

const BlogContent = styled.div`
  margin: 0 auto;
  max-width: 90%;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    max-width: 70%;
  }
`;

const CoverFlex = styled.div`
  display: flex;
  flex-direction: column;
  max-width: 90%;
  margin: 0 auto;
  padding-top: 32px;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    max-width: 70%;
  }
`;

const EachBlog = () => {
  const user = useSelector((state) => state.user);
  const userId = user.isLoggedIn ? jwt_decode(user.accessToken).userId : null;
  const { slug } = useParams();
  let navigate = useNavigate();
  const [value, setValue] = useState(false);
  const [pageURL, setPageURL] = useState(0);
  const [response, setResponse] = useState({
    body: "",
    likes: [],
  });
  const [loading, setLoading] = useState(false);
  const [writer, setWriter] = useState();
  const [writersns, setWriterSns] = useState({
    createdBy: {
      role: {
        slug: "",
      },
    },
  });
  const [tag, setTag] = useState([]);
  const [likesCount, setlikesCount] = useState([]);
  const [social, setSocial] = useState({
    createdBy: {
      role: {
        socialProfile: {
          linkedin: "",
          github: "",
        },
      },
    },
  });
  const [comment, setComment] = useState([]);
  const [isLike, setIsLike] = useState(false);
  const [data, setData] = useState({
    message: "",
  });
  const [roleModel, setRoleModel] = useState("");
  let currentDate = new Date();
  let createdDate = new Date(response.createdAt).toDateString();
  let displayTime;
  let wordsPerMinute = 200;
  let wordCount = response.body.split(" ").length - 1;
  let readTime = Math.ceil(wordCount / wordsPerMinute);

  const valueCrossed = (name, value) => {
    if (value === name) {
      return false;
    } else {
      return true;
    }
  };

  const Comment = () => {
    if (!data.message || data.message.trim() === "") {
      toast.warn("Please enter comment");
      return false;
    }
    commentBlog(data, slug)
      .then((result) => {
        setValue(true);
        setData({ message: "" });
        toast.success(result.data.message);
      })
      .catch((err) => {
        toast.warn(err.response.data.message);
      });
  };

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

  const commentDelete = (id) => {
    deleteComment(id, slug)
      .then((result) => {
        setValue(true);
        toast.success(result.data.message);
      })
      .catch((err) => {
        toast.warn(err.response.data.message);
      });
  };

  useEffect(() => {
    if (likesCount.includes(userId)) {
      setIsLike(true);
    }
  }, [likesCount]);

  useEffect(() => {
    setPageURL(window.location.href);
  });

  useEffect(() => {
    setLoading(true);
    setValue(false);
    singleBlog(slug)
      .then((result) => {
        setResponse(result.data.data);
        setRoleModel(result.data.data.createdBy.roleModel);
        setlikesCount(result.data.data.likes);
        setWriterSns(result.data.data.createdBy.role);
        setSocial(result.data.data.createdBy.role.socialProfile);
        setWriter(result.data.data.createdBy.name);
        setComment(result.data.data.comments);
        setTag(result.data.data.tags);
        document.title = `Blogs | ${result.data.data.title}`;
        setLoading(false);
      })
      .catch((err) => {
        toast.warn(err.response.data.message);
        setLoading(false);
      });
  }, [value]);

  return (
    <>
      {loading && <Loader />}
      <MainWrapper>
        <Title>{response.title}</Title>
        <FlexDiv start>
          <LikeLogo>
            <box-icon name="heart" type="solid"></box-icon>
          </LikeLogo>
          <LightText>{likesCount.length} likes</LightText>
          <Verticalline short />
          <LightText>{readTime} min read </LightText>
        </FlexDiv>
        <Horizontalline />
        <FlexDiv space>
          <FlexDiv column start>
            <HeaderText
              className="graduate"
              onClick={() => {
                if (response.createdBy.roleModel === "Team")
                  navigate(
                    `${ROUTES.EACHTEAM.split(":")[0]}${
                      response.createdBy.role.slug
                    }`,
                    {
                      replace: false,
                    }
                  );
                else if (response.createdBy.roleModel === "Student") {
                  user.isLoggedIn
                    ? navigate(
                        `${ROUTES.PROFILE.split(":")[0]}${
                          response.createdBy.role.slug
                        }`,
                        {
                          replace: false,
                        }
                      )
                    : toast.warn("Sign in to view user profile");
                } else if (response.createdBy.roleModel === "Alumni") {
                  user.isLoggedIn
                    ? navigate(
                        `${ROUTES.ALUMNIPROFILE.split(":")[0]}${
                          response.createdBy.role.slug
                        }`,
                        {
                          replace: false,
                        }
                      )
                    : toast.warn("Sign in to view user profile");
                }
              }}
            >
              {writer}
              {roleModel === "Alumni" && (
                <box-icon type="solid" name="graduation" size="sm"></box-icon>
              )}
            </HeaderText>
            <LightText>{createdDate}</LightText>
          </FlexDiv>
          {writersns && (
            <FlexDiv>
              {social.linkedin && social.linkedin !== "null" && (
                <Linkedinlogo
                  target="_blank"
                  rel="noopener noreferrer"
                  href={social.linkedin}
                >
                  <box-icon name="linkedin-square" type="logo"></box-icon>
                </Linkedinlogo>
              )}
              {social.github && social.github !== "null" && (
                <>
                  <Verticalline />
                  <Githublogo
                    href={social.github}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <box-icon name="github" type="logo"></box-icon>
                  </Githublogo>
                </>
              )}
              {social.instagram && social.instagram !== "null" && (
                <>
                  <Verticalline />
                  <Instalogo
                    href={social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <img src={Instagram} alt="Instagram Logo"></img>
                  </Instalogo>
                </>
              )}
              {social.facebook && social.facebook !== "null" && (
                <>
                  <Verticalline />
                  <Fblogo
                    href={social.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <box-icon name="facebook" type="logo"></box-icon>
                  </Fblogo>
                </>
              )}
            </FlexDiv>
          )}
        </FlexDiv>
        <CoverFlex>
          <Coverimage src={response.image} alt="blog cover" />
        </CoverFlex>
        <BlogContent>
          <Body
            dangerouslySetInnerHTML={{
              __html: DOMPurify.sanitize(response.body),
            }}
          ></Body>
        </BlogContent>

        <IconDiv>
          <FacebookShareButton url={pageURL}>
            <FacebookIcon size={30} round />
          </FacebookShareButton>
          <TwitterShareButton url={pageURL}>
            <TwitterIcon size={30} round />
          </TwitterShareButton>
          <WhatsappShareButton url={pageURL}>
            <WhatsappIcon size={30} round />
          </WhatsappShareButton>
        </IconDiv>
        {/* Tag */}
        <Tagdiv start>
          <Subcontent>Tags:</Subcontent>
          {tag.map((tag, index) => (
            <Tag underline key={index}>
              #{tag}
            </Tag>
          ))}
        </Tagdiv>
        <Title smallfont>
          Did you find this blog useful? If yes, then hit a like and support our
          writers!
        </Title>
        <LikeIcon
          onClick={() =>
            user.isLoggedIn
              ? likeBlog()
              : toast.warn("Sign in to like the blog")
          }
        >
          <box-icon
            id="heart"
            type="solid"
            name="heart"
            color={likesCount.includes(userId) ? "#fe5d5d" : "#e5e5e5"}
          ></box-icon>
        </LikeIcon>
        <FlexDiv start>
          {user.profile ? (
            <ProfilePic src={user.profile} />
          ) : (
            <>
              {user.isLoggedIn && (
                <PseudoProfile
                  dangerouslySetInnerHTML={{
                    __html: user.name.toUpperCase().split("")[0],
                  }}
                />
              )}
            </>
          )}
          <CommentForm>
            <CommentText
              placeholder="What are your thoughts about this post?"
              onChange={(e) => {
                setData({ ...data, message: e.target.value });
              }}
              value={data.message}
            />
            <Submitbutton
              type="button"
              onClick={() =>
                user.isLoggedIn
                  ? Comment()
                  : toast.warn("Sign in to comment on the blog")
              }
            >
              Post
            </Submitbutton>
          </CommentForm>
        </FlexDiv>

        {comment.map((data, index) => {
          let year = new Date(data.date).getFullYear();
          let month = parseInt(data.date.slice(5, 7));
          let date = new Date(data.date).getDate();
          let hours = new Date(data.date).getHours();
          let minutes = new Date(data.date).getMinutes();

          valueCrossed(month, currentDate.getMonth() + 1)
            ? (displayTime =
                new Date(data.date).toDateString().slice(4, 7) +
                " " +
                date +
                " " +
                year)
            : valueCrossed(date, currentDate.getDate())
            ? (displayTime = currentDate.getDate() - date + "d ago")
            : valueCrossed(hours, currentDate.getHours())
            ? (displayTime = currentDate.getHours() - hours + "h ago")
            : valueCrossed(minutes, currentDate.getMinutes())
            ? (displayTime = currentDate.getMinutes() - minutes + "m ago")
            : (displayTime = "just now");
          return (
            <CommentDiv main key={index}>
              <CommentCase>
                {data.author.profile ? (
                  <ProfilePic src={data.author.profile} />
                ) : (
                  <>
                    <PseudoProfile
                      comment
                      dangerouslySetInnerHTML={{
                        __html: data.author.name.toUpperCase().split("")[0],
                      }}
                    />
                  </>
                )}
                <SubCommentDiv>
                  <CommentDiv>
                    <CommentMessage
                      Name
                      onClick={() => {
                        if (data.author.roleModel === "Team")
                          navigate(
                            `${ROUTES.EACHTEAM.split(":")[0]}${
                              data.author.role.slug
                            }`,
                            {
                              replace: false,
                            }
                          );
                        else if (data.author.roleModel === "Student") {
                          user.isLoggedIn
                            ? navigate(
                                `${ROUTES.PROFILE.split(":")[0]}${
                                  data.author.role.slug
                                }`,
                                {
                                  replace: false,
                                }
                              )
                            : toast.warn("Sign in to view user profile");
                        }
                      }}
                    >
                      {data.author.name === user.name ? "Me" : data.author.name}
                    </CommentMessage>
                    &nbsp; &nbsp;&nbsp;
                    <LightText> {displayTime}</LightText>
                  </CommentDiv>
                  <CommentMessage className="msg">
                    {data.message}
                  </CommentMessage>
                </SubCommentDiv>
              </CommentCase>
              {user.name === data.author.name && (
                <Logo
                  comment
                  onClick={() => {
                    commentDelete(data._id);
                  }}
                  className="delete"
                >
                  <box-icon name="trash" type="solid"></box-icon>
                </Logo>
              )}
            </CommentDiv>
          );
        })}
      </MainWrapper>
    </>
  );
};

export default EachBlog;
