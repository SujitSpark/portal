import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import styled from "styled-components";
import Note from "../Components/CommonComponents/Note";
import {
  Title,
  Form,
  Formlabel,
  FormData,
} from "../Components/CommonComponents/Forms";
import Buttons from "../Components/CommonComponents/FormButton";
import Popup from "../Components/Popup";
import Datepicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { toast } from "react-toastify";
import TextEditor from "../Components/TextEditor";
import ImageUploading from "react-images-uploading";
import imageValidation from "../Helpers/imageValidation";
import { updateEvent, deleteWinner, updateTmlEvent } from "../Services/event";
import Addq from "../Images/Addquestion.svg";
import Delete from "../Images/Deleteq.svg";
import dropdown from "../Images/Down-arrow.svg";
import dateFormat from "../Helpers/dateFormat.js";
import { eachEvent } from "../Services/event";
import { useParams } from "react-router-dom";
import Loader from "../Components/CommonComponents/Loader";
import * as ROUTES from "../Constants/routes";
import ProfileCard from "../Components/CommonComponents/ProfileCard";
import AddWinner from "../Components/AddWinner";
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
    max-width: 1400px;
    padding-left: 52px;
  }
`;

const Flexdiv = styled.div`
  display: flex;
  justify-content: ${(props) => (props.column ? "center" : "flex-end")};
  margin: ${(props) => (props.column ? "0 0" : "48px auto")};
  flex-direction: ${(props) => (props.column ? "column" : "row")};
  @media ${(props) => props.theme.MediaQueries.s.query} {
    flex-direction: row;
    justify-content: ${(props) => (props.column ? "space-between" : "center")};
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    justify-content: ${(props) =>
      props.column ? "space-between" : "flex-end"};
  }
`;

const AddDiv = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  margin-bottom: 16px;
  @media ${(props) => props.theme.MediaQueries.s.query} {
    justify-content: flex-end;
  }
`;

const Datediv = styled.div`
  width: 100%;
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

// const BtnClear = styled.button`
//   height: 35px;
//   width: 100px;
//   cursor: pointer;
//   border: 0.7px solid ${(props) => props.theme.Colors.PlaceholderBorder};
//   border-radius: 40px;
//   padding: 0;
//   background-color: ${(props) => props.theme.Colors.PlaceholderBg};
//   color: ${(props) => props.theme.Colors.BodyText};
//   font-weight: 500;
//   font-size: 14px;
//   text-align: center;
// `;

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

// const Align = styled.section`
//   margin: 0 auto;
//   max-width: 300px;
//   @media ${(props) => props.theme.MediaQueries.m.query} {
//     max-width: 740px;
//   }
//   @media ${(props) => props.theme.MediaQueries.l.query} {
//     max-width: 1400px;
//   }
//   &.button {
//     text-align: center;
//     padding: 20px 0;
//   }
// `;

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

const Featureimg = styled.img`
  fill: #ffff;
  width: 15px;
  height: 15px;
  margin-left: 10px;
  cursor: pointer;
`;

const Tabs = styled.div`
  display: flex;
  justify-content: flex-start;
  padding-bottom: 10px;
  @media ${(props) => props.theme.MediaQueries.l.query} {
    justify-content: flex-start;
  }
`;

const Tab = styled.div`
  font-size: 14px;
  margin-right: 24px;
  border: none;
  background: ${(props) => props.theme.Colors.PageBg};
  color: ${(props) => props.theme.Colors.TabText}; 
  font-family: ${(props) => props.theme.Fonts.Poppins};
  &:hover {
    color: ${(props) => props.theme.Colors.GithubBg};
  }
  &.active-tabs {
    color: ${(props) => props.theme.Colors.GithubBg};
  }
  @media ${(props) => props.theme.MediaQueries.m.query} {
    padding: 10px 20px 10px 0;
    width: fit-content;
    font-size: 20px;
    font-weight: 600;
    &.active-tabs::after {
      top: 55px;
    }
    &.tabs {
      padding: 15px;
    }
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    padding: 0 40px 10px 0;
    &.tabs {
      padding: 15px 15px 15px 0;
    }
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
    top: 40px;
    left: 50%;
    transform: translateX(-50%);
    width: 45px;
    height: 2px;
    background: #83ccff;
    border: 1px solid #83ccff; 
    border-radius: 18px;
    @media ${(props) => props.theme.MediaQueries.m.query} {
      top: 50px;
    }
  }
`;

const Wrapper = styled.div`
  width: 100%;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    padding-top: 30px;
  }
  position: sticky;
  top: 80px;

  &.active-content {
    display: block;
    color: black;
  }
  &.content {
    background: white;
    width: 100%;
    height: 100%;
    display: none;
  }
`;

const CardContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  margin: 0 auto;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  @media ${(props) => props.theme.MediaQueries.s.query} {
    margin: 0;
    flex-direction: row;
    gap: 20px;
  }
  @media ${(props) => props.theme.MediaQueries.m.query} {
    margin: 0;
    justify-content: flex-start;
    gap: 20px;
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    margin: 0;
    gap: 32px;
  }
`;

// const ProfileContainer = styled.div`
//   background: ${(props) => props.theme.Colors.PageBg};
//   border-radius: 20px;
//   border: 1px solid ${(props) => props.theme.Colors.PlaceholderBorder};
//   padding: ${(props) => (props.primary ? "0px" : "15px")};
//   margin: 30px 15px;
//   display: flex;
//   flex-direction: column;
//   flex-wrap: wrap;
//   @media ${(props) => props.theme.MediaQueries.m.query} {
//     padding: ${(props) => (props.primary ? "0px" : "30px")};
//   }
// `;

const ButtonCircle = styled.button`
  cursor: pointer;
  border: 0.7px solid ${(props) => props.theme.Colors.PlaceholderBorder};
  width: max-content;
  border-radius: 40px;
  padding: 0;
  background-color: ${(props) => props.theme.Colors.PlaceholderBg};
  & box-icon {
    width: 20px;
    height: 20px;
    margin: 10px;
    fill: ${(props) => props.theme.Colors.BodyText} !important; 
    background-color: ${(props) => (props.primary ? "#5DADEC" : "transparent")};
    @media ${(props) => props.theme.MediaQueries.m.query} {
      width: 24px !important;
      height: 24px !important;
    }
  }
`;

const Position = styled.div`
  position: relative;
`;

const FlexDiv = styled.div`
  width: 100%;
  display: flex;
  margin-bottom: 16px;
  justify-content: space-between;
  align-items: center;
`;

const DeleteButton = styled.button`
  cursor: pointer;
  position: absolute;
  top: -8px;
  left: 145.5px;
  border: 0.7px solid ${(props) => props.theme.Colors.PlaceholderBorder};
  border-radius: 40px;
  padding: 0;
  background: ${(props) => props.theme.Colors.PlaceholderBg};
  & box-icon {
    width: 20px;
    height: 20px;
    margin: 10px;
    fill: ${(props) => props.theme.Colors.BodyText};
  }
`;

const DisplayPosition = styled.p`
  position: absolute;
  top: -5px;
  left: 17.5px;
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  font-weight: 500;
  font-size: 16px;
  color: ${(props) => props.theme.Colors.LabelText};
`;

export const FestSelect = styled.select`
  width: 100%;
  cursor: pointer;
  height: 40px !important;
  border: 0.7px solid ${(props) => props.theme.Colors.PlaceholderBorder};
  box-sizing: border-box;
  border-radius: 10px;
  font-size: 12.8px;
  margin: 7px 10px 20px 0;
  color: ${(props) => props.theme.Colors.PlaceholderText};
  background-color: ${(props) => props.theme.Colors.PlaceholderBg};
  font-family: ${(props) => props.theme.Fonts.Inter};
  padding-left: 8px;
  color: ${(props) => props.theme.Colors.PlaceholderText};
  appearance: none;
  background: url(${dropdown}) no-repeat right 15px center;
  outline: none;
  background-color: ${(props) => props.theme.Colors.PlaceholderBg};
  @media ${(props) => props.theme.MediaQueries.s.query} {
    width: 95%;
  }
  &:focus {
    color: ${(props) => props.theme.Colors.PlaceholderText};
    border: 1px solid ${(props) => props.theme.Colors.PlaceholderBorder};
    outline: none;
  }
  &:valid {
    color: ${(props) => props.theme.Colors.PlaceholderText};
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

const Checked = styled.div`
  padding: 15px 0 0 0;
`;

const UpdateEvent = () => {
  const navigate = useNavigate();
  const { slug } = useParams();
  const [toggleState, setToggleState] = useState(1);
  const [loading, setLoading] = useState(false);
  const [buttonPop, setButtonPop] = useState(false);
  const [memberPop, setMemberPop] = useState(false);
  const [toggle, setToggle] = useState(true);
  const [index, setIndex] = useState(0);
  let form = new formData();
  const [eventData, setEventData] = useState({
    body: "",
    eventDates: {
      startDate: new Date(),
      endDate: new Date(),
    },
    numberOfParticipant: 1,
    isGroupEvent: "",
    // isOpenForAll: false
  });

  const [images, setImages] = useState();
  const [oldImage, setOldImage] = useState();
  const [oldOrganiser, setOldOrganiser] = useState([]);
  const [checked, setChecked] = useState(false);
  const [organiser, setOrganiser] = useState([
    {
      contactNumber: "",
      position: "",
      user: {
        email: "",
      },
    },
  ]);

  const [winner, setWinner] = useState([
    {
      user: {
        email: "",
      },
      rank: "",
      name: "",
      isGstian: true,
    },
  ]);

  const validate = (url) => {
    let pattern =
      /(ftp|http|https):\/\/(\w+:{0,1}\w*@)?(\S+)(:[0-9]+)?(\/|\/([\w#!:.?+=&%@!-]))?/;
    return pattern.test(url);
  };

  useEffect(() => {
    setLoading(true);
    eachEvent(slug)
      .then((result) => {
        document.title = `Update Event | ${result.data.data.name}`;
        setOrganiser(result.data.data.organiser);
        setOldOrganiser(result.data.data.organiser);
        setEventData(result.data.data);
        if(result.data.data.isGroupEvent){
          setChecked(true);
        }
        if (result.data.data.image) {
          setImages([{ data_url: result.data.data.image }]);
          setOldImage(result.data.data.image);
        }
        setWinner(result.data.data.winner);
        setLoading(false);
      })
      .catch((err) => {
        toast.warn(err.response.data.message);
        setLoading(false);
      });
  }, [toggle, slug]);

  const handleChange = (name) => (event) => {
    if (name === "startDate" || name === "endDate") {
      setEventData({
        ...eventData,
        eventDates: { ...eventData.eventDates, [name]: new Date(event) },
      });
    } else if (name === "isOpenForAll")
      setEventData({ ...eventData, [name]: !eventData.isOpenForAll });
    else setEventData({ ...eventData, [name]: event.target.value });
  };

  const onChange = (imageList) => {
    const imageFile = imageList[0];
    if (imageFile) {
      if (imageValidation(imageFile).check) {
        toast.warn(imageValidation(imageFile).msg);
        return false;
      }
    }
    setImages(imageList);
    if (imageFile) {
      setEventData({ ...eventData, image: imageFile.file });
    }
  };

  const create = () => {
    if (!eventData.name.trim()) {
      toast.warn("Please provide a name to the event");
      return false;
    } else if (
      !eventData.body ||
      eventData.body === "<p><br></p>" ||
      eventData.body.slice(3, eventData.body.length - 4).trim().length === 0
    ) {
      toast.warn("Please provide a description with 70 or more words");
      return false;
    } else if (eventData.eventDates.startDate == null) {
      toast.warn("Please provide a start date to the event");
      return false;
    } else if (
      eventData.eventDates.endDate &&
      eventData.eventDates.endDate < eventData.eventDates.startDate
    ) {
      toast.warn("Please enter correct end date");
      return false;
    } else if (!eventData.image) {
      toast.warn("Please upload the image");
      return false;
    } else if (eventData.fest === "TML") {
      if (!eventData.location) {
        toast.warn("Please provide location of event");
        return false;
      } else if (!eventData.fee) {
        toast.warn("Please provide event fee");
        return false;
      } else if (eventData.numberOfParticipant < 2 && checked) {
        toast.warn("Please provide more than 1 number of participant");
        return false;
      }
    } else if (eventData.registrationLink) {
      if (!validate(eventData.registrationLink)) {
        toast.warn("Please enter a valid registration link");
        return false;
      }
    } else if (eventData.report) {
      if (!validate(eventData.report)) {
        toast.warn("Please enter a valid report link");
        return false;
      }
    }

    for (let i = 0; i < organiser.length; i++) {
      if (!organiser[i].user.email.trim()) {
        toast.warn("Please provide the organiser email");
        return false;
      } else if (
        !organiser[i].contactNumber.toString().trim() ||
        organiser[i].contactNumber.toString().length !== 10
      ) {
        toast.warn("Please provide the organiser contact number");
        return false;
      } else if (!organiser[i].displayPosition.toString().trim()) {
        toast.warn("Please provide the organiser display position");
        return false;
      } else if (!organiser[i].position.trim()) {
        toast.warn("Please provide the organiser designation");
        return false;
      }
    }

    form.set("name", eventData.name);
    form.set("body", eventData.body);
    form.set("startDate", dateFormat(new Date(eventData.eventDates.startDate)));
    form.set("endDate", dateFormat(new Date(eventData.eventDates.endDate)));
    if (eventData.registrationLink)
      form.set("registrationLink", eventData.registrationLink);
    if (eventData.report) form.set("report", eventData.report);
    form.set("image", eventData.image);
    form.set("oldImage", oldImage);
    if (eventData.fest === "TML") {
      if (eventData.fee === 0) eventData.fee = "Free";
      form.set("fee", eventData.fee);
      form.set("location", eventData.location);
    }
    form.set("isOpenForAll", eventData.isOpenForAll);
    form.set("isGroupEvent", eventData.isGroupEvent);
    form.set("organisers", JSON.stringify(organiser));
    form.set("oldOrganisers", JSON.stringify(oldOrganiser));
    form.set("numberOfParticipant", eventData.numberOfParticipant);
    if (eventData.fest !== "TML") {
      updateEvent(form, slug)
        .then((data) => {
          toast.success(data.data.message, {
            autoClose: 1000,
          });
          setTimeout(() => navigate(ROUTES.MYEVENT), 1000);
        })
        .catch((err) => {
          toast.warn(err.response.data.message);
        });
    } else {
      updateTmlEvent(form, slug)
        .then((data) => {
          toast.success(data.data.message, {
            autoClose: 1000,
          });
          setTimeout(() => navigate(ROUTES.MYEVENT), 1000);
        })
        .catch((err) => {
          toast.warn(err.response.data.message);
        });
    }
  };

  const addOrganisers = () => {
    setOrganiser([
      ...organiser,
      {
        user: {
          email: "",
        },
        position: "",
        contactNumber: "",
      },
    ]);
  };

  const Deletequestion = (i) => {
    let organisers = [...organiser];
    organisers.splice(i, 1);
    setOrganiser(organisers);
  };

  const handleOrganiser = (name, i) => (event) => {
    let value = event.target.value;
    let newOrganiser = [...organiser];
    if (name === "email") {
      newOrganiser[i].user[name] = value;
      setOrganiser(newOrganiser);
    }
    newOrganiser[i][name] = value;
    setOrganiser(newOrganiser);
  };

  const deleteWinners = () => {
    deleteWinner(winner[index], slug)
      .then((data) => {
        toast.success(data.data.message, { autoclose: 1000 });
        setToggle(() => !toggle);
      })
      .catch((err) => {
        toast.warn(err.response.data.message);
      });
  };

  return (
    <MainWrapper>
      {loading && <Loader />}
      <Title>Update Event</Title>
      <Form>
        <Tabs>
          <Tab
            className={toggleState === 1 ? "tabs active-tabs" : "tabs"}
            onClick={() => setToggleState(1)}
          >
            Event
          </Tab>
          <Tab
            className={toggleState === 2 ? "tabs active-tabs" : "tabs"}
            onClick={() => setToggleState(2)}
          >
            Winners
          </Tab>
        </Tabs>
        <Wrapper className={toggleState === 1 ? "active-content" : "content"}>
          <Flexdiv column>
            <Datediv>
              <Formlabel>Title *</Formlabel>
              <FormData
                date
                placeholder="Enter Events Title"
                required
                onChange={handleChange("name")}
                value={eventData.name}
              />
            </Datediv>
            <Datediv>
              <Formlabel>Event Report Link</Formlabel>
              <FormData
                placeholder="Enter Report Link"
                onChange={handleChange("report")}
                value={eventData.report}
              />
            </Datediv>
          </Flexdiv>
          <Formlabel>Event Description *</Formlabel>
          <TextEditor setData={setEventData} data={eventData} />
          <ProfileContainer>
            <Heading>Event Image</Heading>

            <ImageUploading
              single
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
                            setEventData({ ...eventData, image: "" });
                          }}
                        >
                          <box-icon name="x"></box-icon>
                        </RemoveImg>
                      </ImageComponent>
                    ))}
                    {imageList.length === 0 && (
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
          <Flexdiv column>
            <Datediv>
              <Formlabel>Event starts at *</Formlabel>
              <Datepicker
                selected={new Date(eventData.eventDates.startDate)}
                onChange={handleChange("startDate")}
                dateFormat="dd/MM/yyyy"
                customInput={<FormData date />}
                placeholderText="Enter start date"
              />
            </Datediv>
            <Datediv>
              <Formlabel>Event ends at</Formlabel>
              <Datepicker
                selected={new Date(eventData.eventDates.endDate)}
                onChange={handleChange("endDate")}
                dateFormat="dd/MM/yyyy"
                customInput={<FormData />}
                placeholderText="Enter end date"
              />
            </Datediv>
          </Flexdiv>
          {eventData.fest === "TML" ? (
            <Flexdiv column>
              <Datediv>
                <Formlabel>Location</Formlabel>
                <FormData
                  placeholder="Enter event location"
                  date
                  required
                  value={eventData.location}
                  onChange={handleChange("location")}
                />
              </Datediv>
              <Datediv>
                <Formlabel>Fare</Formlabel>
                <FormData
                  placeholder="Enter fare of event. enter 0 if it is free"
                  required
                  type="number"
                  min="0"
                  value={eventData.fee}
                  onChange={handleChange("fee")}
                />
              </Datediv>
            </Flexdiv>
          ) : (
            <></>
          )}

          {eventData.fest === "TML" ? null : (
            <Flexdiv column>
              <Datediv>
                <Formlabel>Registration Link *</Formlabel>
                <FormData
                  placeholder="Enter Registration Link"
                  onChange={handleChange("registrationLink")}
                  value={eventData.registrationLink}
                />
              </Datediv>
            </Flexdiv>
          )}
          {organiser.map((event, i) => {
            return (
              <div key={i}>
                <Formlabel>Organiser {i + 1}</Formlabel> <br />
                <br />
                <Flexdiv column>
                  <Datediv>
                    <Formlabel>Organiser email *</Formlabel>
                    <FormData
                      placeholder="Enter organiser email address"
                      date
                      required
                      value={event.user.email}
                      onChange={handleOrganiser("email", i)}
                    />
                  </Datediv>
                  <Datediv>
                    <Formlabel>Display Position *</Formlabel>
                    <FormData
                      placeholder="Enter organiser display position"
                      required
                      type="number"
                      min="1"
                      value={event.displayPosition}
                      onChange={handleOrganiser("displayPosition", i)}
                    />
                  </Datediv>
                </Flexdiv>
                <Flexdiv column>
                  <Datediv>
                    <Formlabel>Contact Number *</Formlabel>
                    <FormData
                      type="number"
                      placeholder="Enter organiser contact number"
                      min="0"
                      date
                      required
                      value={event.contactNumber}
                      onChange={handleOrganiser("contactNumber", i)}
                    />
                  </Datediv>
                  <Datediv>
                    {eventData.fest === "TML" ? (
                      <>
                        <Formlabel>Designation *</Formlabel>
                        <FestSelect
                          onChange={handleOrganiser("position", i)}
                          value={event.position}
                        >
                          <option value="" selected disabled>
                            Select position of organiser
                          </option>
                          <option value="Event Head">Event Head</option>
                          <option value="Event Coord">Event Volunteer</option>
                        </FestSelect>
                      </>
                    ) : (
                      <>
                        {" "}
                        <Formlabel>Designation *</Formlabel>
                        <FormData
                          placeholder="Enter designation of organiser  eg. Event head"
                          required
                          value={event.position}
                          onChange={handleOrganiser("position", i)}
                        />
                      </>
                    )}
                  </Datediv>
                </Flexdiv>
                <AddDiv
                  onClick={() => {
                    Deletequestion(i);
                  }}
                >
                  <Formlabel pointer>Delete Organiser</Formlabel>
                  <Featureimg src={Delete} />
                </AddDiv>
              </div>
            );
          })}
          <AddDiv
            onClick={() => {
              addOrganisers();
            }}
          >
            <Formlabel pointer>Add Organiser</Formlabel>
            <Featureimg src={Addq} />
          </AddDiv>
          {eventData.fest === "TML" ? (
            <>
              <CheckBoxMain>
                <CheckBox
                  className={checked ? "active" : null}
                  onChange={() => {
                    setChecked(!checked);
                    setEventData({ ...eventData, isGroupEvent: !checked });
                  }}
                />
                <Tags>Is this event Group Event?</Tags>
              </CheckBoxMain>

              {checked ? (
                <Checked>
                  <Formlabel>Number of Team Members</Formlabel>
                  <FormData
                    placeholder="Enter maximum team strength"
                    min="1"
                    value={eventData.numberOfParticipant}
                    onChange={handleChange("numberOfParticipant")}
                  />
                </Checked>
              ) : null}
            </>
          ) : (
            <CheckBoxMain>
              <CheckBox
                className={eventData.isOpenForAll ? "active" : null}
                onChange={handleChange("isOpenForAll")}
              />
              <Tags>Is this event open for Non- GSTians?</Tags>
            </CheckBoxMain>
          )}
          <Flexdiv>
            <Buttons create={create} type="Update" />
          </Flexdiv>
        </Wrapper>
        <Wrapper className={toggleState === 2 ? "active-content" : "content"}>
          <ProfileContainer>
            <FlexDiv>
              <Heading>Winners</Heading>
              <ButtonCircle
                type="button"
                onClick={() => {
                  setMemberPop(true);
                }}
              >
                <box-icon name="plus"></box-icon>
              </ButtonCircle>
            </FlexDiv>
            <CardContainer>
              {winner.map((profile, i) => (
                <Position key={i}>
                  <DeleteButton
                    type="button"
                    onClick={() => {
                      setButtonPop(true);
                      setIndex(i);
                    }}
                  >
                    <box-icon name="x"></box-icon>
                  </DeleteButton>
                  <ProfileCard
                    Name={profile.name}
                    RoleName={profile.rank}
                    // SocialProfiles={
                    //   profile.isGstian ? profile.user.role.socialProfile : null
                    // }
                    // email={profile.isGstian ? profile.user.email : null}
                    // slug={profile.isGstian ? profile.user.role.slug : null}
                    ProfileImage={profile.user}
                    isGstian={profile.isGstian}
                    winner
                  />
                  <DisplayPosition>{profile.displayPosition}</DisplayPosition>
                </Position>
              ))}
            </CardContainer>
          </ProfileContainer>
          {memberPop && (
            <AddWinner
              trigger={memberPop}
              setTrigger={setMemberPop}
              render={toggle}
              setRender={setToggle}
            />
          )}
          {buttonPop && (
            <Popup
              setTrigger={setButtonPop}
              type="Winner"
              name={winner[index].name}
              deletes={deleteWinners}
            />
          )}
        </Wrapper>
      </Form>
    </MainWrapper>
  );
};

export default UpdateEvent;
