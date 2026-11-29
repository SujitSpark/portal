import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import styled from "styled-components";
import * as constant from "../Constants/constant";
import { updateQuery, getAQuery } from "../Services/alumni";
import TextEditor from "../Components/TextEditor";
import Note from "../Components/CommonComponents/Note";
import dropdown from "../Images/Down-arrow.svg";
import {
  Title,
  Form,
  Formlabel,
  FormData,
} from "../Components/CommonComponents/Forms";
import Buttons from "../Components/CommonComponents/FormButton";
import Loader from "../Components/CommonComponents/Loader";
import ImageUploading from "react-images-uploading";
import imageValidation from "../Helpers/imageValidation";
import { toast } from "react-toastify";
import DOMPurify from "dompurify";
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

const Option = styled.option`
  color: ${(props) => props.theme.Colors.PlaceholderText};
  background-color: ${(props) => props.theme.Colors.PlaceholderBg};
  font-family: ${(props) => props.theme.Fonts.Inter};
  cursor: pointer;
  font-size: 12.8px;
  outline: 0.7px solid ${(props) => props.theme.Colors.PlaceholderBorder};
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
    // fill: ${(props) => props.theme.Colors.BodyText} !important;
    fill: ${(props) => props.theme.Colors.PlaceholderText} !important;
    background-color: ${(props) => (props.primary ? "#5DADEC" : "transparent")};
  }
`;

const Select = styled.select`
  cursor: pointer;
  width: 100%;
  height: 33px;
  border: 0px solid ${(props) => props.theme.Colors.PlaceholderBorder};
  box-sizing: border-box;
  border-radius: 10px;
  font-size: 12px;
  padding-left: 10px;
  margin: ${(props) => (props.DatePicker ? "12px 12px 0 0" : "0 0 0 0")};
  font-family: ${(props) => props.theme.Fonts.Inter};
  margin-bottom: ${(props) => (props.dom ? "20px" : "0")};
  color: ${(props) => props.theme.Colors.PlaceholderText};
  background-color: ${(props) => props.theme.Colors.PlaceholderBg};
  appearance: none;
  background: url(${dropdown}) no-repeat right 15px center;
  outline: none;
  &:focus {
    outline: none;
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

const CheckBoxMain = styled.div`
  display: flex;
  gap: ${(props) => (props.year ? "70px" : props.main ? "50px" : null)};
  align-items: ${(props) => (props.main ? null : "center")};
  justify-content: flex-start;
  margin: 10px 0 0 0;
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

const Check = styled.label`
  font-size: 14px;
  font-weight: 300;
  margin-left: 10px;
  font-family: ${(props) => props.theme.Fonts.Inter};
  color: ${(props) => props.theme.Colors.HeaderText};
  @media ${(props) => props.theme.MediaQueries.l.query} {
    font-size: 16px;
  }
`;

const Align = styled.div`
  margin: 0 auto;
  max-width: 300px;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    max-width: 740px;
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    max-width: 1400px;
  }
  &.button {
    text-align: center;
    padding: 20px 0;
  }
`;

const BtnClear = styled.button`
  height: 35px;
  width: 100px;
  cursor: pointer;
  border: 0.7px solid ${(props) => props.theme.Colors.PlaceholderBorder};
  border-radius: 40px;
  padding: 0;
  background-color: ${(props) => props.theme.Colors.PlaceholderBg};
  // color: ${(props) => props.theme.Colors.BodyText};
    color: ${(props) => props.theme.Colors.HeaderText};
  font-weight: 500;
  font-size: 14px;
  text-align: center;
`;

const UpdateQuery = () => {
  const navigate = useNavigate();
  const { slug } = useParams();
  const [queryData, setqueryData] = useState({
    query: "",
    body: "",
    image: "",
    openQueryStatus: false,
    domain: [],
  });
  const [domains, setDomains] = useState(["All"]);
  const [imageList, setImageList] = useState([{ data_url: "" }]);
  const [loading, setLoading] = useState(false);
  const [oldImageList, setOldImageList] = useState([{ data_url: "" }]);

  const addTags = (event) => {
    if (event.target.value.trim().length !== 0) {
      setDomains([...domains, event.target.value]);
      event.target.value = "";
      event.preventDefault();
    }
  };
  const removeTags = (indexToremove) => {
    setDomains(domains.filter((_, index) => index !== indexToremove));
  };

  const handleChange = (name) => (event) => {
    let value;
    if (name === "description") {
      value = event;
      setqueryData({ ...queryData, [name]: value });
    } else if (name === "openQueryStatus")
      setqueryData({ ...queryData, [name]: !queryData.openQueryStatus });
    else {
      value = event.target.value;
      setqueryData({ ...queryData, [name]: value });
    }
  };
  const onQueryImageChange = (galleryImageList) => {
    let checkSize = false,
      msg;
    let upload = galleryImageList.filter(
      (item) => Object.keys(item).length === 2
    );
    if (upload.length > 3) {
      toast.warn("You can upload only 4 images at a time");
      return false;
    }
    for (let i = 0; i < upload.length; i++) {
      if (imageValidation(upload[i]).check) {
        checkSize = true;
        msg = imageValidation(upload[i]).msg;
        break;
      }
    }
    if (checkSize) {
      toast.warn(msg);
      return false;
    }
    console.log("galleryImageList", galleryImageList);
    console.log("imageList", imageList);
    setImageList(galleryImageList);
    // for (let i = 0; i < galleryImageList.length; i++) {
    //   if (!imageList.includes(galleryImageList[i])) {
    //     setImageList([...imageList, galleryImageList[i]]);
    //   }
    // }
  };

  const update = () => {
    console.log("Updated : ", imageList);
    if (!queryData.query.trim()) {
      toast.warn("Please provide a title to the query");
      return false;
    } else if (domains.length < 2) {
      toast.warn("Please provide atleast 1 domain tags");
      return false;
    } else if (
      !queryData.body ||
      queryData.body === "<p><br></p>" ||
      queryData.body.slice(3, queryData.body.length - 4).trim().length === 0 ||
      queryData.body.slice(3, queryData.body.length - 4).split(" ").length < 25
    ) {
      toast.warn("Please write minimum 25 words in the description");
      return false;
    } else if (imageList.length > 20) {
      toast.warn("You can upload only 20 images in gallery");
      return false;
    }

    let form = new formData();
    let temp = imageList.filter((item) => Object.keys(item).length === 1);
    // let temp1 = oldImageList.filter((item) => Object.keys(item).length === 1);

    let Queryimage = imageList.filter((item) => Object.keys(item).length === 2);
    console.log(imageList);
    console.log(oldImageList, Queryimage);
    form.set("query", queryData.query);
    form.set("body", DOMPurify.sanitize(queryData.body));
    form.set("domain", JSON.stringify(domains));
    form.set("openQueryStatus", queryData.openQueryStatus);
    for (let i = 0; i < Queryimage.length; i++) {
      form.append("Queryimages", Queryimage[i].file);
    }
    let oldGalleryImage = [];
    for (let i = 0; i < temp.length; i++) {
      oldGalleryImage.push(temp[i].data_url);
    }
    console.log(oldGalleryImage);
    console.log(Queryimage);
    form.set("oldGallery", JSON.stringify(oldGalleryImage));

    updateQuery(form, slug)
      .then((result) => {
        if (result.data.success) {
          toast.success(result.data.message);
          navigate(-1);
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
    getAQuery(slug)
      .then((result) => {
        console.log(result);
        document.title = `Update query | ${result.data.data.result.query}`;
        setqueryData(result.data.data.result);
        setDomains(result.data.data.result.domain);
        setImageList(() => {
          let temporary = [];
          result.data.data.result.images.forEach((item) => {
            temporary.push({ data_url: item });
          });
          setOldImageList(() => {
            let temp = [];
            result.data.data.result.images.forEach((item) => {
              temp.push({ data_url: item });
            });
            return temp;
          });
          return temporary;
        });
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
        <Title>Edit Query</Title>
        <Form>
          <Formlabel>Title *</Formlabel>
          <FormData
            placeholder="Enter Title"
            value={queryData.query}
            onChange={(e) => {
              setqueryData({ ...queryData, query: e.target.value });
            }}
          />
          <Formlabel>Add Domain Tags *</Formlabel>
          <TagMaindiv>
            <Taglist>
              {domains.map((domain, index) =>
                domain === "All" ? null : (
                  <Tagdiv key={index}>
                    <Tags>{domain}</Tags>
                    <CrossLogo
                      onClick={() => {
                        removeTags(index);
                      }}
                    >
                      <box-icon name="x"></box-icon>
                    </CrossLogo>
                  </Tagdiv>
                )
              )}
            </Taglist>
            <Select
              type="text"
              id="domains"
              name="domains"
              // value={domains[0]}
              onChange={(e) => {
                addTags(e);
              }}
            >
              <Option value="Enter your Domain">Enter your Domain</Option>
              {constant.Querydomain.map((domainOption, index) =>
                domains.includes(domainOption) || domains === "All" ? null : (
                  <Option value={domainOption}>{domainOption} </Option>
                )
              )}
            </Select>
          </TagMaindiv>

          <Formlabel>Description *</Formlabel>
          <TextEditor data={queryData} setData={setqueryData} />
          <ProfileContainer>
            <Heading>Upload Image</Heading>

            <ImageUploading
              multiple
              value={imageList}
              onChange={onQueryImageChange}
              maxNumber={20}
              dataURLKey="data_url"
            >
              {({
                imageList,
                onImageUpload,
                onImageRemove,
                onImageRemoveAll,
                isDragging,
                dragProps,
              }) => (
                <>
                  <ImageContainer>
                    {imageList.map((image, index) => (
                      <ImageComponent key={index}>
                        <Image src={image.data_url} alt="" />
                        <RemoveImg onClick={() => onImageRemove(index)}>
                          <box-icon name="x"></box-icon>
                        </RemoveImg>
                      </ImageComponent>
                    ))}
                    <AddImage
                      style={isDragging ? { color: "red" } : null}
                      onClick={onImageUpload}
                      {...dragProps}
                    >
                      <box-icon name="plus"></box-icon>
                    </AddImage>
                  </ImageContainer>
                  <Align>
                    <BtnClear onClick={onImageRemoveAll}>Clear All</BtnClear>
                  </Align>
                </>
              )}
            </ImageUploading>
            <Note />
          </ProfileContainer>

          <CheckBoxMain>
            <CheckBox
              className={queryData.openQueryStatus ? null : "active"}
              onChange={handleChange("openQueryStatus")}
            />
            <Check>Is your query solved?</Check>
          </CheckBoxMain>

          <Flexdiv>
            <Buttons create={update} type="UPDATE" />
          </Flexdiv>
        </Form>
      </>
    </MainWrapper>
  );
};

export default UpdateQuery;
