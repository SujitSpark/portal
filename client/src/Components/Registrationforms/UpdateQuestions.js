import React, { useState, useEffect } from "react";
import styled from "styled-components";
import ImageUploading from "react-images-uploading";
import Note from "../CommonComponents/Note";
import "react-datepicker/dist/react-datepicker.css";
import Toggle from "../CommonComponents/Toggle";
import Delete from "../../Images/Deleteq.svg";
import Addq from "../../Images/Addquestion.svg";
import Downq from "../../Images/Down-arrow.svg";
import Upq from "../../Images/Up-arrow.svg";
import { Pie, defaults } from "react-chartjs-2";
import imageValidation from "../../Helpers/imageValidation";
import { toast } from "react-toastify";
import { fieldType } from "../../Constants/constant";
import Datepicker from "react-datepicker";
import { deleteResponses, deleteResponse } from "../../Services/forms";
import { useNavigate } from "react-router-dom";
import * as ROUTES from "../../Constants/routes";
import { useLocation } from "react-router-dom";


const Maindiv = styled.div`
  background-color: #ffffff;
  margin: 32px auto 32px auto;
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  border-radius: 10px;
  max-width: 750px;
`;

const FormFlex = styled.div`
display:flex;
flex-direction:column;



`
const MainContainer = styled.div`
  // @media ${(props) => props.theme.MediaQueries.l.query} {
  //   max-width: 750px;
  //   margin: 0 auto;
  // }
`;

const FormInput = styled.input`
  padding: 10px 10px;
  border: 1px solid ${(props) => props.theme.Colors.CardBorder};
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  width: ${(props) =>
    props.fixwidth ? "100%" : props.fixinput ? "90.5%" : "auto"};
  margin: ${(props) =>
    props.extramargin
      ? "9.6px 4.8px"
      : props.margin
        ? "9.6px 0px 9.6px 17px"
        : "9.6px 0"};
  color: #4d565b;
  font-size: 12.8px;
  border-radius: 8px;
  &:focus {
    color: #4d565b;
    border: 1px solid ${(props) => props.theme.Colors.CardBorder};
    outline: none;
  }
  &:valid {
    color: #4d565b;
  }
  @media ${(props) => props.theme.MediaQueries.s.query} {
    width: ${(props) =>
    props.fixwidth ? "100%" : props.fixinput ? "97.5%" : "auto"};
  }
  @media ${(props) => props.theme.MediaQueries.m.query} {
    font-size: 16px;
    width: ${(props) =>
    props.fixwidth ? "100%" : props.fixinput ? "97.5%" : "auto"};
  }
`;

const QuestionInput = styled(FormInput)`
  margin: 0 9.6px;
  width: 100%;
`;

const FormSelect = styled.select`
  padding: 10px 10px;
  border: 1px solid ${(props) => props.theme.Colors.CardBorder};
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  width: ${(props) => (props.fixwidth ? "131px" : "auto")};
  background: none;
  margin: 9.6px 0px 9.6px 17px;
  color: #4d565b;
  font-size: 12.8px;
  border-radius: 8px;
  cursor: pointer;
  &:focus {
    color: #4d565b;
    border: 1px solid ${(props) => props.theme.Colors.CardBorder};
    outline: none;
  }
  &:valid {
    color: #4d565b;
  }
  @media ${(props) => props.theme.MediaQueries.s.query} {
    width: ${(props) => (props.fixwidth ? "30%" : "auto")};
    margin: 9.6px 0;
  }
  @media ${(props) => props.theme.MediaQueries.m.query} {
    font-size: 16px;
  }
`;

export const FormTextArea = styled.textarea`
  padding: 10px 10px;
  border: 1px solid ${(props) => props.theme.Colors.CardBorder};
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  width: ${(props) => (props.fixwidth ? "91%" : "100%")};
  min-height: 160px;
  max-height: 160px;
  margin: ${(props) => (props.margin ? "9.6px 0px 9.6px 17px" : "9.6px 0")};
  color: #4d565b;
  font-size: 12.8px;
  border-radius: 8px;
  resize: vertical;
  &:focus {
    color: #4d565b;
    border: 1px solid ${(props) => props.theme.Colors.CardBorder};
    outline: none;
  }
  &:valid {
    color: #4d565b;
  }
  @media ${(props) => props.theme.MediaQueries.s.query} {
    width: ${(props) => (props.fixwidth ? "97.5%" : "100%")};
  }
  @media ${(props) => props.theme.MediaQueries.m.query} {
    font-size: 16px;
  }
`;

const FlexDiv = styled.div`
  width: auto;
  display: flex;
  justify-content: space-between;
  gap:20px;
  align-items:center
`;

const Margin = styled.div`
  margin-left: 20px;
  width: 100%;
`;

const ToggleDiv = styled.div`
  @media ${(props) => props.theme.MediaQueries.s.query} {
    display: flex;
    align-items: center;
  }
`;

const Tabs = styled.div`
  display: flex;
  align-items: center;
 background-color:${(props) => props.colorBG};
  border-radius: 10px 10px 0px 0;
`;

const QuestionDiv = styled.div`
  width: 50%;
  height: 52px;
  color: #385e73;
  cursor: pointer;

  &.questionDiv-active {
    border-radius: 10px 10px 0px 0;
    color: #1d516f;
    background-color: #fff;
  }
`;

const Question = styled.h1`
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  font-weight: 900;
  font-size: 16px;
  text-align: center;
  background: none;
  margin: 16px 0;
   color:rgb(198, 220, 232);
     &.question-active {
    color: #1d516f;
  }
`;

const QuestionContent = styled.div`
  background-color: ${(props) => (props.white ? "#ffffff" : "none")};
  margin: ${(props) => (props.margin ? " 0 auto" : " 0 auto 32px auto")};
  border-radius: ${(props) => (props.white ? "10px" : "0")};
  padding: ${(props) => (props.padding ? "0 0" : "16px 16px")};
  width: 100%;
  &.question {
    display: none;
  }
  &.question-active {
    display: block;
  }
  @media ${(props) => props.theme.MediaQueries.s.query} {
    max-width: 750px;
    padding: ${(props) => (props.padding ? "0 0" : "16px 16px")};
  }
`;

const ResponseDiv = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  width: 50%;
  padding: 10px auto;
  border-radius: 10px 10px 10px 10px;
  cursor: pointer;

  &.responseDiv-active {
    border-radius: 10px 10px 0px 0;
    background-color: #fff;
  }
`;

const Responses = styled.h1`
  color:rgb(198, 220, 232);
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  font-weight: 900;
  font-size: 16px;
  margin-right: 5px;

  &.response-active {
    color: #1d516f;
  }
`;

const Count = styled.p`
  color: #bde7ff;
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  font-weight: 900;
  font-size: 16px;

  &.count-active {
    color: #1d516f;
  }
`;

const Questionid = styled.p`
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  color: #4d565b;
  font-size: 19.2px;
  margin: 0;
  font-weight: 700;
`;

const Answerlabel = styled.label`
  color: #4d565b;
  font-size: 12.8px;
  display: flex;
  align-items: center;
  @media ${(props) => props.theme.MediaQueries.s.query} {
    font-size: 16px;
  }
`;

const FeatureDiv = styled.div`
  display: flex;
  justify-content: flex-end;
  margin: ${(props) => (props.top ? "0 0 60px 0" : "0")};
`;

const ResponsesContent = styled.div`
  background-color: ${(props) => (props.white ? "#ffffff" : "none")};
  margin: ${(props) => (props.margin ? " 0 auto" : " 0 auto 32px auto")};
  border-radius: ${(props) => (props.white ? "10px" : "0")};
  padding: ${(props) => (props.padding ? "0 0" : "16px 16px")};
  &.response {
    display: none;
  }
  &.respose-active {
    display: block;
  }
  @media ${(props) => props.theme.MediaQueries.s.query} {
    width: 100%;
    max-width: 750px;
    padding: ${(props) => (props.padding ? "0 0" : "16px 16px")};
  }
`;

const MainResponse = styled.div`
  display: flex;
  justify-content: center;
  text-align: center;
  align-items: center;
  flex-direction: column;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    flex-direction: row;
  }
`;

const ResponseCount = styled.div`
  @media ${(props) => props.theme.MediaQueries.m.query} {
    width: 50%;
  }
`;

const MainCount = styled.p`
  font-size: 22.4px;
  margin: 20px 0 0 0;
  color: #1d516f;
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  font-weight: 800;
  @media ${(props) => props.theme.MediaQueries.m.query} {y
    font-size: 40px;
  }
`;

const TotalResponse = styled.p`
  font-size: 12.8px;
  margin: 10px 0 0 0;
  color: #b2b8cc;
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  font-weight: 800;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    font-size: 19.2px;
  }
`;

const Accepting = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    width: 50%;
    text-align: center;
  }
`;

const ResponseTab = styled.button`
  font-size: 14.4px;
  width: 100%;
  margin: 0 15px;
  border: none;
  background: none;
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  font-weight: 900;
  color: #b2b8cc;
  &.active-tabs {
    color: #1d516f;
  }
  &.active-tabs {
    border-bottom: 0 solid transparent;
  }
  &.tabs {
    padding: 15px 0;
    cursor: pointer;
    box-sizing: content-box;
    position: relative;
    outline: none;
  }
  &.active-tabs::after {
    content: "";
    position: absolute;
    top: 37px;
    left: 50%;
    transform: translateX(-50%);
    width: 40px;
    height: 2px;
    background: #ffc267;
    border: 1px solid #ffc267;
    border-radius: 18px;
  }
  @media ${(props) => props.theme.MediaQueries.m.query} {
    font-size: 16px;
  }
`;

const ResponseTabs = styled.div`
  margin-top: 16px;
  margin-bottom: 8px;
  width: 100%;
  display: flex;
  justify-content: space-around;
`;

const Featureimg = styled.img`
  fill: #ffff;
  width: 18px;
  height: auto;
  margin-right: 20px;
  cursor: pointer;
`;

// const ResQuestionNo = styled.p`
//   color: #4d565b;
//   font-size: 20.8px;
//   font-family: ${(props) => props.theme.Fonts.Quicksand};
//   font-weight: 700;
//   margin: 0 20px 0 0;
// `;

// const ResQuestion = styled.p`
//   color: #4d565b;
//   font-size: 20.8px;
//   font-family: ${(props) => props.theme.Fonts.Quicksand};
//   font-weight: 700;
//   margin: 0;
// `;

const MaxWidth = styled.div`
  margin: 0 auto;
  max-width: 277px;
  @media ${(props) => props.theme.MediaQueries.s.query} {
    max-width: 460px;
    padding-right: 144px;
  }
  @media ${(props) => props.theme.MediaQueries.m.query} {
    max-width: 710px;
    margin-left: -128px;
    padding: 0;
  }
`;

const Chart = styled.div`
  margin: 0 auto;
  padding-top: 16px;
  height: 150px;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    height: 200px;
    width: 100%;
  }
`;

defaults.plugins.legend.position = "right";

const ResCount = styled.p`
  color: #b2b8cc;
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  font-weight: 700;
  margin-left: 36px;
  margin-top: 8px;
  font-size: 12.8px;
  @media ${(props) => props.theme.MediaQueries.s.query} {
    font-size: 16px;
  }
  @media ${(props) => props.theme.MediaQueries.m.query} {
    font-size: 16px;
    margin-left: 224px;
  }
`;

const ResQuestionDiv = styled.div`
  display: flex;
  justify-content: flex-start;
  align-items: flex-start;
`;

const QuestionIcons = styled.a`
  display: flex;
  align-items: center;
  color: #4d565b;
  cursor: pointer;
  & box-icon {
    fill: #4d565b;
  }
`;

const OptionListDiv = styled.ul`
  position: absolute;
  background-color: none;
  width: 250px;
  z-index: 1;
  visibility: hidden;
  text-align: left;
  margin-left: -220px;
  transition: all 0.1s;
  box-shadow: 0px 42px 193px rgba(0, 0, 0, 0.06),
    0px 17.1113px 34.9987px rgba(0, 0, 0, 0.0279534),
    0px 9.4682px 3.4133px rgba(0, 0, 0, 0.00917414);
`;

const Options = styled.div`
  cursor: pointer;
  margin: 2px 0 0 15px;
  & box-icon {
    fill: #1d516f;
    font-size: 12.8px;
  }

  &:hover ${OptionListDiv} {
    visibility: visible;
  }
`;

const OptionIcon = styled.a`
  & box-icon {
    height: 18px;
    width: auto;
    margin-right: 12px;
    margin-top: 2px;
    fill: #7395a8;
  }

  &.delete box-icon {
    fill: #ff5d61;
  }
`;

const OptionContent = styled.a`
  font-size: 12px;
  color: #7395a8;
  font-weight: 500;

  &.delete {
    color: #ff5d61;
  }
`;

const OptionList = styled.li`
  position: relative;
  color: #7395a8;
  background-color: #ffff;
  font-family: ${(props) => props.theme.Fonts.Inter};
  font-size: 18px;
  padding: 12.5px 15px;
  display: flex;
  justify-content: flex-start;
  align-items: center;
  cursor: pointer;

  &:hover {
    background-color: #f0f3fb;
  }
  &:hover ${OptionContent} {
    color: #1d516f;
  }
  &:hover ${OptionIcon} {
    & box-icon {
      fill: #1d516f;
    }
  }
`;

const IndividualTab = styled.div`
  background: #ff9f0f;
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 25px;
  padding: 0px 10px;
`;

const IndividualIcon = styled.a`
  & box-icon {
    fill: #ffff;
    opacity: 0.6;
    margin: ${(props) =>
    props.arrowmargin ? "4.8px 9.6px 0 9.6px" : "0 12.8px"};
    height: 24px;
    width: auto;

    &.delete box-icon {
      fill: #ff5d61;
    }

    &:hover {
      opacity: 1;
    }
  }
`;

const ResponseNumber = styled.p`
  font-family: ${(props) => props.theme.Fonts.Inter};
  color: #ffff;
  font-weight: 700;
  text-align: center;
  width: 110px;
`;

const ResponseLabel = styled.label`
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  color: #4d565b;
  font-weight: 700;
  padding: 0 11.2px;
  &.not-select {
    color: #b2b8cc;
  }
`;

const ResponseFlex = styled.div`
  color: #4d565b;
  font-size: 12.8px;
  display: flex;
  align-items: center;
  margin: 0 0 16px 0;
  @media ${(props) => props.theme.MediaQueries.s.query} {
    font-size: 16px;
  }
`;

const RadioBtn = styled.div`
  background: #4d565b;
  width: 8px;
  border-radius: 100%;
  aspect-ratio: 1;
  margin-right: 5.6px;
  margin-left: 3px;
  box-shadow: 0 0 0 3px #ffff, 0 0 0 4px #4d565b;
  &.not-select {
    background: #ffff;
    box-shadow: 0 0 0 3px #ffff, 0 0 0 4px #b2b8cc;
  }
`;

const CheckBoxDiv = styled.div`
  height: 18px;
  width: 18px;
  border-radius: 5px;
  border: 1px solid;
  border-color: #4d565b;
  cursor: pointer;
  &.not-select {
    border-color: #b2b8cc;
  }
`;

const CheckBox = styled.div`
  display: block;
  position: relative;
  /* content: "✔"; */
  height: 10px;
  width: 10px;
  top: -3px;
  left: 1px;
  color: #4d565b;
  visibility: visible;
  &.not-select {
    visibility: hidden;
  }
`;

const QuestionLabel = styled.label`
  margin-left: 12px;
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  color: #4d565b;
  font-weight: 700;
  font-size: 19.2px;
`;

const ResponsePara = styled.p`
  padding: 11.2px;
  margin: 0;
  border: 1px solid ${(props) => props.theme.Colors.CardBorder};
  border-radius: 8px;
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  color: #4d565b;
  font-weight: 700;
  font-size: 16px;
 
 word-wrap: break-word; 

`;
const ImageContainer = styled.div`
  display: flex;
  gap: 20px;
  flex-wrap: wrap;
  justify-content: center;
  padding:20px 20px;
  border:1px solid ${(props) => props.theme.Colors.CardBorder};
  border-radius:20px;
  background-color:rgb(240, 253, 253);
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

const Image = styled.img`
   width: 220px;
  height: 200px;
  object-fit:cover;
  flex-wrap:wrap;
  border-radius:20px;
  border:3px solid black;
`;

const AddImage = styled.div`
  width: 220px;
  height: 200px;
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  border: 0.7px solid  ${(props) => props.theme.Colors.CardBorder} ;
  border-radius: 25px;
  display: flex;
  align-items: center;
  color:grey;
  text-align:center;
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


const UpdateQuestions = ({ ResponseData, Formdata, setFormdata, fields, setFields, changeFormTitle, images, setImages, id, BackgroundImage }) => {
  // const [StartDate, setStartDate] = useState(null);
  // const [EndDate, setEndDate] = useState(null);
  const location = useLocation();
  const navigate = useNavigate()
  const [ToggleIndividualRes, setToggleIndividualRes] = useState(0);
  const [ToggleTab, setToggleTab] = useState(1);
  const [toggleResponseTab, settoggleResponseTab] = useState(1);
  useEffect(() => {
    if (location.state?.ToggleTab) {
      setToggleTab(location.state.ToggleTab);
    }
  }, [location]);
  

  const colorBG = BackgroundImage.bgC;


  const IndividualResponse = ResponseData[ToggleIndividualRes];
  const roleModel = IndividualResponse?.submittedBy?.["roleModel"];

  useEffect(() => {
    if (location.state?.ToggleTab) {
      setToggleTab(location.state.ToggleTab);
    }
  }, [location]);

  const downloadCSV = () => {
    let data = []
    let headers = ["name", "email","prn","year"]

    Formdata.fields.map((field) => {
      headers.push(field.label)

    })
    data.push(headers)
    ResponseData.map((response) => {
      let personal = [
        response.submittedBy.name,
        response.submittedBy.email,
        response.submittedBy.role.prn,
        response.submittedBy.role.year,
      ];
      let eachResponse = Object.values(response.response).map(options => {
        return `"${options.join(", ")}"`;
      });
      let finalResponse = [...personal, ...eachResponse]
      data.push(finalResponse)
    })



    let csvContent = "data:text/csv;charset=utf-8,"
      + data.map(e => e.join(",")).join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "responses.csv");
    document.body.appendChild(link);
    link.click();
  };


  const setActiveForm = () => {
    setFormdata({ ...Formdata, isActive: !Formdata.isActive });

  }


  const onChange = (imageList) => {
    const imageFile = imageList[0];
    if (imageList.length > 0) {
      if (imageValidation(imageFile).check) {
        toast.warn(imageValidation(imageFile).msg);
        return false;
      }
    }
    setImages(imageList);
    if (imageFile) {
      setFormdata({ ...Formdata, image: imageFile.file });

    }
  };

  const changeQuestion = (text, i) => {
    let Newquestion = [...fields];
    Newquestion[i].label = text;
    setFields(Newquestion);
  };

  const Addtype = (type, i) => {
    if (!type) {
      toast.error("Please select a valid type.");
      return;
    }

    let newqtype = [...fields];
    newqtype[i].type = type;
    setFields(newqtype);
  };

  const changeOption = (type, i, j) => {
    let newoptiontype = [...fields];
    newoptiontype[i].options[j] = type;
    setFields(newoptiontype);
  };

  const Deleteoption = (i, j) => {
    let removeoption = [...fields];
    if (removeoption[i].options.length > 1)
      removeoption[i].options.splice(j, 1);
    setFields(removeoption);
  };

  const Addoption = (i) => {
    let addoption = [...fields];
    if (addoption[i].options.length >= 0)
      addoption[i].options.push("");
    setFields(addoption);
  };

  const Deletequestion = (i) => {
    let question = [...fields];
    if (question.length > 1) question.splice(i, 1);
    setFields(question);
  };

  const Addnewquestion = (i) => {
    setFields([
      ...fields,
      {
        id: i,
        label: "",
        type: "radio",
        options: [],
        isRequired: false,
      },
    ]);
  };

  const setqRequired = (i, isChecked) => {
    let requiredq = [...fields];
    requiredq[i].isRequired = isChecked;
    setFields(requiredq);

  };

  const MoveDown = (startindex, endindex) => {
    let lastitem = fields.length;
    if (startindex !== lastitem - 1) {
      let arraylist = [...fields];
      const result = Array.from(arraylist);
      const [removed] = result.splice(startindex, 1);
      result.splice(endindex, 0, removed);
      setFields(result);
    }
  };

  const MoveUp = (startindex, endindex) => {
    if (startindex !== 0) {
      let arraylist = [...fields];
      const result = Array.from(arraylist);
      const [removed] = result.splice(startindex, 1);
      result.splice(endindex, 0, removed);
      setFields(result);
    }
  };

  const handleDelete = (id) => {
    const isConfirmed = window.confirm("Are you sure you want to delete all responses for this form?");
    if (isConfirmed) {
      deleteResponses(id)
        .then((response) => {
          toast.success(response.data.message)
          navigate(ROUTES.FORMS)
        })
    }
  }

  const handleDeleteResponse = (id) => {

    deleteResponse(id)
      .then((response) => {
        toast.success(response.data.message)
        navigate(ROUTES.FORMS)

      }).catch((err) => {
        toast.warn("Something went wrong")
      })
  }

  const DisplayResponse = (responses, field, i) => {
    if (
      field.type === "text" ||
      field.type === "textarea" || field.type === "url" || field.type === "number" ||
      field.type === "time" || field.type === "email" || field.type === "dropdown") {
      return responses.map((res, index) => {
        return <ResponsePara>{res}</ResponsePara>;
      });
    } else if (field.type === "checkbox") {
      return (
        <div>
          {field.options.map((option, index) => {
            // Check if the current option is selected
            const isSelected = responses.includes(option);

            return (
              <div key={index}>
                <ResponseFlex>
                  <CheckBoxDiv className={!isSelected ? "not-select" : ""}>
                    <CheckBox className={!isSelected ? "not-select" : ""}>
                      ✔
                    </CheckBox>
                  </CheckBoxDiv>
                  <ResponseLabel className={!isSelected ? "not-select" : ""}>
                    {option}
                  </ResponseLabel>
                </ResponseFlex>
              </div>
            );
          })}
        </div>
      );
    } else if (field.type === "radio") {
      return (
        <div>
          {field.options.map((res, index) => {
            const isSelected = responses.includes(res);

            return (
              <div key={index}>
                <ResponseFlex>
                  <RadioBtn
                    className={!isSelected ? "not-select" : ""}
                  />
                  <ResponseLabel
                    className={!isSelected ? "not-select" : ""}
                  >
                    {res}
                  </ResponseLabel>
                </ResponseFlex>
              </div>
            );
          })}
        </div>
      );
    }

    else if (field.type === "date") {
      return responses.map((res, index) => {
        const date = new Date(res);
        const formattedDate = date.toLocaleString(
          "en-US", {
          year: "numeric",
          month: "numeric",
          day: "numeric",
        });
        return <ResponsePara>{formattedDate}</ResponsePara>;
      });
    }
  };




  const DisplayOption = (field, i) => {
    if (Array.isArray(field.options)) {
      if (field.type === "text") {
        return (<></>
          // <FormInput
          //   placeholder="Enter your Response"
          //   margin
          //   fixinput
          //   name="text"
          //   type={field.type}
          //   required={field.isRequired}

          // />
        );
      } else if (field.type === "checkbox") {
        return field.options.map((ques, index) => {
          return (
            <div key={index}>
              <Answerlabel>
                <FormInput
                  name="checkbox"
                  type={field.type}
                  required={field.isRequired}
                />
                <FormInput
                  placeholder="Add Option"
                  value={ques}
                  onChange={(e) => {
                    changeOption(e.target.value, i, index);
                  }}
                  extramargin
                />
                <QuestionIcons
                  onClick={() => {
                    Deleteoption(i, index);
                  }}
                >
                  <box-icon name="x"></box-icon>
                </QuestionIcons>
              </Answerlabel>
            </div>
          );
        });
      } else if (field.type === "textarea") {
        return (<></>
          // <FormTextArea
          //   placeholder="Enter your Response"
          //   fixwidth
          //   margin
          //   name="textarea"
          //   type={field.type}
          //   required={field.isRequired}
          // />
        );
      } else if (field.type === "email") {
        return (<></>
          // <FormInput
          //   placeholder="Enter Your Email"
          //   margin
          //   fixinput
          //   name="email"
          //   type={field.type}
          //   required={field.isRequired}
          //   pattern="[a-zA-Z0-9._%+-]+@gst\.sies\.edu\.in"
          //   title="Enter a valid GST email ID (e.g., example@gst.sies.edu.in)"
          // />
        );
      }
      else if (field.type === "date") {
        return (<></>
          // <Datepicker
          //   dateFormat="dd/MM/yyyy"
          //   minDate={new Date()}
          //   placeholderText="Enter the Date"
          //   customInput={<FormInput margin
          //     fixinput />}
          // />
        );
      } else if (field.type === "url") {
        return (<></>
          // <FormInput
          //   placeholder="Enter Required URL"
          //   margin
          //   fixinput
          //   name="url"
          //   type={field.type}
          //   required={field.isRequired}
          //   pattern="https?://[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}.*"
          //   title="Please enter a valid URL"

          // />
        );
      }
      else if (field.type === "time") {
        return (<></>
          // <FormInput
          //   placeholder="Enter the Time"
          //   margin
          //   fixinput
          //   name="time"
          //   type={field.type}
          //   required={field.isRequired}
          // />
        );
      }
      else if (field.type === "number") {
        return (<></>
          // <FormInput
          //   placeholder="Enter Your Response"
          //   margin
          //   fixinput
          //   name="number"
          //   min="0"
          //   type={field.type}
          //   required={field.isRequired}

          // />
        );
      }
      else if (field.type === "dropdown") {
        return field.options.map((ques, index) => {
          return (
            <Answerlabel>
              <FormInput
                type="text"
                placeholder="Add Option"
                value={ques}
                onChange={(e) => {
                  changeOption(e.target.value, i, index);
                }}
                extramargin
              />
              <QuestionIcons
                onClick={() => {
                  Deleteoption(i, index);
                }}
              >
                <box-icon name="x"></box-icon>
              </QuestionIcons>
            </Answerlabel>
          )
        });
      }
      else if (field.type === "radio") {
        return field.options.map((ques, index) => {
          return (
            <div key={index}>
              <Answerlabel>
                <RadioBtn
                  name="radio"
                  type={field.type}
                  required={field.required}
                  className="not-select"
                />
                <FormInput
                  placeholder="Add Option"
                  value={ques}
                  onChange={(e) => {
                    changeOption(e.target.value, i, index);
                  }}
                  extramargin
                />
                < QuestionIcons
                  onClick={() => {
                    Deleteoption(i, index);
                  }}
                >
                  <box-icon name="x"></box-icon>
                </QuestionIcons>
              </Answerlabel>
            </div>
          );
        });
      }
    } else {
      return null;
    }
  }

  return (
    <>
      <MainContainer>
        <Maindiv>
          <Tabs colorBG={colorBG}>
            <QuestionDiv
              className={ToggleTab === 1 ? "questionDiv-active" : null}
              onClick={() => setToggleTab(1)}
            >
              <Question className={ToggleTab === 1 ? "question-active" : null}>Questions</Question>
            </QuestionDiv>
            <ResponseDiv
              onClick={() => setToggleTab(2)}
              className={ToggleTab === 2 ? "responseDiv-active" : null}
            >
              <Responses className={ToggleTab === 2 ? "response-active" : null}>
                Responses
              </Responses>
              <Count className={ToggleTab === 2 ? "count-active" : null}>
                {ResponseData.length}
              </Count>
            </ResponseDiv>
          </Tabs>
          <QuestionContent
            className={ToggleTab === 1 ? "question-active" : "question"}
            margin
          >
            <>
              <ImageUploading
                single
                value={images}
                onChange={onChange}
                dataURLKey="data_url"
              >
                {({
                  imageList,
                  onImageUpload,
                  onImageRemove,
                  dragProps,
                }) => (
                  <>
                    <ImageContainer>
                      {imageList.map((image, index) => (
                        <ImageComponent>
                          <Image src={image.data_url} alt="" />
                          <RemoveImg onClick={() => {
                            onImageRemove(index);
                          }}>
                            <box-icon name="x"></box-icon>
                          </RemoveImg>
                        </ImageComponent>



                      ))}
                      {imageList.length === 0 && (

                        <AddImage
                          onClick={onImageUpload}
                          {...dragProps}
                        >
                          <box-icon name='images'></box-icon>
                        </AddImage>
                      )}

                    </ImageContainer>

                  </>


                )}
              </ImageUploading>
              <br></br>
              <FormInput
                placeholder="Add Form Title"
                fixwidth
                value={Formdata.title}
                onChange={(e) => {
                  setFormdata({
                    ...Formdata,
                    title: e.target.value,
                  });
                  changeFormTitle(e.target.value);
                }}
              />

              <FormTextArea
                placeholder="Add Form Description"
                value={Formdata.description}
                onChange={(e) => {
                  setFormdata({
                    ...Formdata,
                    description: e.target.value,
                  });
                }}
              />

            </>
          </QuestionContent>
          <ResponsesContent
            className={ToggleTab === 2 ? "reponse-active" : "response"}
            margin
          >
            <MainResponse>
              <ResponseCount>
                <MainCount>{ResponseData.length}</MainCount>
                <TotalResponse>Total Responses</TotalResponse>
              </ResponseCount>
              <Accepting>
                <Toggle
                  long
                  checked={Formdata.isActive}
                  onChange={() => setActiveForm()}
                  Tag="Accepting responses"
                />
                <Options>
                  <box-icon name="dots-vertical-rounded"></box-icon>
                  <OptionListDiv>
                    <OptionList>
                      <OptionIcon>
                        <box-icon name="download"></box-icon>
                      </OptionIcon>
                      <OptionContent onClick={downloadCSV}>Download responses (.csv)</OptionContent>
                    </OptionList>
                    <OptionList onClick={() => handleDelete(Formdata._id)}>
                      <OptionIcon>
                        <box-icon
                          name="trash-alt"
                          type="solid"
                          className="delete"
                        ></box-icon>
                      </OptionIcon>
                      <OptionContent className="delete">
                        Delete all responses
                      </OptionContent>
                    </OptionList>
                  </OptionListDiv>
                </Options>
              </Accepting>
            </MainResponse>
            <ResponseTabs>
              <ResponseTab
                className={
                  toggleResponseTab === 2 ? "tabs active-tabs" : "tabs"
                }
                onClick={() => settoggleResponseTab(2)}
              >
                Individual
              </ResponseTab>
            </ResponseTabs>
          </ResponsesContent>
        </Maindiv>
      </MainContainer>
      <ResponsesContent
        className={
          ToggleTab === 2
            ? toggleResponseTab === 1
              ? "reponse-active"
              : "response"
            : "response"
        }
        padding
      >
      </ResponsesContent>
      <>
        <ResponsesContent
          className={
            ToggleTab === 2
              ? toggleResponseTab === 2
                ? "reponse-active"
                : "response"
              : "response"
          }
          padding
        >
          <FeatureDiv top>
            <IndividualTab>
              {/* <IndividualIcon>
                <box-icon name="printer" type="solid"></box-icon>
              </IndividualIcon> */}
              <IndividualIcon className="delete"   onClick={() => {
    if (IndividualResponse && IndividualResponse._id) {
      handleDeleteResponse(IndividualResponse._id);
    } else {
      toast.warn("No response recorded");
    }
  }} 
  >
                <box-icon name="trash-alt" type="solid"></box-icon>
              </IndividualIcon>
              <IndividualIcon arrowmargin>
                <box-icon
                  name="chevron-left"
                  onClick={() => {
                    if (
                      ResponseData[ToggleIndividualRes - 1] != null
                    ) {
                      setToggleIndividualRes(ToggleIndividualRes - 1);
                    }
                  }}
                ></box-icon>
              </IndividualIcon>
              <ResponseNumber>Response {ToggleIndividualRes + 1}</ResponseNumber>
              <IndividualIcon
                arrowmargin
                onClick={() => {
                  if (
                    ResponseData[ToggleIndividualRes + 1] != null
                  ) {
                    setToggleIndividualRes(ToggleIndividualRes + 1);
                  }
                }}
              >
                <box-icon name="chevron-right"></box-icon>
              </IndividualIcon>
            </IndividualTab>
          </FeatureDiv>
        </ResponsesContent>


        <>
          {roleModel === "Student" &&
            <ResponsesContent
              className={
                ToggleTab === 2
                  ? toggleResponseTab === 2
                    ? "reponse-active"
                    : "response"
                  : "response"
              }
              white
            >

              <div>
                <h1 style={{ fontWeight: "700",color: "#4d565b", fontFamily:"Quicksand, sans-serif"}}>Basic Information</h1>
                <br></br>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
                  <FormFlex>
                    <ResponseLabel>Name</ResponseLabel>
                    <FormInput
                      id="name"
                      type="text"
                      value={IndividualResponse.submittedBy.name}
                    >
                    </FormInput>
                  </FormFlex>
                  <FormFlex>
                    <ResponseLabel>PRN</ResponseLabel>
                    <FormInput
                      id="prn"
                      type="text"
                      value={IndividualResponse.submittedBy.role.prn}
                    >
                    </FormInput>
                  </FormFlex>
                  <FormFlex>
                    <ResponseLabel>Year</ResponseLabel>
                    <FormInput
                      style={{ width: "65px" }}
                      id="prn"
                      type="text"
                      value={IndividualResponse.submittedBy.role.year}
                    >
                    </FormInput>
                  </FormFlex>
                  <FormFlex>
                    <ResponseLabel>Email</ResponseLabel>
                    <FormInput
                      id="prn"
                      type="text"
                      value={IndividualResponse.submittedBy.email}
                    >
                    </FormInput>
                  </FormFlex>
                </div>
              </div>
            </ResponsesContent>}
          {IndividualResponse?.formId?.fields?.map((field, i) => {
            const response = IndividualResponse.response?.[field._id];
            return (

              <ResponsesContent
                key={field._id}
                className={
                  ToggleTab === 2
                    ? toggleResponseTab === 2
                      ? "reponse-active"
                      : "response"
                    : "response"
                }
                white
              >

                <div>
                  <ResponseFlex>
                    <Questionid>{i + 1}.</Questionid>
                    <QuestionLabel>{field.label}</QuestionLabel>
                  </ResponseFlex>
                  {DisplayResponse(response, field, i)}
                </div>
              </ResponsesContent>

            );
          })}
        </>


      </>


      <QuestionContent
        className={ToggleTab === 1 ? "question-active" : "question"}
        padding
      >
        {fields.map((field, i) => {
          return (
            <MainContainer key={i}>
              <QuestionContent white>
                <ToggleDiv>
                  <FlexDiv>
                    <Questionid>{i + 1}</Questionid>
                    <QuestionInput
                      type="text"
                      placeholder="Add a Question"
                      value={field.label}
                      onChange={(e) => {
                        changeQuestion(e.target.value, i);
                      }}
                    />
                  </FlexDiv>
                  <FormSelect
                    value={field.type}
                    onChange={(e) => {
                      Addtype(e.target.value, i);
                    }}
                    fixwidth
                  >
                    {

                      fieldType.map((field) =>
                        field === "text" ? (<option value="text">Short Answer</option>) :
                          field === "textarea" ? (<option value="textarea">Long Answer</option>) :
                            field === "radio" ? (<option value="radio">Multiple Options</option>) :
                              (<option value={field}>{field.charAt(0).toUpperCase() + field.slice(1).toLowerCase()}</option>))
                    }

                  </FormSelect>
                </ToggleDiv>
                {DisplayOption(field, i)}
                {(field.type === "checkbox" || field.type === "radio" || field.type === "dropdown") && (
                  <QuestionIcons
                    onClick={() => {
                      Addoption(i);
                    }}
                  >
                    <box-icon name="plus"></box-icon>Add options
                  </QuestionIcons>
                )}
                <FeatureDiv>
                  <Toggle
                    short
                    checked={field.isRequired || false}
                    onChange={() => {
                      const newRequiredState = !field.isRequired;
                      setqRequired(i, newRequiredState); // Update and persist the toggle state
                    }}
                    Tag="required"
                  />
                </FeatureDiv>


              </QuestionContent>
              <FeatureDiv top>
                <Featureimg
                  src={Upq}
                  onClick={() => {
                    MoveUp(i, i - 1);
                  }}
                />
                <Featureimg
                  src={Downq}
                  onClick={() => {
                    MoveDown(i, i + 1);
                  }}
                />
                <Featureimg
                  src={Delete}
                  onClick={() => {
                    Deletequestion(i);
                  }}
                />
                <Featureimg
                  src={Addq}
                  onClick={() => {
                    Addnewquestion(i);
                  }}
                />
              </FeatureDiv>
            </MainContainer>
            
          );
        })}
      </QuestionContent>
    </>
  );
};

export default UpdateQuestions;
