import React, { useState, useEffect, useRef } from "react";
import { useNavigate, useParams } from "react-router-dom";
import styled from "styled-components";
import * as ROUTES from "../Constants/routes";
import {
  updateAnnouncement,
  singleAnnouncement,
} from "../Services/announcements";
import Note from "../Components/CommonComponents/Note";
import TextEditor from "../Components/TextEditor";
import {
  Title,
  Formlabel,
  /*FormInput,*/ Form,
  FormData,
} from "../Components/CommonComponents/Forms";
import Buttons from "../Components/CommonComponents/FormButton";
import Loader from "../Components/CommonComponents/Loader";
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
  &.active:before {
    position: relative;
    content: "✔";
    top: 1px;
    left: 4px;
    color: ${(props) => props.theme.Colors.HeaderText} !important;
  }

  &.active:checked:before {
    display: none;
  }

  &.active:checked:after {
    position: relative;
    content: "✔";
    display: block;
    height: 10px;
    width: 10px;
    top: 1px;
    left: 4px;
    color: ${(props) => props.theme.Colors.HeaderText} !important;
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
    // fill: ${(props) => props.theme.Colors.BodyText} !important;
    fill: ${(props) => props.theme.Colors.BodyTextNav} !important;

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

const UpdateAnnouncement = () => {
  const user = useSelector((state) => state.user);
  const { slug } = useParams();
  const navigate = useNavigate();
  let form = new formData();
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState({
    title: "",
    body: "",
    link: "",
    year: [],
    branch: [],
    image: "",
  });
  const [oldImage, setOldImage] = useState("");
  const [images, setImages] = useState([]);
  const [old, setOld] = useState();
  const [yearALL, setYearALL] = useState(false);
  const [branchALL, setBranchALL] = useState(false);
  const yearRef = useRef(null);
  const branchRef = useRef(null);

  const handleChange = (name) => (event) => {
    let value;
    if (name === "body") {
      value = event;
    } else {
      value = event.target.value;
    }
    setData({ ...data, [name]: value });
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
      setData({ ...data, image: imageFile.file });
    } else {
      setData({ ...data, image: "" });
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

  const update = () => {
    let regex = new RegExp(
      /(ftp|http|https):\/\/(\w+:{0,1}\w*@)?(\S+)(:[0-9]+)?(\/|\/([\w#!:.?+=&%@!-]))?/
    );

    if (!data.title.trim()) {
      toast.warn("Please provide a title to the Announcement");
      return false;
    } else if (
      !data.body ||
      data.body === "<p><br></p>" ||
      data.body.slice(3, data.body.length - 4).trim().length === 0
    ) {
      toast.warn("Please write a few lines in the announcement");
      return false;
    } else if (data.branch.length === 0) {
      toast.warn("Please select a branch");
      return false;
    } else if (data.year.length === 0) {
      toast.warn("Please select a year");
      return false;
    } else if (data.link && !data.link.match(regex)) {
      toast.warn("Please enter a valid link");
    }

    form.set("title", data.title);
    form.set("body", data.body);
    form.set("branch", JSON.stringify(data.branch));
    form.set("year", JSON.stringify(data.year));
    form.set("link", data.link);
    form.set("image", !oldImage && old ? old : data.image);
    form.set("oldImage", oldImage);

    updateAnnouncement(form, slug)
      .then((result) => {
        if (result.data.success) {
          toast.success(result.data.message);
          navigate(ROUTES.MYANNOUNCEMENT);
        }
      })
      .catch((err) => {
        toast.warn(err.response.data.message);
      });
  };

  useEffect(() => {
    setLoading(true);
    singleAnnouncement(slug)
      .then((result) => {
        document.title =
          user.role === "Alumni"
            ? "Update Internship"
            : `Update Announcement | ${result.data.data.title}`;
        setData({
          ...data,
          title: result.data.data.title,
          body: result.data.data.body,
          link: result.data.data.link,
          year: result.data.data.year,
          branch: result.data.data.branch,
        });
        if (result.data.data.image) {
          setImages([{ data_url: result.data.data.image }]);
          setOld(result.data.data.image);
        }
        setLoading(false);
      })
      .catch((err) => {
        setLoading(false);
        toast.warn(err.response.data.message);
      });
  }, [slug]);

  useEffect(() => {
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
    <MainWrapper>
      {loading && <Loader />}
      <Title>
        {user.role === "Alumni" ? "Update Internship" : "Edit Announcement"}
      </Title>
      <Form>
        <Formlabel>Title *</Formlabel>
        <FormData
          placeholder="Enter Announcement Title"
          value={data.title}
          onChange={handleChange("title")}
        />

        <Formlabel>Announcement Link</Formlabel>
        <AddLink
          placeholder="Enter Link"
          value={data.link}
          onChange={handleChange("link")}
        />
        <Formlabel>Description *</Formlabel>
        <TextEditor data={data} setData={setData} />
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
                    <ImageComponent key={index}>
                      <Image src={image.data_url} alt="" />
                      <RemoveImg
                        onClick={() => {
                          setOldImage(old);
                          onImageRemove(index);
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
                      className={
                        data.year.includes("ALL")
                          ? null
                          : data.year.includes("FE")
                          ? "active"
                          : null
                      }
                      onClick={handleClick("year", data.year)}
                    />
                    <Tags>FE</Tags>
                  </CheckBoxMain>
                  <CheckBoxMain>
                    <CheckBox
                      value="SE"
                      disabled={data.year.includes("ALL") ? true : false}
                      className={
                        data.year.includes("ALL")
                          ? null
                          : data.year.includes("SE")
                          ? "active"
                          : null
                      }
                      onClick={handleClick("year", data.year)}
                    />
                    <Tags>SE</Tags>
                  </CheckBoxMain>
                  <CheckBoxMain>
                    <CheckBox
                      value="TE"
                      disabled={data.year.includes("ALL") ? true : false}
                      className={
                        data.year.includes("ALL")
                          ? null
                          : data.year.includes("TE")
                          ? "active"
                          : null
                      }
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
                      className={
                        data.year.includes("ALL")
                          ? null
                          : data.year.includes("BE")
                          ? "active"
                          : null
                      }
                      onClick={handleClick("year", data.year)}
                    />
                    <Tags>BE</Tags>
                  </CheckBoxMain>
                  <CheckBoxMain>
                    <CheckBox
                      value="ALL"
                      className={data.year.includes("ALL") ? "active" : null}
                      onClick={handleClick("year", data.year)}
                      ref={yearRef}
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
                        data.branch.includes("ALL")
                          ? null
                          : data.branch.includes("CE")
                          ? "active"
                          : null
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
                        data.branch.includes("ALL")
                          ? null
                          : data.branch.includes("IT")
                          ? "active"
                          : null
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
                        data.branch.includes("ALL")
                          ? null
                          : data.branch.includes("EXTC")
                          ? "active"
                          : null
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
                        data.branch.includes("ALL")
                          ? null
                          : data.branch.includes("ME")
                          ? "active"
                          : null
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
                        data.branch.includes("ALL")
                          ? null
                          : data.branch.includes("PPT")
                          ? "active"
                          : null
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
                        data.branch.includes("ALL")
                          ? null
                          : data.branch.includes("ECS")
                          ? "active"
                          : null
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
                        data.branch.includes("ALL")
                          ? null
                          : data.branch.includes("AIDS")
                          ? "active"
                          : null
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
                        data.branch.includes("ALL")
                          ? null
                          : data.branch.includes("AIML")
                          ? "active"
                          : null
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
                        data.branch.includes("ALL")
                          ? null
                          : data.branch.includes("CSE")
                          ? "active"
                          : null
                      }
                      onClick={handleClick("branch", data.branch)}
                    />
                    <Tags>CSE</Tags>
                  </CheckBoxMain>
                  <CheckBoxMain>
                    <CheckBox
                      value="ALL"
                      className={data.branch.includes("ALL") ? "active" : null}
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
          <Buttons create={update} type="Update" />
        </Flexdiv>
      </Form>
    </MainWrapper>
  );
};

export default UpdateAnnouncement;
