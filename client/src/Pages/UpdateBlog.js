import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import styled from "styled-components";
import * as ROUTES from "../Constants/routes";
import { updateBlog, singleBlog } from "../Services/blog";
import TextEditor from "../Components/TextEditor";
import Note from "../Components/CommonComponents/Note";
import {
  Title,
  Form,
  Formlabel,
  /*FormInput,*/ FormData,
} from "../Components/CommonComponents/Forms";
import Buttons from "../Components/CommonComponents/FormButton";
import Loader from "../Components/CommonComponents/Loader";
import ImageUploading from "react-images-uploading";
import imageValidation from "../Helpers/imageValidation";
import { toast } from "react-toastify";
const formData = require("form-data");

const MainWrapper = styled.main`
  margin: 0 auto;
  @media ${(props) => props.theme.MediaQueries.s.query} {
    max-width: 570px;
  }
  @media ${(props) => props.theme.MediaQueries.m.query} {
    max-width: 740px;
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    padding-left: 52px;
    max-width: 1400px;
  }
`;

const Flexdiv = styled.div`
  display: flex;

  margin: 48px auto;

  justify-content: flex-end;
`;

const TagMaindiv = styled.div`
  width: 100%;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  margin-top: 7px;
  padding: 5px;
  height: fit-content;
  background-color: ${(props) => props.theme.Colors.PlaceholderBg};
  border-radius: 10px;
  border: 1px solid ${(props) => props.theme.Colors.PlaceholderBorder};
  margin-bottom: 20px;
`;
const Tagdiv = styled.li`
  padding: 3.2px 8px;
  margin-right: 8px;
  border-radius: 20px;
  border: 1px solid ${(props) => props.theme.Colors.PlaceholderBorder};
  display: flex;
  align-items: center;
`;

const Taginput = styled.input`
  border: none;
  font-size: 12.8px;
  font-family: ${(props) => props.theme.Fonts.Poppins};
  height: 32px;
  padding: 5px;
  margin-bottom: 0;
  background-color: ${(props) => props.theme.Colors.PlaceholderBg};
  &:focus {
    color: ${(props) => props.theme.Colors.PlaceholderText};
    outline: none;
  }
  &:valid {
    color: ${(props) => props.theme.Colors.PlaceholderText};
  }
`;

const Tags = styled.p`
  margin: 0 8px 0 0;
  color: ${(props) => props.theme.Colors.PlaceholderText};
  font-family: ${(props) => props.theme.Fonts.Poppins};
  font-size: 12.8px;
`;
const Taglist = styled.ul`
  display: flex;
  flex-wrap: wrap;
`;

const CrossLogo = styled.a`
  cursor: pointer;
  height: 16px;
  width: auto;
  & box-icon {
    height: 16px;
    width: auto;
    margin-bottom: -4.8px !important;
    fill: ${(props) => props.theme.Colors.PlaceholderText} !important;
  }
`;

const Image = styled.img`
  width: 220px;
  height: 200px;
  border-radius: 25px;
  object-fit: cover;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    width: 202px;
    height: 180px;
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    width: 220px;
    height: 200px;
  }
`;

const ImageContainer = styled.div`
  display: flex;
  gap: 20px;
  flex-wrap: wrap;
  justify-content: center;
  margin-bottom: 30px;
  margin-top: 15px;
`;

const AddImage = styled.div`
  width: 220px;
  height: 200px;
  border: 0.7px solid ${(props) => props.theme.Colors.PlaceholderBorder};
  border-radius: 25px;
  display: flex;
  align-items: center;
  justify-content: center;
  & box-icon {
    width: 70px;
    height: 70px;
    fill: ${(props) => props.theme.Colors.BodyText};
  }
  @media ${(props) => props.theme.MediaQueries.m.query} {
    width: 202px;
    height: 180px;
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    width: 220px;
    height: 200px;
  }
`;

const ImageComponent = styled.div`
  display: flex;
  flex-direction: column;
`;

const RemoveImg = styled.button`
  position: relative;
  top: -210px;
  left: 200px;
  cursor: pointer;
  border: 0.7px solid ${(props) => props.theme.Colors.PlaceholderBorder};
  width: max-content;
  border-radius: 40px;
  padding: 0;
  background-color: ${(props) => props.theme.Colors.PlaceholderBg};
  & box-icon {
    width: 18px;
    height: 18px;
    margin: 5px;
    fill: ${(props) => props.theme.Colors.BodyText} !important;
    background-color: ${(props) => (props.primary ? "#5DADEC" : "transparent")};
  }
`;

const ProfileContainer = styled.div`
  background: ${(props) => props.theme.Colors.PageBg};
  border-radius: 20px;
  border: 1px solid ${(props) => props.theme.Colors.PlaceholderBorder};
  padding: ${(props) => (props.primary ? "0px" : "15px")};
  margin-bottom: 20px;
  display: flex;
  flex-direction: column;
  flex-wrap: wrap;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    padding: ${(props) => (props.primary ? "0px" : "30px")};
  }
`;

const Heading = styled.h1`
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  color: ${(props) => props.theme.Colors.HeaderText};
  font-size: ${(props) => (props.primary ? "16px" : "16px")};
  margin-top: ${(props) => (props.primary ? "32px" : "0")};
  margin-bottom: 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    font-size: 20px;
  }
`;

const UpdateBlog = () => {
  const navigate = useNavigate();
  const { slug } = useParams();
  const [blogData, setblogData] = useState({
    title: "",
    body: "",
    image: "",
    tags: "",
  });
  const [tags, setTags] = useState([]);
  const [oldImage, setOldImage] = useState("");
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);
  let form = new formData();

  const addTags = (event) => {
    if (event.target.value.trim().length !== 0) {
      setTags([...tags, event.target.value]);
      event.target.value = " ";
      event.preventDefault();
    }
  };

  const removeTags = (indexToremove) => {
    setTags(tags.filter((_, index) => index !== indexToremove));
  };

  const onChange = (imageList, addUpdateIndex) => {
    const imageFile = imageList[0];
    if (imageFile) {
      if (imageValidation(imageFile).check) {
        toast.warn(imageValidation(imageFile).msg);
        return false;
      }
    }
    setImages(imageList);
    if (imageFile) {
      setblogData({ ...blogData, image: imageFile.file });
    }
  };

  const handleChange = (name) => (event) => {
    let value;
    if (name === "body") {
      value = event;
    } else {
      value = event.target.value;
    }
    setblogData({ ...blogData, [name]: value });
  };

  const update = () => {
    if (!blogData.title.trim()) {
      toast.warn("Please provide a title to the blog");
      return false;
    } else if (
      !blogData.body ||
      blogData.body === "<p><br></p>" ||
      blogData.body.slice(3, blogData.body.length - 4).trim().length === 0
    ) {
      toast.warn("Please write a few lines in the blog");
      return false;
    } else if (tags.length === 0) {
      toast.warn("Please provide a tags to the blog");
      return false;
    } else if (!blogData.image) {
      toast.warn("Please upload the image");
      return false;
    }
    form.set("title", blogData.title);
    form.set("body", blogData.body);
    form.set("tags", JSON.stringify(tags));
    form.set("image", blogData.image);
    form.set("oldImage", oldImage);
    updateBlog(form, slug)
      .then((result) => {
        if (result.data.success) {
          toast.success(result.data.message);
          navigate(ROUTES.MYBLOG);
        } else {
          toast.warning(result.data.message);
        }
      })
      .catch((err) => {
        toast.warn(err.response.data.message);
      });
  };

  useEffect(() => {
    setLoading(true);
    singleBlog(slug)
      .then((result) => {
        document.title = `Update Blog | ${result.data.data.title}`;
        setblogData(result.data.data);
        setTags(result.data.data.tags);
        setImages([{ data_url: result.data.data.image }]);
        setOldImage(result.data.data.image);
        setLoading(false);
      })
      .catch((err) => {
        toast.warn(err.response.message);
        setLoading(false);
      });
  }, [slug]);

  return (
    <MainWrapper>
      {loading && <Loader />}
      <>
        <Title>Edit Blog</Title>
        <Form>
          <Formlabel>Title *</Formlabel>
          <FormData
            placeholder="Enter Title"
            value={blogData.title}
            onChange={handleChange("title")}
          />
          <Formlabel>Add Tags *</Formlabel>
          <TagMaindiv>
            <Taglist>
              {tags.map((tags, index) => (
                <Tagdiv key={index}>
                  <Tags value={tags}>{tags}</Tags>
                  <CrossLogo
                    onClick={() => {
                      removeTags(index);
                    }}
                  >
                    <box-icon name="x"></box-icon>
                  </CrossLogo>
                </Tagdiv>
              ))}
            </Taglist>
            <Taginput
              placeholder="Add Tags eg. #nature"
              onKeyPress={(e) =>
                e.code === "Space" || e.key === "Enter" ? addTags(e) : null
              }
            />
          </TagMaindiv>

          <Formlabel>Blog *</Formlabel>
          <TextEditor data={blogData} setData={setblogData} />

          <ProfileContainer>
            <Heading>Upload Image</Heading>

            <ImageUploading
              multiple
              value={images}
              onChange={onChange}
              maxNumber={2}
              dataURLKey="data_url"
            >
              {({
                imageList,
                onImageUpload,
                onImageRemove,
                isDragging,
                dragProps,
              }) => (
                <>
                  <ImageContainer>
                    {imageList.map((image, index) => (
                      <ImageComponent key={index}>
                        <Image src={image.data_url} alt="" />
                        <RemoveImg
                          onClick={() => {
                            onImageRemove(index);
                            setblogData({ ...blogData, image: "" });
                          }}
                        >
                          <box-icon name="x"></box-icon>
                        </RemoveImg>
                      </ImageComponent>
                    ))}
                    {!imageList[0] && (
                      <AddImage
                        style={isDragging ? { color: "red" } : null}
                        onClick={onImageUpload}
                        {...dragProps}
                      >
                        <box-icon name="plus"></box-icon>
                      </AddImage>
                    )}
                  </ImageContainer>
                </>
              )}
            </ImageUploading>
            <Note />
          </ProfileContainer>

          <Flexdiv>
            <Buttons create={update} type="UPDATE" />
          </Flexdiv>
        </Form>
      </>
    </MainWrapper>
  );
};

export default UpdateBlog;
