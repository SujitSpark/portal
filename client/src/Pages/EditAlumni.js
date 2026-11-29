import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import * as ROUTES from "../Constants/routes";
import dropdown from "../Images/Down-arrow.svg";
import TextEditor from "../Components/TextEditor";
import Loader from "../Components/CommonComponents/Loader";
import { getProfile, updateAlumni } from "../Services/alumni";
import { toast } from "react-toastify";
import ImageUploading from "react-images-uploading";
import imageValidation from "../Helpers/imageValidation";
import styled from "styled-components";
import * as constant from "../Constants/constant";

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
  border: 3px solid #317aa3;
  border-radius: 120px;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    width: 205px;
    height: 205px;
  }
`;

const ProfileImage = styled.img`
  width: 150px;
  height: 145px;
  object-fit: cover;
  border-radius: 120px;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    width: 199px;
    height: 199px;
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

const Container = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  padding-top: 20px;
`;

const Label = styled.label`
  color: ${(props) => props.theme.Colors.LabelText};
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  font-size: 14px;
  font-weight: 600;
  padding: 0 0 7px 0;
`;

const Select = styled.select`
  cursor: pointer;
  width: 100%;
  height: 50px;
  border: 0.7px solid ${(props) => props.theme.Colors.PlaceholderBorder};
  box-sizing: border-box;
  border-radius: 10px;
  font-size: 16px;
  padding-left: 10px;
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

const Option = styled.option`
  color: ${(props) => props.theme.Colors.PlaceholderText};
  background-color: ${(props) => props.theme.Colors.PlaceholderBg};
  font-family: ${(props) => props.theme.Fonts.Inter};
  cursor: pointer;
  font-size: 16px;
  outline: 0.7px solid ${(props) => props.theme.Colors.PlaceholderBorder};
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
  &:focus {
    outline: none;
  }
  @media ${(props) => props.theme.MediaQueries.m.query} {
    margin-right: 15px;
    width: 100%;
  }
`;

const ExpertiseContainer = styled.div`
  display: flex;
  width: 100%;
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

const Icon = styled.button`
  cursor: pointer;
  border: 0.7px solid ${(props) => props.theme.Colors.PlaceholderBorder};
  /* width: max-content; */
  border-radius: 40px;
  border: none;
  padding: 0;
  background-color: transparent;
  display: flex;
  align-items: center;
  & box-icon {
    width: 25px;
    height: 25px;
    margin: 10px;
    margin-left: ${(props) => (props.search ? "7px" : "10px")};
    fill: ${(props) =>
      props.search
        ? props.theme.Colors.White
        : props.theme.Colors.BodyText} !important; 
    // for diwali theme 
    // fill: #820033; 
      
    background-color: ${(props) => (props.primary ? "#5dadec" : "transparent")};
    // for diwali #D0565C
  }
  &.profilepic {
    & box-icon {
      position: absolute;
      top: 99px;
      left: 102px;
      fill: white !important;
      padding: 10px;
      border-radius: 40px;
      width: 35px !important;
      height: 35px !important;
      @media ${(props) => props.theme.MediaQueries.m.query} {
        top: 140px;
        left: 150px;
        width: 45px !important;
        height: 45px !important;
      }
    }
  }
`;

const SkillDiv = styled.div`
  display: flex;
  justify-content: flex-start;
  flex-wrap: wrap;
  font-family: ${(props) => props.theme.Fonts.Inter};
  font-size: 16px;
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

const EditAlumni = () => {
  const user = useSelector((state) => state.user);
  const navigate = useNavigate();
  let form = new formData();

  const [data, setData] = useState({
    body: "",
    domains: [],
    createdBy: {
      name: "",
      profile: "",
    },
    socialProfile: {
      github: "",
      linkedin: "",
    },
    passOutYear: "",
    prn: "",
    contactNumber: "",
    employmentType: "",
    companyName: "",
    designation: "",
    qualification: "",
    branch: "",
    college: "",
    postGradYear: "",
    course: "",
  });

  const [loading, setLoading] = useState(false);
  const [domain, setDomain] = useState([]);
  const [oldProfile, setOldProfile] = useState("");
  const [images, setImages] = useState();
  const [enable, setEnable] = useState(false);
  const [newDomain, setNewDomain] = useState("");

  const handleChange = (name) => (event) => {
    if (name === "name") {
      setData({
        ...data,
        createdBy: { ...data.createdBy, [name]: event.target.value },
      });
    } else if (
      name === "prn" ||
      name === "branch" ||
      name === "passOutYear" ||
      name === "companyName" ||
      name === "qualification" ||
      name === "designation" ||
      name === "college" ||
      name === "postGradYear" ||
      name === "course" 
    ) {
      setData({
        ...data,
        [name]: event.target.value,
      });
    } else if (name === "employmentType") {
      if (
        event.target.value === "Select your Employment type"
      ) {
        setData({
          ...data,
          [name]: "",
        });
      } else {
        setData({
          ...data,
          [name]: event.target.value,
        });
      };
    } else if (name === "github" || name === "linkedin") {
      setData({
        ...data,
        socialProfile: { ...data.socialProfile, [name]: event.target.value },
      });
    } else if (name === "domain") {
      setNewDomain(event.target.value);
    } else if (name === "domains") {
      if (
        !data.domains.includes(newDomain) &&
        domain &&
        !domain.includes(newDomain) &&
        newDomain.trim()
      ) {
        setDomain([...domain, newDomain]);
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

  const removeTags = (indexToremove) => {
    setDomain(domain.filter((_, index) => index !== indexToremove));
  };

  const addTags = (event) => {
    if (event.target.value.trim().length !== 0) {
      setDomain([...domain, event.target.value]);
      event.target.value = "";
      event.preventDefault();
    }
  };

  useEffect(() => {
    setData({ ...data, domains: domain });
  }, [domain]);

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
    } else if (
      !(data.prn.trim().length === 8 || data.prn.trim().length === 9)
    ) {
      toast.warn("Please provide appropriate PRN");
      return false;
    } else if (!data.branch) {
      toast.warn("Please enter your branch");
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
    } else if (data.passOutYear && (data.passOutYear.trim().length !== 4 || !data.passOutYear)) {
      toast.warn("Please enter a valid pass out year");
      return false;
    } else if (data.domains.length <= 0) {
      toast.warn("Please enter atleast one domain");
      return false;
    } else if (data.companyName && !data.companyName.trim()) {
      toast.warn("Please enter a valid company name");
      return false;
    } else if (data.designation && !data.designation.trim()) {
      toast.warn("Please enter a valid designation");
      return false;
    } else if (data.qualification && !data.qualification.trim()) {
      toast.warn("Please enter a valid qualification");
      return false;
    } else if (data.postGradYear && data.postGradYear.trim().length !== 4) {
      toast.warn("Please enter a valid post graduation year");
      return false;
    } 

    form.set("name", data.createdBy.name);
    form.set("profile", data.createdBy.profile);
    form.set("prn", data.prn);
    form.set("branch", data.branch);
    form.set("passOutYear", data.passOutYear);
    form.set("companyName", data.companyName);
    form.set("qualification", data.qualification);
    form.set("employmentType", data.employmentType);
    form.set("designation", data.designation);
    form.set("college", data.college);
    form.set("postGradYear", data.postGradYear);
    form.set("course", data.course);
    form.set(
      "github",
      data.socialProfile.github ? data.socialProfile.github : ""
    );
    form.set(
      "linkedin",
      data.socialProfile.linkedin ? data.socialProfile.linkedin : ""
    );
    form.set("domains", JSON.stringify(data.domains));
    form.set("oldProfile", oldProfile);
    data.body !== "<p><br></p>" &&
      data.body.slice(3, data.body.length - 4).trim().length !== 0 &&
      form.set("body", data.body);

    updateAlumni(form)
      .then((result) => {
        if (result.data.success) {
          toast.success(result.data.message, { autoClose: 1000 });
          setTimeout(
            () =>
              navigate(
                `${ROUTES.ALUMNIPROFILE.split(":")[0]}${result.data.slug}`,
                {
                  replace: false,
                }
              ),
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
    getProfile(user.slug)
      .then((result) => {
        if (!result.data.data.body) {
          document.title = `Alumni Profile | ${result.data.data.createdBy.name}`;
          setData({
            ...data,
            createdBy: {
              ...data.createdBy,
              name: result.data.data.createdBy.name,
            },
            prn: result.data.data.prn,
            branch: result.data.data.branch,
            contactNumber: result.data.data.contactNumber,
            passOutYear: result.data.data.passOutYear,
            companyName: result.data.data.companyName,
            qualification: result.data.data.qualification,
            employmentType: result.data.data.employmentType,
            designation: result.data.data.designation,
            college: result.data.data.college,
            postGradYear: result.data.data.postGradYear,
            course: result.data.data.course,
            domains: result.data.data.domains,
            socialProfile: result.data.data.socialProfile
              ? result.data.data.socialProfile
              : "",
          });
          setDomain(result.data.data.domains);
          setEnable(true);
        } else {
          document.title = `Alumni Profile | ${result.data.data.createdBy.name}`;
          setData({
            ...data,
            createdBy: {
              ...data.createdBy,
              name: result.data.data.createdBy.name,
            },
            body: result.data.data.body,
            prn: result.data.data.prn,
            branch: result.data.data.branch,
            contactNumber: result.data.data.contactNumber,
            passOutYear: result.data.data.passOutYear,
            companyName: result.data.data.companyName,
            qualification: result.data.data.qualification,
            employmentType: result.data.data.employmentType,
            designation: result.data.data.designation,
            college: result.data.data.college,
            postGradYear: result.data.data.postGradYear,
            course: result.data.data.course,
            domains: result.data.data.domains,
            socialProfile: result.data.data.socialProfile
              ? result.data.data.socialProfile
              : "",
          });
          setDomain(result.data.data.domains);
          setEnable(false);
        }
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
                  <Label>Full Name *</Label>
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
                  <Label>Branch *</Label>
                  <Select value={data.branch} onChange={handleChange("branch")}>
                    {/* <Option value="Select your Branch">
                      Select your Branch
                    </Option> */}
                    {constant.branch.map((branchOption, index) => (
                      <Option value={branchOption}>{branchOption} </Option>
                    ))}
                  </Select>
                </Container>
                <Container>
                  <Label>Passout Year *</Label>
                  <Input
                    type="text"
                    value={data.passOutYear}
                    placeholder="Enter Passout Year"
                    width="60%"
                    onChange={handleChange("passOutYear")}
                  />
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
            <Heading>Professional Details</Heading>
            <Form>
              <FormComponent>
                <Container>
                  <Label>Company Name</Label>
                  <Input
                    type="text"
                    value={data.companyName}
                    onChange={handleChange("companyName")}
                    placeholder="Enter Company Name"
                    width="40%"
                  />
                </Container>
                <Container>
                  <Label>Qualification</Label>
                  <Input
                    type="text"
                    value={data.qualification}
                    Container
                    onChange={handleChange("qualification")}
                    placeholder="Enter Qualification"
                    width="60%"
                  />
                </Container>
              </FormComponent>
              <FormComponent>
                <Container>
                  <Label>Employment type</Label>
                  <Select
                    value={data.employmentType}
                    onChange={handleChange("employmentType")}
                  >
                    <Option value="Select your Employment type">
                      Select your Employment type
                    </Option>
                    {constant.employmentType.map((employmentOption, index) => (
                      <Option value={employmentOption}>
                        {employmentOption}{" "}
                      </Option>
                    ))}
                  </Select>
                </Container>
                <Container>
                  <Label>Designation</Label>
                  <Input
                    type="text"
                    value={data.designation}
                    onChange={handleChange("designation")}
                    placeholder="Enter Designation"
                    width="60%"
                  />
                </Container>
              </FormComponent>
            </Form>
          </ProfileContainer>
        </Align>

        <Align>
          <ProfileContainer>
            <Heading>Post Graduation Details</Heading>
            <Form>
              <FormComponent>
                <Container>
                  <Label>College (Post Graduation)</Label>
                  <Input
                    type="text"
                    value={data.college}
                    onChange={handleChange("college")}
                    placeholder="Enter College Name"
                    width="40%"
                  />
                </Container>
                <Container>
                  <Label>Course</Label>
                  <Input
                    type="text"
                    value={data.course}
                    Container
                    onChange={handleChange("course")}
                    placeholder="Enter Course"
                    width="60%"
                  />
                </Container>
                <Container>
                  <Label>Post Graduation Year</Label>
                  <Input
                    type="text"
                    value={data.postGradYear}
                    onChange={handleChange("postGradYear")}
                    placeholder="Enter Post Graduation Year"
                    width="60%"
                  />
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
            <Heading>Domain</Heading>
            <FormComponent>
              <ExpertiseContainer>
                <Select
                  dom
                  type="text"
                  id="domains"
                  name="domains"
                  onChange={(e) => {
                    addTags(e);
                  }}
                >
                  <Option value="Select your Domain">Select your Domain</Option>
                  {constant.domain.map((domainOption, index) =>
                    domain.includes(domainOption) ? null : (
                      <Option value={domainOption}>{domainOption} </Option>
                    )
                  )}
                </Select>
              </ExpertiseContainer>
            </FormComponent>

            <FormComponent>
              <ExpertiseContainer>
                <SkillDiv>
                  {data.domains.map((domain, key) => (
                    <Skilltags>
                      <Skill id={key}> {domain} </Skill>
                      <Icon onClick={() => removeTags(key)}>
                        <box-icon name="x"></box-icon>
                      </Icon>
                    </Skilltags>
                  ))}
                </SkillDiv>
              </ExpertiseContainer>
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

export default EditAlumni;