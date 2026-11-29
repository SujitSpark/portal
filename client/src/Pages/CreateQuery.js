import React, { useState, useEffect } from "react";
import styled from "styled-components";
import Note from "../Components/CommonComponents/Note";
import dropdown from "../Images/Down-arrow.svg";
import { useNavigate } from "react-router-dom";
import {
  Title,
  Form,
  Formlabel,
  FormData,
} from "../Components/CommonComponents/Forms";
import Buttons from "../Components/CommonComponents/FormButton";
import TextEditor from "../Components/TextEditor";
import ImageUploading from "react-images-uploading";
import imageValidation from "../Helpers/imageValidation";
import * as ROUTES from "../Constants/routes";
import { toast } from "react-toastify";
import DOMPurify from "dompurify";
import { createQuery, createNotification } from "../Services/alumni";
import * as constant from "../Constants/constant";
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
  color: ${(props) => props.theme.Colors.BodyText};
  font-weight: 500;
  font-size: 14px;
  text-align: center;
`;

const Option = styled.option`
  color: ${(props) => props.theme.Colors.PlaceholderText};
  background-color: ${(props) => props.theme.Colors.PlaceholderBg};
  font-family: ${(props) => props.theme.Fonts.Inter};
  cursor: pointer;
  font-size: 12px;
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
  border-radius: 50px;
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
  border: 1px dashed ${(props) => props.theme.Colors.PlaceholderBorder};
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
  /*margin-bottom: 16px;*/
  display: flex;
  align-items: center;

  justify-content: space-between;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    font-size: 20px;
  }
`;

const CreateQuery = () => {
  const navigate = useNavigate();
  let form = new formData();
  const [imageList, setImageList] = useState([]);
  const [queryData, setqueryData] = useState({
    query: "",
    body: "",
    openQueryStatus: true,
    domain: [],
  });
  const [domains, setDomains] = useState(["All"]);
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

  const onQueryImageChange = (galleryImageList) => {
    let checkSize = false,
      msg;
    let upload = galleryImageList.filter(
      (item) => Object.keys(item).length === 2
    );
    if (upload.length > 4) {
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
    setImageList(galleryImageList);
  };

  const create = () => {
    if (!queryData.query.trim()) {
      toast.warn("Please provide a title to the Query");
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
    }
    let Queryimage = imageList.filter((item) => Object.keys(item).length === 2);
    form.set("query", queryData.query);
    form.set("body", DOMPurify.sanitize(queryData.body));
    form.set("domain", JSON.stringify(domains));
    for (let i = 0; i < Queryimage.length; i++) {
      form.append("Queryimages", Queryimage[i].file);
    }
    form.set("openQueryStatus", queryData.openQueryStatus);
    console.log(form, Queryimage);

    createQuery(form)
      .then((data) => {
        if(data.data.message){
          toast.success(data.data.message);
          navigate(ROUTES.MYQUERY);
        }
        if (data) {
          createNotification(queryData).then((result) => {
            console.log("this is :", result);
            if (result.data.success) {
              // toast.success(result.data.message);
              navigate(ROUTES.MYQUERY);
            }
          });
        }
      })
      .catch((err) => {
        toast.warn(err);
      });

    //   createNotification(queryData)
    // .then((result)=>{
    //   console.log(result)
    //   if(result.data.sucess){
    //     toast.success(result.data.message);
    //     navigate(ROUTES.MYQUERY);
    //   }
    // })
    // .catch((err)=>{
    //   toast.warn(err.response.data.message);
    // })
  };

  useEffect(() => {
    document.title = "Ask A Query";
    setqueryData({ ...queryData, domain: domains });
  }, [domains]);

  return (
    <MainWrapper>
      <Title>Ask A Query</Title>
      <Form>
        <Formlabel>Title *</Formlabel>
        <FormData
          placeholder="Enter Title"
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
        <TextEditor data={queryData} setData={setqueryData} create />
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
        <Flexdiv>
          <Buttons create={create} type="POST" />
        </Flexdiv>
      </Form>
    </MainWrapper>
  );
};

export default CreateQuery;
