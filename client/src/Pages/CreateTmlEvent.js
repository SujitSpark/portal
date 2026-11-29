import React, { useState, useEffect } from "react";
import styled from "styled-components";
import { useNavigate } from "react-router-dom";
import Note from "../Components/CommonComponents/Note";
import {
  Title,
  Form,
  Formlabel,
  FormData,
  FormSelect,
} from "../Components/CommonComponents/Forms";
import Buttons from "../Components/CommonComponents/FormButton";
import Datepicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { toast } from "react-toastify";
import TextEditor from "../Components/TextEditor";
import ImageUploading from "react-images-uploading";
import imageValidation from "../Helpers/imageValidation";
import { createTmlEvent , createNotification } from "../Services/event";
import Addq from "../Images/Addquestion.svg";
import Delete from "../Images/Deleteq.svg";
import dropdown from "../Images/Down-arrow.svg";
import dateFormat from "../Helpers/dateFormat.js";
import DOMPurify from "dompurify";
import * as ROUTES from "../Constants/routes";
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
  align-items: center;
  margin: ${(props) => (props.column ? "0 0" : "48px auto")};
  flex-direction: ${(props) => (props.column ? "column" : "row")};
  @media ${(props) => props.theme.MediaQueries.s.query} {
    flex-direction: row;
    justify-content: ${(props) =>
      props.column ? "space-between" : "flex-end"};
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    justify-content: ${(props) =>
      props.column ? "space-between" : "flex-end"};
  }
`;

const AddDiv = styled.div`
  cursor: pointer;
  display: flex;
  margin-bottom: 16px;
  justify-content: center;
  align-items: center;
  @media ${(props) => props.theme.MediaQueries.s.query} {
    justify-content: flex-end;
  }
`;

const Datediv = styled.div`
  width: ${(props) => (props.half ? "47.5%" : "100%")};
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

const Featureimg = styled.img`
  fill: #ffff;
  width: 15px;
  height: 15px;
  margin-left: 10px;
  cursor: pointer;
  &.delete {
    fill: #ff5d61;
  }
`;

export const FestSelect = styled.select`
  width: 100%;
  cursor: pointer;
  height: 40px !important;
  border: 0.7px solid ${(props) => props.theme.Colors.PlaceholderBorder};
  box-sizing: border-box;
  border-radius: 10px;
  font-size: 12.8px;
  margin: 7px 0px 20px 0;
  color: ${(props) => props.theme.Colors.PlaceholderText};
  background-color: ${(props) => props.theme.Colors.PlaceholderBg};
  font-family: ${(props) => props.theme.Fonts.Inter};
  padding-left: 8px;
  appearance: none;
  background: url(${dropdown}) no-repeat right 15px center;
  outline: none;
  &:focus {
    color: ${(props) => props.theme.Colors.PlaceholderText};
    border: 1px solid ${(props) => props.theme.Colors.PlaceholderBorder};
    outline: none;
  }
  &:valid {
    color: ${(props) => props.theme.Colors.PlaceholderText};
  }
  & option {
    background-color: ${(props) => props.theme.Colors.PageBg};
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

const Checked = styled.div`
  padding: 15px 0 0 0;
`;

const CreateTmlEvent = () => {
  const navigate = useNavigate();
  let form = new formData();
  const [eventData, setEventData] = useState({
    name: "",
    body: "",
    startDate: null,
    endDate: null,
    registrationLink: "",
    reportLink: "",
    image: "",
    location: "",
    fee: "",
    isOpenForAll: false,
    isGroupEvent: false,
    numberOfParticipant: 1,
  });

  const [organiser, setOrganiser] = useState([
    {
      email: "",
      position: "",
      displayPosition: "",
      contactNumber: "",
    },
  ]);

  const [images, setImages] = useState();
  const [checked, setChecked] = useState(false);

  const validate = (url) => {
    let pattern =
      /(ftp|http|https):\/\/(\w+:{0,1}\w*@)?(\S+)(:[0-9]+)?(\/|\/([\w#!:.?+=&%@!\-\/]))?/;
    return pattern.test(url);
  };

  const handleChange = (name) => (event) => {
    if (name === "description" || name === "startDate" || name === "endDate") {
      setEventData({
        ...eventData,
        [name]: event,
      });
    } else if (name === "isOpenForAll")
      setEventData({ ...eventData, [name]: !eventData.isOpenForAll });
    else if (name === "isGroupEvent")
      setEventData({ ...eventData, [name]: !eventData.isGroupEvent });
    else setEventData({ ...eventData, [name]: event.target.value });
  };

  const onChange = (imageList) => {
    const imageFile = imageList[0];
    if (imageList > 0 && !imageList) {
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
      toast.warn("Please provide a title to the event");
      return false;
    } else if (
      !eventData.body ||
      eventData.body === "<p><br></p>" ||
      eventData.body.slice(3, eventData.body.length - 4).trim().length === 0 ||
      eventData.body.length < 70
    ) {
      toast.warn("Please provide a description with 70 or more words");
      return false;
    } else if (eventData.startDate == null) {
      toast.warn("Please provide a start date to the event");
      return false;
    } else if (eventData.endDate && eventData.endDate < eventData.startDate) {
      toast.warn("Please enter correct end date");
      return false;
    } else if (!eventData.image) {
      toast.warn("Please upload the image");
      return false;
    } else if (eventData.registrationLink) {
      if (!validate(eventData.registrationLink)) {
        toast.warn("Please enter a valid registration link");
        return false;
      }
    } else if (!eventData.location) {
      toast.warn("Please provide location of event");
      return false;
    } else if (!eventData.fee) {
      toast.warn("Please provide event fee");
      return false;
    } else if (eventData.numberOfParticipant < 2 && eventData.isGroupEvent) {
      toast.warn("Please provide more than 1 number of participant");
      return false;
    }
    
    for (let i = 0; i < organiser.length; i++) {
      if (!organiser[i].email.trim()) {
        toast.warn("Please provide the organiser email");
        return false;
      } else if (
        !organiser[i].contactNumber.trim() ||
        organiser[i].contactNumber.length !== 10
      ) {
        toast.warn("Please provide the organiser contact number");
        return false;
      } else if (!organiser[i].displayPosition.trim()) {
        toast.warn("Please provide the organiser display position");
        return false;
      } else if (!organiser[i].position.trim()) {
        toast.warn("Please provide the organiser designation");
        return false;
      }
    }

    form.set("name", eventData.name);
    form.set("body", DOMPurify.sanitize(eventData.body));
    form.set("startDate", dateFormat(eventData.startDate));
    if (eventData.endDate) form.set("endDate", dateFormat(eventData.endDate));
    else {
      let nextDate = new Date(
        eventData.startDate.getTime() + 24 * 60 * 60 * 1000
      );
      form.set("endDate", dateFormat(nextDate));
    }
    // if (eventData.registrationLink)
    // form.set("registrationLink", eventData.registrationLink);
    if (eventData.fee === "0") eventData.fee = "Free";
    form.set("fee", eventData.fee);
    form.set("location", eventData.location);
    form.set("image", eventData.image);
    form.set("isOpenForAll", eventData.isOpenForAll);
    form.set("isGroupEvent", eventData.isGroupEvent);
    form.set("numberOfParticipant", eventData.numberOfParticipant);
    form.set("organisers", JSON.stringify(organiser));
    createTmlEvent(form)
      .then((data) => {
        if (data.data.success) {
          toast.success(data.data.message, { autoclose: 1000 });
          setTimeout(() => navigate(ROUTES.MYEVENT), 2000);
        }
        if(data){
          createNotification(eventData).then((result) => {
            console.log("this is :", result);
            if (result.data.success) {
              // toast.success(result.data.message);
              navigate(ROUTES.MYEVENT);
            }
          });
        }
      })
      .catch((err) => {
        toast.warn(err.response.data.message);
      });
  };

  const addOrganisers = () => {
    setOrganiser([
      ...organiser,
      {
        email: "",
        position: "",
        contactNumber: "",
      },
    ]);
  };

  const Deletequestion = (i) => {
    let organisers = [...organiser];
    if (organisers.length > 1) organisers.splice(i, 1);
    setOrganiser(organisers);
  };

  const handleOrganiser = (name, i) => (event) => {
    let value = event.target.value;
    let newOrganiser = [...organiser];
    newOrganiser[i][name] = value;
    setOrganiser(newOrganiser);
  };

  useEffect(() => {
    document.title = "Create Your Event";
  }, []);

  return (
    <MainWrapper>
      <Title>Create Tml Event</Title>
      <Form>
        <Formlabel>Title *</Formlabel>
        <FormData
          placeholder="Enter Events Title"
          required
          onChange={handleChange("name")}
        />
        <Formlabel>Event Description *</Formlabel>
        <TextEditor setData={setEventData} data={eventData} create />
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
                    <ImageComponent>
                      <Image src={image.data_url} alt="" />
                      <RemoveImg onClick={() => onImageRemove(index)}>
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
              selected={eventData.startDate}
              onChange={handleChange("startDate")}
              dateFormat="dd/MM/yyyy"
              customInput={<FormData date />}
              placeholderText="Enter start date"
            />
          </Datediv>
          <Datediv>
            <Formlabel>Event ends at</Formlabel>
            <Datepicker
              selected={eventData.endDate}
              onChange={handleChange("endDate")}
              dateFormat="dd/MM/yyyy"
              customInput={<FormData />}
              placeholderText="Enter end date"
            />
          </Datediv>
        </Flexdiv>
        <Flexdiv column>
          <Datediv>
            <Formlabel>Location *</Formlabel>
            <FormData
              placeholder="Enter event location"
              date
              required
              value={eventData.location}
              onChange={handleChange("location")}
            />
          </Datediv>
          <Datediv>
            <Formlabel>Fare *</Formlabel>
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
        <Flexdiv column>
          <Datediv>
            <Formlabel>Registration Link</Formlabel>
            <FormData
              placeholder="Enter Registration Link"
              onChange={handleChange("registrationLink")}
            />
          </Datediv>
        </Flexdiv>
        {organiser.map((event, i) => {
          return (
            <div key={i}>
              <Formlabel>Organiser {i + 1}</Formlabel> <br />
              <br />
              <Flexdiv column>
                <Datediv>
                  <Formlabel>Organiser email *</Formlabel>
                  <FormData
                    placeholder="Enter organiser email"
                    date
                    required
                    value={event.email}
                    onChange={handleOrganiser("email", i)}
                  />
                </Datediv>
                <Datediv>
                  <Formlabel>Display Position *</Formlabel>
                  <FormData
                    placeholder="Enter display position of card"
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
                    placeholder="Enter organiser contact number"
                    date
                    required
                    value={event.contactNumber}
                    onChange={handleOrganiser("contactNumber", i)}
                  />
                </Datediv>
                <Datediv>
                  <Formlabel>Designation *</Formlabel>
                  <FestSelect
                    onChange={handleOrganiser("position", i)}
                    value={event.position}
                  >
                    <option value="" selected disabled>
                      Select position of organiser
                    </option>
                    <option value="Event Head">Event Head</option>
                    <option value="Event Volunteer">Event Volunteer</option>
                  </FestSelect>
                </Datediv>
              </Flexdiv>
              {organiser.length > 1 ? (
                <AddDiv
                  onClick={() => {
                    Deletequestion(i);
                  }}
                >
                  <Formlabel pointer className="delete">
                    Delete Organiser
                  </Formlabel>
                  <Featureimg src={Delete} className="delete" />
                </AddDiv>
              ) : (
                <></>
              )}
            </div>
          );
        })}
        <AddDiv
          onClick={() => {
            addOrganisers();
          }}
        >
          <Formlabel pointer className="add">
            Add Organiser
          </Formlabel>
          <Featureimg src={Addq} />
        </AddDiv>
        <CheckBoxMain>
          <CheckBox
            className={"active"}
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

        <Flexdiv>
          <Buttons create={create} type="Create" />
        </Flexdiv>
      </Form>
    </MainWrapper>
  );
};

export default CreateTmlEvent;
