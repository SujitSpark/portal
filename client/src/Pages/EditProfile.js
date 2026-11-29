import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import * as ROUTES from "../Constants/routes";
import styled from "styled-components";
import { getStudent, updateStudent } from "../Services/student";
import dropdown from "../Images/Down-arrow.svg";
import EditprofileCard from "../Components/Edit Profile/EditprofileCard.js";
import TextEditor from "../Components/TextEditor";
import Loader from "../Components/CommonComponents/Loader";
import { toast } from "react-toastify";
import ImageUploading from "react-images-uploading";
import imageValidation from "../Helpers/imageValidation";
import dateFormat from "../Helpers/dateFormat";
import Datepicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

const formData = require("form-data");

const MainWrapper = styled.main`
  margin: 0 auto;
  padding: 64px 10px 0 10px;
  @media ${(props) => props.theme.MediaQueries.s.query} {
    max-width: 570px;
  }
  @media ${(props) => props.theme.MediaQueries.m.query} {
    max-width: 740px;
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    max-width: 900px;
    padding: 64px 0 0 58px;
  }
`;
const ProfileContainer = styled.div`
  background: ${(props) => props.theme.Colors.PageBg};
  border-radius: 20px;
  border: 1px solid ${(props) => props.theme.Colors.PlaceholderBorder};
  padding: 15px;
  margin: 30px 5px;
  display: flex;
  flex-direction: column;
  flex-wrap: wrap;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    padding: 30px;
  }
`;
const Align = styled.section`
  margin: 0 auto;
  @media ${(props) => props.theme.MediaQueries.s.query} {
    max-width: 570px;
  }
  @media ${(props) => props.theme.MediaQueries.m.query} {
    max-width: unset;
  }
  &.button {
    text-align: center;
    padding: 20px 0;
  }
`;
const Container = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  padding-top: 20px;
`;

const Title = styled.h1`
  color: ${(props) => props.theme.Colors.HeaderText};
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  font-weight: 700;
  font-size: 26px;
  padding: 20px 0 0 5px;
  @media ${(props) => props.theme.MediaQueries.l.query} {
    font-size: 32px;
    padding-top: 40px;
  }
`;

const Subtitle = styled.p`
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  font-weight: 500;
  font-size: 16px;
  color: ${(props) => props.theme.Colors.BodyText}; 
  line-height: 26px;
  padding-left: 5px;
  margin-top: 5px !important;
`;
const ProfilePic = styled.div`
  display: flex;
  justify-content: center;
  height: 180px;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    height: 250px;
  }
`;

const Profile = styled.div`
  position: relative;
  width: 150px;
  height: 150px;
  object-fit: cover;
  border: 3px solid ${(props) => props.theme.Colors.LabelText};
  border-radius: 120px;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    width: 205px;
    height: 205px;
  }
`;

const ProfileImage = styled.img`
  width: 150px;
  height: 150px;
  object-fit: cover;
  border-radius: 120px;
  border: 3px solid ${(props) => props.theme.Colors.PageBg};
  background: ${(props) => props.theme.Colors.PageBg};
  @media ${(props) => props.theme.MediaQueries.m.query} {
    width: 198px;
    height: 198px;
  }
`;

const Form = styled.div``;

const FormComponent = styled.div`
  display: flex;
  flex-direction: column;

  @media ${(props) => props.theme.MediaQueries.s.query} {
    display: flex;
    flex-direction: row;
    gap: 22px;
  }
`;

const Label = styled.label`
  color: ${(props) => props.theme.Colors.LabelText};
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  font-weight: 600;
  padding: 0 0 7px 0;
`;

const Input = styled.input`
  width: 100%;
  height: 50px;
  border: 0.7px solid ${(props) => props.theme.Colors.PlaceholderBorder};
  font-family: ${(props) => props.theme.Fonts.Inter};
  box-sizing: border-box;
  border-radius: 10px;
  font-size: 16px;
  padding-left: 10px;
  color: ${(props) => props.theme.Colors.PlaceholderText};
  background-color: ${(props) => props.theme.Colors.PlaceholderBg};
  ::placeholder{
    color: ${(props) => props.theme.Colors.PlaceholderText};
  }
  &:focus {
    outline: none;
  }
  @media ${(props) => props.theme.MediaQueries.m.query} {
    margin-right: 22px;
  }
`;

const Select = styled.select`
  cursor: pointer;
  height: 50px;
  border: 0.7px solid ${(props) => props.theme.Colors.PlaceholderBorder};
  box-sizing: border-box;
  border-radius: 10px;
  font-size: 16px;
  padding-left: 10px;
  color: ${(props) => props.theme.Colors.PlaceholderText};
  background-color: ${(props) => props.theme.Colors.PlaceholderBg};
  appearance: none;
  background: url(${dropdown}) no-repeat right 15px center;
  outline: none;
  &:focus {
    outline: none;
  }
  font-family: ${(props) => props.theme.Fonts.Inter};
  padding-left: 10px;
  color: ${(props) => props.theme.Colors.PlaceholderText};
  background-color: ${(props) => props.theme.Colors.PlaceholderBg};
`;

const Option = styled.option`
  font-family: ${(props) => props.theme.Fonts.Inter};
  cursor: pointer;
  font-size: 16px;
  outline: 0.7px solid ${(props) => props.theme.Colors.PlaceholderBorder};
`;

const Accomplishment = styled.div``;

const Heading = styled.h1`
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  color: ${(props) => props.theme.Colors.HeaderText};
  font-size: ${(props) => (props.primary ? "16px" : "20px")};
  margin-top: ${(props) => (props.primary ? "32px" : "0")};
  margin-bottom: 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    font-size: ${(props) => (props.primary ? "18px" : "26px")};
  }
`;

const AboutText = styled.p`
  font-family: ${(props) => props.theme.Fonts.Inter};
  font-size: 14px;
  line-height: 20px;
  color: ${(props) => props.theme.Colors.BodyText};
  @media ${(props) => props.theme.MediaQueries.m.query} {
    font-size: 16px;
    line-height: 26px;
  }
`;

const Icon = styled.button`
  cursor: pointer;
  border: none;
  padding: 0;
  background-color: transparent;
  display: flex;
  align-items: center;
  & box-icon {
    width: 20px;
    height: 20px;
    fill: ${(props) => props.theme.Colors.BodyText} !important;
    background-color: ${(props) => (props.primary ? "#5DADEC" : "transparent")};
    @media ${(props) => props.theme.MediaQueries.m.query} {
      width: 24px !important;
      height: 24px !important;
    }
  }
  &.profilepic {
    & box-icon {
      position: absolute;
      top: 110px;
      left: 100px;
      fill: white !important;
      padding: 10px;
      border-radius: 40px;
      width: 35px !important;
      height: 35px !important;
      @media ${(props) => props.theme.MediaQueries.m.query} {
        top: 150px;
        left: 150px;
        width: 45px !important;
        height: 45px !important;
      }
    }
  }
`;

const Skilltags = styled.div`
  border: 1px solid ${(props) => props.theme.Colors.PlaceholderBorder};
  box-sizing: border-box;
  height: 35px;
  border-radius: 30px;
  font-size: 16px;
  /* width: auto; */
  margin: 0 16px 8px 0;
  line-height: 0;
  padding: 16px 5px 16px 16px;
  font-family: ${(props) => props.theme.Fonts.Inter};
  color: ${(props) => props.theme.Colors.HeaderText};
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const Skill = styled.p`
  font-family: ${(props) => props.theme.Fonts.Inter};
  color: ${(props) => props.theme.Colors.HeaderText};
  font-size: 14px;
  margin-right: 5px !important;
`;

const SkillDiv = styled.div`
  display: flex;
  justify-content: flex-start;
  flex-wrap: wrap;
  font-family: ${(props) => props.theme.Fonts.Inter};
  font-size: 16px;
`;

const Button = styled.button`
  cursor: pointer;
  border-radius: 10px;
  border: none;
  width: 100px;
  height: 45px;
  font-size: 18px;
  font-weight: 500;
  background-color: ${(props) => props.theme.Colors.YellowBtn};
  color: ${(props) => props.theme.Colors.White};
`;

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

const PseudoProfile = styled.div`
  display: inline-block;
  font-size: 40px;
  line-height: 48px;
  text-align: center;
  background: ${(props) => props.theme.Colors.PseudoProfile};
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  font-weight: 600;
  color: white;
  width: 145px;
  height: 145px;
  border: 6px solid;
  border-color: ${(props) => props.theme.Colors.PageBg};
  border-radius: 50%;
  padding-top: 40px;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    width: 200px;
    height: 200px;
    font-size: 62.4px;
    padding-top: 70px;
  }
`;

const EditProfile = () => {
  const user = useSelector((state) => state.user);
  console.log(user)
  const navigate = useNavigate();
  let form = new formData();
  const [data, setData] = useState({
    body: "",
    skills: [],
    accomplishments: [],
    createdBy: {
      name: "",
      profile: "",
    },
    socialProfile: {
      github: "",
      linkedin: "",
    },
    branch: "",
    year: "",
    prn: "",
    contactNumber: "",
    dob: new Date(),
  });

  const [loading, setLoading] = useState(false);
  const [skill, setSkill] = useState([]);
  const [key, setKey] = useState();
  const [accomplishment, setAccomplishment] = useState({
    heading: "",
    detail: "",
  });
  const [oldProfile, setOldProfile] = useState("");
  const [images, setImages] = useState();
  const [enable, setEnable] = useState(false);
  const [showModal1, setShowModal1] = useState(false);
  const [showModal2, setShowModal2] = useState(false);
  const [showModal3, setShowModal3] = useState(false);
  const [showSkill, setShowSkill] = useState(true);
  const [newSkill, setNewSkill] = useState("");
  const [teamsList, setTeamsList] = useState([]);
  const [currentPosition, setCurrentPosition] = useState(null);

  const handleChange = (name) => (event) => {
    if (name === "name") {
      setData({
        ...data,
        createdBy: { ...data.createdBy, [name]: event.target.value },
      });
    } else if (name === "github" || name === "linkedin") {
      setData({
        ...data,
        socialProfile: { ...data.socialProfile, [name]: event.target.value },
      });
    } else if (name === "skill") {
      setNewSkill(event.target.value);
    } else if (name === "skills") {
      if (
        !data.skills.includes(newSkill) &&
        skill &&
        !skill.includes(newSkill) &&
        newSkill.trim()
      ) {
        setSkill([...skill, newSkill]);
      }
    } else if (name === "heading" || name === "detail") {
      setAccomplishment({ ...accomplishment, [name]: event.target.value });
    } else if (name === "dob") {
      // setData({ ...data, dob: new Date(event.target.value) });
      setData({ ...data, dob: dateFormat(new Date(event)) });
    } else {
      setData({ ...data, [name]: event.target.value });
    }
  };

  const remove = (name, value, state) => {
    setData({
      ...data,
      [name]: value.filter((item) => item !== state),
    });
  };

  const handleClick = (name, value, state, key) => {
    if (name === "skills" && state.length !== 0) {
      setData({ ...data, [name]: [...value, ...state] });
    } else if (state.heading.trim()) {
      if (key || key === 0) {
        value[key] = state;
        setData({ ...data, [name]: [...value] });
      } else {
        setData({ ...data, [name]: [...value, state] });
      }
    }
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
      setData({
        ...data,
        createdBy: { ...data.createdBy, profile: imageFile.file },
      });
    }
  };

  const openModal1 = (index) => {
    setShowModal1((index) => !index);
  };
  const openModal2 = (accomplishment, key) => {
    setShowModal2((index) => !index);
    setAccomplishment(accomplishment);
    setKey(key);
  };
  const openModal3 = (index) => {
    setShowModal3((index) => !index);
  };
  const update = () => {
    let githubRegex = new RegExp(
      /(https?:\/\/)?(www\.)?github\.com\/[A-Za-z0-9_.-]{1,30}\/?/g
    );

    let linkedinRegex = new RegExp(
      /http(s)?:\/\/([\w]+\.)?linkedin\.com\/in\/[A-z0-9_-]+\/?/
    );

    if (!data.createdBy.name.trim()) {
      toast.warn("Please provide your name");
      return false;
    } else if (!(data.prn.trim().length == 8 || data.prn.trim().length == 9)) {
      toast.warn("Please provide appropriate PRN");
      return false;
    } else if (!data.branch) {
      toast.warn("Please select a branch");
      return false;
    } else if (!data.year) {
      toast.warn("Please select a year");
      return false;
    } else if (!data.dob) {
      toast.warn("Please enter your date of birth");
      return false;
    } else if (
      data.socialProfile.github &&
      !data.socialProfile.github.match(githubRegex)
    ) {
      toast.warn("Please enter a valid github link");
      return false;
    } else if (
      data.socialProfile.linkedin &&
      !data.socialProfile.linkedin.match(linkedinRegex)
    ) {
      toast.warn("Please enter a valid linkedIn link");
      return false;
    } else if (data.contactNumber && data.contactNumber.trim().length !== 10) {
      toast.warn("Please enter a valid contact no.");
      return false;
    }
    form.set("name", data.createdBy.name);
    form.set("profile", data.createdBy.profile);
    form.set("prn", data.prn);
    if (data.contactNumber) form.set("contactNumber", data.contactNumber);
    form.set("year", data.year);
    form.set("branch", data.branch);
    if (currentPosition) form.set("currentPosition", currentPosition);
    form.set(
      "github",
      data.socialProfile.github ? data.socialProfile.github : ""
    );
    form.set(
      "linkedin",
      data.socialProfile.linkedin ? data.socialProfile.linkedin : ""
    );
    form.set("skills", JSON.stringify(data.skills));
    form.set("accomplishments", JSON.stringify(data.accomplishments));
    form.set("oldProfile", oldProfile);
    form.set("dob", data.dob);
    data.body !== "<p><br></p>" &&
      data.body.slice(3, data.body.length - 4).trim().length !== 0 &&
      form.set("body", data.body);
    updateStudent(form)
      .then((result) => {
        if (result.data.success) {
          toast.success(result.data.message, { autoClose: 1000 });
          setTimeout(
            () =>
              navigate(`${ROUTES.PROFILE.split(":")[0]}${result.data.slug}`, {
                replace: false,
              }),
            1000
          );
        }
      })
      .catch((err) => {
        toast.warn(err.response.data.message);
      });
  };

  useEffect(() => {
    setLoading(true);
    getStudent(user.slug)
      .then((result) => {
        if (!result.data.data.body) {
          document.title = `Profile | ${result.data.data.createdBy.name}`;
          setData({
            ...data,
            createdBy: {
              ...data.createdBy,
              name: result.data.data.createdBy.name,
            },
            branch: result.data.data.branch,
            year: result.data.data.year,
            prn: result.data.data.prn,
            contactNumber: result.data.data.contactNumber,
            dob: result.data.data.dob,
            skills: result.data.data.skills,
            accomplishments: result.data.data.accomplishments,
            socialProfile: result.data.data.socialProfile
              ? result.data.data.socialProfile
              : "",
          });
          setEnable(true);
        } else {
          setData({
            ...data,
            createdBy: {
              ...data.createdBy,
              name: result.data.data.createdBy.name,
            },
            body: result.data.data.body,
            branch: result.data.data.branch,
            year: result.data.data.year,
            prn: result.data.data.prn,
            contactNumber: result.data.data.contactNumber,
            dob: result.data.data.dob,
            skills: result.data.data.skills,
            accomplishments: result.data.data.accomplishments,
            socialProfile: result.data.data.socialProfile
              ? result.data.data.socialProfile
              : "",
          });
          setEnable(false);
        }
        setTeamsList(result.data.data.teams);
        setCurrentPosition(result.data.data.currentPosition);
        if (result.data.data.createdBy.profile) {
          setOldProfile(result.data.data.createdBy.profile);
          setImages([{ data_url: result.data.data.createdBy.profile }]);
        }

        setLoading(false);
      })
      .catch((err) => {
        setLoading(false);
      });
  }, []);

  return (
    <>
      {loading && <Loader />}
      <EditprofileCard
        showModal={showModal1}
        setShowModal={setShowModal1}
        heading="Add Accomplishment"
        label="Add Title"
        placeholder="Enter Title"
        label2="Add Description"
        placeholder2="Enter Description"
        ButtonTxt="Exit"
        handleChange={handleChange("heading")}
        handleChange2={handleChange("detail")}
        handleClick={() =>
          handleClick("accomplishments", data.accomplishments, accomplishment)
        }
      />

      <EditprofileCard
        showModal={showModal2}
        setShowModal={setShowModal2}
        heading="Edit Accomplishment"
        label="Add Title"
        placeholder="Enter Title"
        label2="Add Description"
        placeholder2="Enter Description"
        ButtonTxt="Delete"
        handleChange={handleChange("heading")}
        handleChange2={handleChange("detail")}
        handleClick={() =>
          handleClick(
            "accomplishments",
            data.accomplishments,
            accomplishment,
            key
          )
        }
        heading1={accomplishment.heading}
        detail={accomplishment.detail}
        setAccomplishment={setAccomplishment}
        remove={() =>
          remove("accomplishments", data.accomplishments, accomplishment)
        }
      />

      <EditprofileCard
        primary
        showModal={showModal3}
        setShowModal={setShowModal3}
        showSkill={showSkill}
        setShowSkill={setShowSkill}
        heading="Add New Skill"
        placeholder="Ex. Web Development"
        label2="Suggested Skills"
        placeholder2="Enter Description"
        skill={skill}
        newSkill={newSkill}
        setSkill={setSkill}
        setNewSkill={setNewSkill}
        handleChange={handleChange("skill")}
        handleChange2={handleChange("skills")}
        handleClick={() => handleClick("skills", data.skills, skill)}
      />
      <MainWrapper>
        <Align>
          <Title>Edit Profile</Title>
          <Subtitle>
            Manage your personal info and contact information.
          </Subtitle>
        </Align>
        <Align>
          <ProfileContainer>
            <Heading>Basic Info</Heading>

            <ImageUploading
              multiple
              value={images}
              onChange={onChange}
              maxNumber={2}
              dataURLKey="data_url"
            >
              {({ imageList, onImageUpdate, isDragging, dragProps }) => (
                <>
                  <ProfilePic>
                    <Profile>
                      {oldProfile || imageList[0] ? (
                        imageList.map((image, index) => (
                          <ProfileImage
                            src={image.data_url}
                            alt=""
                            key={index}
                          />
                        ))
                      ) : (
                        <PseudoProfile
                          dangerouslySetInnerHTML={{
                            __html: user.name.split("")[0],
                          }}
                        />
                      )}

                      <div
                        style={isDragging ? { color: "red" } : null}
                        onClick={() => {
                          onImageUpdate(0);
                        }}
                        {...dragProps}
                      >
                        <Icon className="profilepic" primary>
                          <box-icon type="solid" name="pencil"></box-icon>
                        </Icon>
                      </div>
                    </Profile>
                  </ProfilePic>
                </>
              )}
            </ImageUploading>

            <Form>
              <FormComponent>
                <Container>
                  <Label>Name *</Label>
                  <Input
                    type="text"
                    value={data.createdBy.name}
                    placeholder="Enter Name"
                    onChange={handleChange("name")}
                    width="40%"
                  />
                </Container>
                <Container>
                  <Label>PRN *</Label>
                  <Input
                    type="text"
                    value={data.prn}
                    placeholder="Enter PRN"
                    width="60%"
                    onChange={handleChange("prn")}
                  />
                </Container>
              </FormComponent>
              <FormComponent>
                <Container>
                  <Label>Contact No.</Label>
                  <Input
                    type="text"
                    value={data.contactNumber}
                    placeholder="Enter Contact No."
                    width="60%"
                    onChange={handleChange("contactNumber")}
                  />
                </Container>
                <Container>
                  <Label>DOB *</Label>
                  <Datepicker
                    onChange={handleChange("dob")}
                    selected={new Date(data.dob)}
                    dateFormat="dd/MM/yyyy"
                    customInput={<Input date />}
                    placeholderText="Enter Start Date"
                    maxDate={new Date()}
                  />
                  {/* <Input
                    type="date"
                    onChange={handleChange("dob")}
                  /> */}
                </Container>
              </FormComponent>
              <FormComponent>
                <Container>
                  <Label>Year *</Label>
                  <Select value={data.year} onChange={handleChange("year")}>
                    <Option value="FE">FE</Option>
                    <Option value="SE">SE</Option>
                    <Option value="TE">TE</Option>
                    <Option value="BE">BE</Option>
                  </Select>
                </Container>
                <Container>
                  <Label>Branch *</Label>
                  <Select value={data.branch} onChange={handleChange("branch")}>
                    <Option value="CE">CE</Option>
                    <Option value="ECS">ECS</Option>
                    <Option value="IT">IT</Option>
                    <Option value="EXTC">EXTC</Option>
                    <Option value="ME">ME</Option>
                    <Option value="PPT">PPT</Option>
                    <Option value="AIDS">AIDS</Option>
                    <Option value="AIML">AIML</Option>
                    <Option value="CSE">CSE</Option>
                  </Select>
                </Container>
                <Container>
                  <Label>Current Position</Label>
                  <Select
                    value={currentPosition}
                    onChange={(e) => setCurrentPosition(e.target.value)}
                  >
                    <Option value="">None</Option>
                    {teamsList.map((item) => {
                      return (
                        <Option value={item.position} key={item.position}>
                          {item.position}
                        </Option>
                      );
                    })}
                    {/* <Option value="CE">CE</Option>
                    <Option value="ECS">ECS</Option>
                    <Option value="IT">IT</Option>
                    <Option value="EXTC">EXTC</Option>
                    <Option value="ME">ME</Option>
                    <Option value="PPT">PPT</Option>
                    <Option value="AIDS">AIDS</Option>
                    <Option value="AIML">AIML</Option>
                    <Option value="CSE">CSE</Option> */}
                  </Select>
                </Container>
              </FormComponent>
              <FormComponent>
                <Container>
                  <Label>About</Label>
                  <TextEditor data={data} setData={setData} create={enable} />
                </Container>
              </FormComponent>
            </Form>
          </ProfileContainer>
        </Align>

        <Align>
          <ProfileContainer>
            <Heading>Social Profiles</Heading>
            <Form>
              <FormComponent>
                <Container>
                  <Label>Github</Label>
                  <Input
                    type="text"
                    value={data.socialProfile ? data.socialProfile.github : ""}
                    onChange={handleChange("github")}
                    placeholder="Enter github profile link"
                    width="40%"
                  />
                </Container>
                <Container>
                  <Label>LinkedIn</Label>
                  <Input
                    type="text"
                    value={
                      data.socialProfile ? data.socialProfile.linkedin : ""
                    }
                    onChange={handleChange("linkedin")}
                    placeholder="Enter linkedIn profile link"
                    width="60%"
                  />
                </Container>
              </FormComponent>
            </Form>
          </ProfileContainer>
        </Align>

        <Align>
          <ProfileContainer>
            <Heading>
              Accomplishments
              <ButtonCircle onClick={openModal1}>
                <box-icon name="plus"></box-icon>
              </ButtonCircle>
            </Heading>
            <Accomplishment>
              {data.accomplishments[0] ? (
                data.accomplishments.map((accomplishment, key) => (
                  <>
                    <Heading primary>
                      {accomplishment.heading}
                      <Icon onClick={() => openModal2(accomplishment, key)}>
                        <box-icon type="solid" name="pencil"></box-icon>
                      </Icon>
                    </Heading>
                    <AboutText>{accomplishment.detail}</AboutText>
                  </>
                ))
              ) : (
                <AboutText>No accomplishment added yet</AboutText>
              )}
            </Accomplishment>
          </ProfileContainer>
        </Align>

        <Align>
          <ProfileContainer>
            <Heading>
              Skills
              <ButtonCircle onClick={openModal3}>
                <box-icon name="plus"></box-icon>
              </ButtonCircle>
            </Heading>
            <FormComponent>
              <SkillDiv>
                {data.skills[0] ? (
                  data.skills.map((skill, key) => (
                    <Skilltags>
                      <Skill id={key}> {skill} </Skill>
                      <Icon
                        onClick={() => remove("skills", data.skills, skill)}
                      >
                        <box-icon name="x"></box-icon>
                      </Icon>
                    </Skilltags>
                  ))
                ) : (
                  <AboutText>No skills added yet</AboutText>
                )}
              </SkillDiv>
            </FormComponent>
          </ProfileContainer>
        </Align>
        <Align className="button">
          <Button onClick={update}>Save</Button>
        </Align>
      </MainWrapper>
    </>
  );
};

export default EditProfile;
