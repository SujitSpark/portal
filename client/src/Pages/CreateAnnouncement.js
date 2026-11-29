import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import styled from "styled-components";
import * as ROUTES from "../Constants/routes";
import { createAnnouncement , createNotification} from "../Services/announcements";
import TextEditor from "../Components/TextEditor";
import Note from "../Components/CommonComponents/Note";
import {
  Title,
  Formlabel,
  /*FormInput,*/ Form,
  FormData,
} from "../Components/CommonComponents/Forms";
import Buttons from "../Components/CommonComponents/FormButton";
import ImageUploading from "react-images-uploading";
import imageValidation from "../Helpers/imageValidation";
import { toast } from "react-toastify";
import { useSelector } from "react-redux";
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

const Heading = styled.h2`
  font-size: 18px;
  font-weight: 500;
  margin: 0 0 10px 10px;
  font-family: ${(props) => props.theme.Fonts.Poppins};
  color: ${(props) => props.theme.Colors.HeaderText};
  @media ${(props) => props.theme.MediaQueries.l.query} {
    font-size: 20px;
  }
`;

const AnnouncementFlexDiv = styled.div`
  /* display: flex; */
  flex-direction: column;
  border: 0.7px solid ${(props) => props.theme.Colors.PlaceholderBorder};
  border-radius: 15px;
  padding: 20px;
  @media ${(props) => props.theme.MediaQueries.s.query} {
    flex-direction: row;
  }
`;

const Container = styled.div`
  margin-bottom: 30px;
  @media ${(props) => props.theme.MediaQueries.s.query} {
    margin-bottom: 0;
    margin-right: 50px;
  }
  @media ${(props) => props.theme.MediaQueries.m.query} {
    margin-right: 100px;
  }
  @media ${(props) => props.theme.MediaQueries.m.query} {
    margin-right: 150px;
  }
`;

const CheckboxContainer = styled.div``;

const Category = styled.h2`
  font-size: 16px;
  font-weight: 400;
  font-family: ${(props) => props.theme.Fonts.Inter};
  color: ${(props) => props.theme.Colors.HeaderText};
  @media ${(props) => props.theme.MediaQueries.l.query} {
    font-size: 18px;
  }
`;

const CheckBoxMain = styled.div`
  display: flex;
  gap: ${(props) => (props.year ? "70px" : props.main ? "50px" : null)};
  align-items: ${(props) => (props.main ? null : "center")};
  justify-content: flex-start;
  margin: 15px 0;
  margin-top: ${(props) => (props.main ? "0px" : "15px")};
  @media ${(props) => props.theme.MediaQueries.m.query} {
    gap: ${(props) => (props.year ? "200px" : props.main ? "180px" : null)};
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    gap: ${(props) => (props.year ? "330px" : props.main ? "300px" : null)};
  }
`;

const CheckBox = styled.input.attrs({ type: "checkbox" })`
  appearance: none;
  height: 22px;
  width: 22px;
  border-radius: 7px;
  border: 1px solid;
  border-color: ${(props) => props.theme.Colors.PlaceholderBorder};
  background-color: ${(props) => props.theme.Colors.PlaceholderBg};
  cursor: pointer;
  &:after {
    position: relative;
    content: "✔";
    display: none;
    height: 10px;
    width: 10px;
    top: 1px;
    left: 4px;
    color: ${(props) => props.theme.Colors.HeaderText} !important;
  }

  &.active:checked:after {
    display: block;
  }

  &:after {
    border: 2px red;
  }
`;

const Tags = styled.label`
  font-size: 14px;
  font-weight: 300;
  margin-left: 10px;
  font-family: ${(props) => props.theme.Fonts.Inter};
  color: ${(props) => props.theme.Colors.HeaderText};
  @media ${(props) => props.theme.MediaQueries.l.query} {
    font-size: 16px;
  }
`;

const AddLink = styled(FormData).attrs({ type: "url" })``;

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
  cursor: pointer;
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

const CreateAnnouncement = () => {
  const user = useSelector((state) => state.user);
  const [images, setImages] = React.useState([]);
  const [data, setData] = useState({
    title: "",
    body: "",
    link: "",
    year: [],
    branch: [],
    image: "",
  });
  const [yearALL, setYearALL] = useState(false);
  const [branchALL, setBranchALL] = useState(false);
  const yearRef = useRef(null);
  const branchRef = useRef(null);
  let form = new formData();
  const navigate = useNavigate();

  const handleChange = (name) => (event) => {
    setData({ ...data, [name]: event.target.value });
  };

  const onChange = (imageList, addUpdateIndex) => {
    const imageFile = imageList[0];
    if (imageValidation(imageFile).check) {
      toast.warn(imageValidation(imageFile).msg);
      return false;
    }
    setImages(imageList);
    if (imageFile) {
      setData({ ...data, image: imageFile.file });
    }
  };

 

  const handleClick = (name, val) => (event) => {
    if (val.includes(event.target.value)) {
      setData({
        ...data,
        [name]: val.filter((item) => {
          return item !== event.target.value;
        }),
      });
    } else {
      setData({ ...data, [name]: [...val, event.target.value] });
    }
  };

  const create = () => {
    let regex = new RegExp(
      /(ftp|http|https):\/\/(\w+:{0,1}\w*@)?(\S+)(:[0-9]+)?(\/|\/([\w#!:.?+=&%@!]))?/
    );
    if (!data.title.trim()) {
      toast.warn("Please provide a title to the Announcement");
      return false;
    } else if (data.link && !data.link.match(regex)) {
      toast.warn("Please enter a valid link");
      return false;
    } else if (
      !data.body ||
      data.body === "<p><br></p>" ||
      data.body.slice(3, data.body.length - 4).trim().length === 0
    ) {
      toast.warn("Please write a few lines in the announcement");
      return false;
    } else if (data.year.length === 0) {
      toast.warn("Please select a year");
      return false;
    } else if (data.branch.length === 0) {
      toast.warn("Please select a branch");
      return false;
    }

    form.set("title", data.title);
    form.set("body", data.body);
    form.set("link", data.link);
    form.set("image", data.image);
    form.set("year", JSON.stringify(data.year));
    form.set("branch", JSON.stringify(data.branch));
    if (user.role == "Alumni") {
      form.set("isInternship", true);
    } else {
      form.set("isInternship", false);
    }

    createAnnouncement(form)
      .then((result) => {
        if (result.data.success) {
          toast.success(result.data.message);
          navigate(ROUTES.MYANNOUNCEMENT);
        }
        if (result){
            createNotification(data).then((result) => {
              if (result.data.success) {
                navigate(ROUTES.MYANNOUNCEMENT);
              }
            });
        }
      })
      .catch((err) => {
        toast.warn(err.response.data.message);
      });
    
  };

  useEffect(() => {
    document.title =
      user.role === "Alumni"
        ? "Announce Internship"
        : "Create Your Announcement";
    if (
      data.year.includes("FE") &&
      data.year.includes("SE") &&
      data.year.includes("TE") &&
      data.year.includes("BE")
    ) {
      setYearALL(true);
    } else {
      setYearALL(false);
    }
    if (
      data.branch.includes("CE") &&
      data.branch.includes("IT") &&
      data.branch.includes("ECS") &&
      data.branch.includes("PPT") &&
      data.branch.includes("EXTC") &&
      data.branch.includes("ME") &&
      data.branch.includes("AIDS") &&
      data.branch.includes("AIML") &&
      data.branch.includes("CSE")
    ) {
      setBranchALL(true);
    } else {
      setBranchALL(false);
    }
  }, [data.year, data.branch]);

  useEffect(() => {
    if (
      data.year.includes("FE") &&
      data.year.includes("SE") &&
      data.year.includes("TE") &&
      data.year.includes("BE")
    ) {
      yearRef.current.click();
    }
  }, [yearALL]);

  useEffect(() => {
    if (
      data.branch.includes("CE") &&
      data.branch.includes("IT") &&
      data.branch.includes("ECS") &&
      data.branch.includes("PPT") &&
      data.branch.includes("EXTC") &&
      data.branch.includes("ME") &&
      data.branch.includes("AIDS") &&
      data.branch.includes("AIML") &&
      data.branch.includes("CSE")
    ) {
      branchRef.current.click();
    }
  }, [branchALL]);

  return (
    <>
      <MainWrapper>
        <Title>
          {user.role === "Alumni"
            ? "Announce Internship"
            : "Create Announcement"}
        </Title>
        <Form>
          <Formlabel>Title *</Formlabel>
          <FormData
            placeholder="Enter Announcement Title"
            onChange={handleChange("title")}
          />

          <Formlabel>Announcement Link</Formlabel>
          <AddLink placeholder="Enter Link" onChange={handleChange("link")} />
          <Formlabel>Description *</Formlabel>
          <TextEditor data={data} setData={setData} create />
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
                onImageRemoveAll,
                onImageRemove,
                isDragging,
                dragProps,
              }) => (
                <>
                  <ImageContainer>
                    {imageList.map((image, index) => (
                      <ImageComponent>
                        <Image src={image.data_url} alt="" />
                        <RemoveImg
                          onClick={() => {
                            onImageRemove(index);
                            setData({ ...data, image: "" });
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

          <Heading>Announcement for</Heading>
          <AnnouncementFlexDiv>
            <Container>
              <Category>Which year?</Category>
              <CheckboxContainer>
                <CheckBoxMain main year>
                  <div>
                    <CheckBoxMain>
                      <CheckBox
                        value="FE"
                        disabled={data.year.includes("ALL") ? true : false}
                        className={data.year.includes("ALL") ? null : "active"}
                        onClick={handleClick("year", data.year)}
                      />
                      <Tags>FE</Tags>
                    </CheckBoxMain>
                    <CheckBoxMain>
                      <CheckBox
                        value="SE"
                        disabled={data.year.includes("ALL") ? true : false}
                        className={data.year.includes("ALL") ? null : "active"}
                        onClick={handleClick("year", data.year)}
                      />
                      <Tags>SE</Tags>
                    </CheckBoxMain>
                    <CheckBoxMain>
                      <CheckBox
                        value="TE"
                        disabled={data.year.includes("ALL") ? true : false}
                        className={data.year.includes("ALL") ? null : "active"}
                        onClick={handleClick("year", data.year)}
                      />
                      <Tags>TE</Tags>
                    </CheckBoxMain>
                  </div>
                  <div>
                    <CheckBoxMain>
                      <CheckBox
                        value="BE"
                        disabled={data.year.includes("ALL") ? true : false}
                        className={data.year.includes("ALL") ? null : "active"}
                        onClick={handleClick("year", data.year)}
                      />
                      <Tags>BE</Tags>
                    </CheckBoxMain>
                    <CheckBoxMain>
                      <CheckBox
                        value="ALL"
                        className="active"
                        ref={yearRef}
                        onClick={handleClick("year", data.year)}
                      />
                      <Tags>ALL</Tags>
                    </CheckBoxMain>
                  </div>
                </CheckBoxMain>
              </CheckboxContainer>
            </Container>
            <Container>
              <Category>Which Branch?</Category>
              <CheckboxContainer>
                <CheckBoxMain main>
                  <div>
                    <CheckBoxMain>
                      <CheckBox
                        value="CE"
                        disabled={data.branch.includes("ALL") ? true : false}
                        className={
                          data.branch.includes("ALL") ? null : "active"
                        }
                        onClick={handleClick("branch", data.branch)}
                      />
                      <Tags>CE</Tags>
                    </CheckBoxMain>
                    <CheckBoxMain>
                      <CheckBox
                        value="IT"
                        disabled={data.branch.includes("ALL") ? true : false}
                        className={
                          data.branch.includes("ALL") ? null : "active"
                        }
                        onClick={handleClick("branch", data.branch)}
                      />
                      <Tags>IT</Tags>
                    </CheckBoxMain>
                    <CheckBoxMain>
                      <CheckBox
                        value="EXTC"
                        disabled={data.branch.includes("ALL") ? true : false}
                        className={
                          data.branch.includes("ALL") ? null : "active"
                        }
                        onClick={handleClick("branch", data.branch)}
                      />
                      <Tags>EXTC</Tags>
                    </CheckBoxMain>
                    <CheckBoxMain>
                      <CheckBox
                        value="ME"
                        disabled={data.branch.includes("ALL") ? true : false}
                        className={
                          data.branch.includes("ALL") ? null : "active"
                        }
                        onClick={handleClick("branch", data.branch)}
                      />
                      <Tags>MECH</Tags>
                    </CheckBoxMain>
                    <CheckBoxMain>
                      <CheckBox
                        value="PPT"
                        disabled={data.branch.includes("ALL") ? true : false}
                        className={
                          data.branch.includes("ALL") ? null : "active"
                        }
                        onClick={handleClick("branch", data.branch)}
                      />
                      <Tags>PPT</Tags>
                    </CheckBoxMain>
                  </div>
                  <div>
                    <CheckBoxMain>
                      <CheckBox
                        value="ECS"
                        disabled={data.branch.includes("ALL") ? true : false}
                        className={
                          data.branch.includes("ALL") ? null : "active"
                        }
                        onClick={handleClick("branch", data.branch)}
                      />
                      <Tags>ECS</Tags>
                    </CheckBoxMain>
                    <CheckBoxMain>
                      <CheckBox
                        value="AIDS"
                        disabled={data.branch.includes("ALL") ? true : false}
                        className={
                          data.branch.includes("ALL") ? null : "active"
                        }
                        onClick={handleClick("branch", data.branch)}
                      />
                      <Tags>AIDS</Tags>
                    </CheckBoxMain>
                    <CheckBoxMain>
                      <CheckBox
                        value="AIML"
                        disabled={data.branch.includes("ALL") ? true : false}
                        className={
                          data.branch.includes("ALL") ? null : "active"
                        }
                        onClick={handleClick("branch", data.branch)}
                      />
                      <Tags>AIML</Tags>
                    </CheckBoxMain>
                    <CheckBoxMain>
                      <CheckBox
                        value="CSE"
                        disabled={data.branch.includes("ALL") ? true : false}
                        className={
                          data.branch.includes("ALL") ? null : "active"
                        }
                        onClick={handleClick("branch", data.branch)}
                      />
                      <Tags>CSE</Tags>
                    </CheckBoxMain>
                    <CheckBoxMain>
                      <CheckBox
                        value="ALL"
                        className="active"
                        onClick={handleClick("branch", data.branch)}
                        ref={branchRef}
                      />
                      <Tags>ALL</Tags>
                    </CheckBoxMain>
                  </div>
                </CheckBoxMain>
              </CheckboxContainer>
            </Container>
          </AnnouncementFlexDiv>
          <Flexdiv>
            <Buttons create={create} type="Create" />
            {/* // onClick={handlePermission}  */}
          </Flexdiv>
        </Form>
      </MainWrapper>
    </>
  );
};


export default CreateAnnouncement;
