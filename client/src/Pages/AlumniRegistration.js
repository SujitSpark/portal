import styled from "styled-components";
import { useEffect, useState } from "react";
import RegisterBg from "../Images/AlumniRegBg.jpg";
import Linkedin from "../Images/linkedin.png";
import Github from "../Images/github.png";
import { toast } from "react-toastify";
import * as ROUTES from "../Constants/routes";
import { alumniRegistration } from "../Services/alumni";
import { useNavigate } from "react-router-dom";
import * as constant from "../Constants/constant";

const WhiteBg = styled.div`
  background: #ffff;
  width: 100%;
  height: 100%;
  max-width: 100%;
  padding-top: 0;
  @media ${(props) => props.theme.MediaQueries.l.query} {
    height: 100vh;
    display: flex;
    justify-content: center;
    align-items: center;
  }
`;

const MainContainer = styled.main`
  padding: 32px 16px;
  @media ${(props) => props.theme.MediaQueries.l.query} {
    width: 80%;
    margin: 0;
  }
`;

const ShadowDiv = styled.div`
  box-shadow: 0px 2px 500px rgba(118, 136, 154, 0.08),
    0px 0.602941px 150.735px rgba(118, 136, 154, 0.05),
    0px 0.250431px 62.6078px rgba(118, 136, 154, 0.04),
    0px 0.090576px 22.644px rgba(118, 136, 154, 0.02);
  border-radius: 25px;
`;

const FlexDiv = styled.div`
  display: flex;
  flex-direction: ${(props) => (props.row ? "row" : "column")};
  margin: ${(props) =>
    props.margin ? "25px 0" : props.margins ? "25px 0 0 0" : "0"};
  margin-top: ${(props) => (props.margint ? "25px" : null)};
  align-items: ${(props) => (props.center ? "center" : "none")};
  justify-content: ${(props) => (props.center ? "center" : "none")};
  padding: ${(props) => (props.padding ? "center" : "0")};

  @media ${(props) => props.theme.MediaQueries.l.query} {
    flex-direction: ${(props) => (props.column ? "column" : "row")};
    margin-top: ${(props) => (props.margint ? "25px" : null)};
    margin: ${(props) => (props.margin ? "25px 0" : null)};
    width: ${(props) => (props.width ? "45%" : props.width30 ? "30%" : "auto")};
  }
`;

const CenterFlexDiv = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  @media ${(props) => props.theme.MediaQueries.l.query} {
    align-items: flex-start;
  }
`;

const LargeFlexDiv = styled.div`
  display: flex;
  margin: 0;
  margin-bottom: ${(props) => (props.marginb ? "25px" : "0")};
  flex-direction: column;
  @media ${(props) => props.theme.MediaQueries.l.query} {
    justify-content: space-between;
    flex-direction: row;
    align-items: center;
    width: 100%;
  }
`;

const SmallFlexDiv = styled.div`
  display: grid;
  grid-template-columns: 0.07fr 1fr;
  margin: ${(props) => (props.margin ? "15px 0" : "0")};
  @media ${(props) => props.theme.MediaQueries.l.query} {
    flex-direction: ${(props) => (props.column ? "column" : "row")};
    margin: ${(props) => (props.margin ? "25px 0" : "0")};
    width: ${(props) => (props.width ? "45%" : "auto")};
  }
`;

const FormWrapper = styled.div`
  display: flex;
  justify-content: space-between;
  flex-direction: column;
`;

const Photo = styled.img`
  height: 160px;
  object-fit: cover;
  border-radius: 25px 25px 0 0;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    height: 192px;
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    height: 700px;
    width: 30%;
    border-radius: 25px 0 0 25px;
  }
`;

const Form = styled.form`
  background-color: #ffff;
  padding: 20px;
  border-radius: 0 0 25px 25px;
  @media ${(props) => props.theme.MediaQueries.l.query} {
    height: 700px;
    width: 70%;
    padding: 48px 40px 16px 40px;
    border-radius: 0 25px 25px 0;
  }
`;

const Heading = styled.h1`
  font-family: ${(props) => props.theme.Fonts.Poppins};
  color: #262626;
  font-size: 19.2px;
  margin-bottom: 10px;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    font-size: 22.4px;
    margin-bottom: 20px;
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    font-size: 25.6px;
    margin-bottom: 25px;
  }
`;

const Heading2 = styled.h1`
  width: 70%;
  font-family: ${(props) => props.theme.Fonts.Poppins};
  color: #262626;
  font-size: 12.2px;
  margin-bottom: 20px;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    font-size: 15.4px;
    margin-bottom: 30px;
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    font-size: 18.6px;
    margin-bottom: 35px;
  }
`;

const Steps = styled.h3`
  font-family: ${(props) => props.theme.Fonts.Inter};
  color: #262626;
  float: right;
  font-size: 7.2px;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    font-size: 10.4px;
    margin-bottom: 20px;
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    font-size: 13.6px;
    margin-bottom: 25px;
  }
`;

const ProgessBar = styled.div`
  height: 5px;
  width: 100%;
  position: relative;
`;

const BaseBox = styled.div`
  height: 100%;
  position: absolute;
  left: 0;
  top: 0;
  border-radius: 3px;
  transition: width 1s ease-in-out;
`;

const Background = styled(BaseBox)`
  background: #e2e6f9;
  width: 100%;
`;

const Progress = styled(BaseBox)`
  background: #00c013;
  width: ${({ percent }) => percent}%;
`;

const Label = styled.label`
  color: #959aac;
  font-family: ${(props) => props.theme.Fonts.Poppins};
  font-size: 12px;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    font-size: 16.6px;
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    font-size: 16px;
  }
`;

const Input = styled.input`
  border-top: none;
  border-left: none;
  border-right: none;
  margin: 12px 0 0 0;
  padding: 0 0 5px 0;
  font-family: ${(props) => props.theme.Fonts.Poppins};
  font-size: 14.4px;
  color: #626b70;
  width: 100%;
  border-bottom: 2px solid #d5dbed;

  ::placeholder {
    font-family: ${(props) => props.theme.Fonts.Poppins};
    font-size: 10.5px;
    color: #b2b8cc;
    @media ${(props) => props.theme.MediaQueries.m.query} {
      font-size: 14px;
    }
    @media ${(props) => props.theme.MediaQueries.l.query} {
      font-size: 14.4px;
    }
  }

  &:focus ~ ${Label} {
    color: #4198ff;
  }

  &:focus {
    outline: none;
    border-bottom: 2px solid #4198ff;
  }

  @media ${(props) => props.theme.MediaQueries.m.query} {
    font-size: 16px;
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    font-size: 14.4px;
  }
`;

const Dropdown = styled.select`
  border-top: none;
  border-left: none;
  border-right: none;
  margin: ${(props) => (props.DatePicker ? "12px 12px 0 0" : "12px 0 0 0")};
  padding: 0 0 5px 0;
  font-family: ${(props) => props.theme.Fonts.Poppins};
  // font-size: 10.4px;
  color: #626b70;
  width: ${(props) => (props.DatePicker ? "50%" : props.year ? "35%" : "100%")};
  border-bottom: 2px solid #d5dbed;
  cursor: pointer;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    font-size: 14.4px;
  }

  &:focus {
    outline: none;
    border-bottom: 2px solid #4198ff;
  }
`;

const TagMaindiv = styled.div`
  width: 100%;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  margin-top: 7px;
  padding: 5px;
  height: fit-content;
  border-radius: 10px;
  margin-bottom: 20px;
`;

const Taglist = styled.ul`
  display: flex;
  flex-wrap: wrap;
`;

const Tagdiv = styled.li`
  padding: 3.2px 8px;
  margin-right: 8px;
  border-radius: 20px;
  display: flex;
  align-items: center;
`;

const Tags = styled.p`
  margin: 0 8px 0 0;
  font-family: ${(props) => props.theme.Fonts.Poppins};
  font-size: 12.8px;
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

const SocialImage = styled.img`
  height: 15px;
  /* width: 15px; */
  margin: 20px 0px 0px -12px;
  @media ${(props) => props.theme.MediaQueries.s.query} {
    height: 25px;
    margin: 15px 0px 0px -10px;
  }
  @media ${(props) => props.theme.MediaQueries.m.query} {
    height: 28px;
    margin: 15px 0px 0px 0px;
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    height: 35px;
    margin: 10px 0px 0px -10px;
  }
`;

const CreateAccount = styled.button`
  background-color: #ffc267;
  border: none;
  color: #ffff;
  font-family: ${(props) => props.theme.Fonts.Poppins};
  font-size: 11.2px;
  font-weight: 600;
  width: 100px;
  padding: 15px 15px;
  border-radius: 50px;
  margin-top: 32px;
  cursor: pointer;

  &:hover {
    box-shadow: 0px 20.3152px 101.576px rgba(255, 192, 68, 0.13),
      0px 7.41537px 37.0769px rgba(255, 192, 68, 0.0896976),
      0px 3.60002px 18.0001px rgba(255, 192, 68, 0.0723178),
      0px 1.7648px 8.82399px rgba(255, 192, 68, 0.0576822),
      0px 0.697804px 3.48902px rgba(255, 192, 68, 0.0403024);
  }

  @media ${(props) => props.theme.MediaQueries.s.query} {
    font-size: 14.4px;
    width: 110px;
    padding: 13px 13px;
  }
  @media ${(props) => props.theme.MediaQueries.m.query} {
    font-size: 17.4px;
    width: 130px;
    padding: 13px 13px;
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    margin-top: 20px;
    font-size: 14.2px;
    width: 150px;
    padding: 9px 9px;
  }
`;

const BtnDiv = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  @media ${(props) => props.theme.MediaQueries.l.query} {
    align-items: flex-start;
  }
`;

const NextBtn = styled.button`
  background-color: #ffc267;
  border: none;
  color: #ffff;
  font-family: ${(props) => props.theme.Fonts.Poppins};
  font-size: 11.2px;
  font-weight: 600;
  width: 100px;
  padding: 15px 15px;
  border-radius: 50px;
  margin-top: 32px;
  cursor: pointer;

  &:hover {
    box-shadow: 0px 20.3152px 101.576px rgba(255, 192, 68, 0.13),
      0px 7.41537px 37.0769px rgba(255, 192, 68, 0.0896976),
      0px 3.60002px 18.0001px rgba(255, 192, 68, 0.0723178),
      0px 1.7648px 8.82399px rgba(255, 192, 68, 0.0576822),
      0px 0.697804px 3.48902px rgba(255, 192, 68, 0.0403024);
  }
  @media ${(props) => props.theme.MediaQueries.s.query} {
    font-size: 14.4px;
    width: 110px;
    padding: 13px 13px;
  }
  @media ${(props) => props.theme.MediaQueries.m.query} {
    font-size: 17.4px;
    width: 130px;
    padding: 13px 13px;
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    margin-top: 20px;
    font-size: 14.2px;
    width: 150px;
    padding: 9px 9px;
  }
`;

const PrevBtn = styled.button`
  border: 2px solid #ffc267;
  color: blac;
  font-family: ${(props) => props.theme.Fonts.Poppins};
  font-size: 11.2px;
  font-weight: 600;
  width: 100px;
  padding: 15px 15px;
  border-radius: 50px;
  margin-top: 32px;
  margin-right: 15px;
  cursor: pointer;

  &:hover {
    box-shadow: 0px 20.3152px 101.576px rgba(255, 192, 68, 0.13),
      0px 7.41537px 37.0769px rgba(255, 192, 68, 0.0896976),
      0px 3.60002px 18.0001px rgba(255, 192, 68, 0.0723178),
      0px 1.7648px 8.82399px rgba(255, 192, 68, 0.0576822),
      0px 0.697804px 3.48902px rgba(255, 192, 68, 0.0403024);
  }
  @media ${(props) => props.theme.MediaQueries.s.query} {
    font-size: 14.4px;
    width: 110px;
    padding: 13px 13px;
  }
  @media ${(props) => props.theme.MediaQueries.m.query} {
    font-size: 17.4px;
    width: 130px;
    padding: 9px 9px;
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    margin-top: 20px;
    font-size: 14.2px;
    width: 150px;
    padding: 9px 9px;
  }
`;

const AlreadyAccount = styled.p`
  color: #626b70;
  font-family: ${(props) => props.theme.Fonts.Poppins};
  font-size: 12.2px;
  @media ${(props) => props.theme.MediaQueries.s.query} {
    font-size: 13.4px;
  }
  @media ${(props) => props.theme.MediaQueries.m.query} {
    font-size: 14.4px;
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    font-size: 15.5px;
  }
`;

const SignIn = styled.a`
  margin-left: 2px;
  color: #4198ff;
  font-family: ${(props) => props.theme.Fonts.Poppins};
  font-size: 12.2px;
  @media ${(props) => props.theme.MediaQueries.s.query} {
    font-size: 13.4px;
  }
  @media ${(props) => props.theme.MediaQueries.m.query} {
    font-size: 14.4px;
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    font-size: 15.5px;
  }
`;

const AlumniRegistration = () => {
  const navigate = useNavigate();
  const [percent, setPercent] = useState(0);
  const [step, setStep] = useState(1);
  const [alumni, setAlumni] = useState({
    name: "",
    email: "",
    prn: "",
    branch: "",
    passOutYear: "",
    companyName: "",
    qualification: "",
    designation: "",
    employmentType: "",
    college: "",
    course: "",
    postGradYear: "",
    linkedin: "",
    github: "",
    domains: [],
  });
  const [domains, setDomains] = useState([]);

  const removeTags = (indexToremove) => {
    setDomains(domains.filter((_, index) => index !== indexToremove));
  };

  const addTags = (event) => {
    if (event.target.value.trim().length !== 0) {
      setDomains([...domains, event.target.value]);
      event.target.value = "";
      event.preventDefault();
    }
  };
  const createUser = () => {
    const { linkedin, github, domains, college, course, postGradYear } = alumni;

    let githubRegex = new RegExp(
      /(https?:\/\/)?(www\.)?github\.com\/[A-Za-z0-9_.-]{1,30}\/?/g
    );

    let linkedinregex = new RegExp(
      /http(s)?:\/\/([\w]+\.)?linkedin\.com\/in\/[A-z0-9_-]+\/?/
    );
    console.log(domains);
    if (domains.length === 0 || !domains) {
      toast.warn("Please select atleast one domain");
      return false;
    } else if (college && college === "") {
      toast.warn("Please enter your college name");
      return false;
    } else if (course && course === "") {
      toast.warn("Please enter valid Course");
      return false;
    } else if (postGradYear && postGradYear === "") {
      toast.warn("Please enter valid Course");
      return false;
    } else if (linkedin && !linkedin.match(linkedinregex)) {
      toast.warn("Please enter a valid linkedin link");
      return false;
    } else if (github && !github.match(githubRegex)) {
      toast.warn("Please enter a valid github link");
      return false;
    }

    alumniRegistration(alumni)
      .then((data) => {
        toast.success(data.data.message, {
          autoClose: 1000,
        });
        setTimeout(() => navigate(ROUTES.LANDINGPAGE), 1000);
      })
      .catch((err) => {
        toast.warn(err.response.data.message);
      });
  };

  useEffect(() => {
    // document.body.style.background = "white";
    StepsForm();
    setAlumni({ ...alumni, domains: domains });
  }, [step, domains]);

  const StepsForm = () => {
    const {
      name,
      email,
      prn,
      branch,
      passOutYear,
      designation,
      qualification,
      employmentType,
      companyName,
    } = alumni;

    const validateEmail = (url) => {
      let pattern = /^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/;
      return pattern.test(url);
    };

    if (step === 1) {
      setPercent(0);
    } else if (step === 2) {
      if (!name.trim()) {
        toast.warn("Please enter your name");
        setStep(1);
        return false;
      } else if (prn && !(prn.length === 7 || prn.length === 8 || prn.length === 9)) {
        toast.warn("Please provide appropriate PRN");
        setStep(1);
        return false;
      } else if (!constant.branch.includes(branch)) {
        toast.warn("Please enter a valid branch");
        setStep(1);
        return false;
      } else if (!email || !validateEmail(email)) {
        toast.warn("Please enter valid email id");
        setStep(1);
        return false;
      } else if (passOutYear.length !== 4) {
        toast.warn("Please enter a valid Graduation year");
        setStep(1);
        return false;
      }

      setPercent(50);
    } else if (step === 3) {
      if (!constant.employmentType.includes(employmentType) && employmentType) {
        toast.warn("Please select a appropriate employment type");
        setStep(2);
        return false;
      } 
      // else if (!companyName || companyName === "") {
      //   toast.warn("Please enter your company name");
      //   setStep(2);
      //   return false;
      // } 
      else if (!qualification) {
        toast.warn("Please enter your qualification");
        setStep(2);
        return false;
      } 
      // else if (!designation) {
      //   toast.warn("Please enter your designation");
      //   setStep(2);
      //   return false;
      // }
      setPercent(100);
    }
  };

  return (
    <>
      <WhiteBg>
        <MainContainer>
          <ShadowDiv>
            <FlexDiv>
              <Photo src={RegisterBg} />
              <Form>
                <Heading>Alumni Registration</Heading>
                {step === 1 && (
                  <>
                    <Steps>Step 1 of 3</Steps>
                    <Heading2>Basic Information</Heading2>
                    <ProgessBar>
                      <Background />
                      <Progress percent={percent} />
                    </ProgessBar>
                    <FormWrapper>
                      <FlexDiv column margin>
                        <Label for="name">Name*</Label>
                        <Input
                          type="text"
                          id="name"
                          name="name"
                          placeholder="Enter your name"
                          value={alumni.name}
                          onChange={(e) => {
                            setAlumni({
                              ...alumni,
                              name: e.target.value,
                            });
                          }}
                        />
                      </FlexDiv>
                      <LargeFlexDiv>
                        <FlexDiv column margin width>
                          <Label for="prn">PRN</Label>
                          <Input
                            type="text"
                            id="prn"
                            name="prn"
                            placeholder="Enter your PRN"
                            value={alumni.prn}
                            onChange={(e) => {
                              setAlumni({
                                ...alumni,
                                prn: e.target.value,
                              });
                            }}
                          />
                        </FlexDiv>
                        <FlexDiv column margin width>
                          <Label for="prn">Branch*</Label>
                          <Dropdown
                            type="text"
                            id="branch"
                            name="branch"
                            value={alumni.branch}
                            onChange={(e) => {
                              setAlumni({ ...alumni, branch: e.target.value });
                            }}
                          >
                            <option value="">Enter your branch</option>
                            <option value="CE">CE</option>
                            <option value="IT">IT</option>
                            <option value="ECS">ECS</option>
                            <option value="EXTC">EXTC</option>
                            <option value="ME">ME</option>
                            <option value="PPT">PPT</option>
                            <option value="AIML">AIML</option>
                            <option value="AIDS">AIDS</option>
                            <option value="CSE">CSE</option>
                          </Dropdown>
                        </FlexDiv>
                      </LargeFlexDiv>
                      <LargeFlexDiv>
                        <FlexDiv column margin width>
                          <Label for="email">Email*</Label>
                          <Input
                            type="text"
                            id="email"
                            name="email"
                            placeholder="Enter your email"
                            value={alumni.email}
                            onChange={(e) => {
                              setAlumni({
                                ...alumni,
                                email: e.target.value.toLowerCase(),
                              });
                            }}
                          />
                        </FlexDiv>
                        <FlexDiv column margin width>
                          <Label for="year">Graduation Year*</Label>
                          <Input
                            type="text"
                            id="passOutYear"
                            name="passOutYear"
                            placeholder="Enter graduation year"
                            value={alumni.passOutYear}
                            onChange={(e) => {
                              setAlumni({
                                ...alumni,
                                passOutYear: e.target.value,
                              });
                            }}
                          />
                        </FlexDiv>
                      </LargeFlexDiv>
                      <CenterFlexDiv>
                        <NextBtn
                          onClick={(e) => {
                            e.preventDefault();
                            setStep(step + 1);
                          }}
                        >
                          NEXT
                        </NextBtn>
                        <FlexDiv row center>
                          <AlreadyAccount>
                            Already have an account?
                          </AlreadyAccount>
                          <SignIn href={ROUTES.LANDINGPAGE}>Sign In</SignIn>
                        </FlexDiv>
                      </CenterFlexDiv>
                    </FormWrapper>
                  </>
                )}
                {step === 2 && (
                  <>
                    <Steps>Step 2 of 3</Steps>
                    <Heading2>Professional Details</Heading2>
                    <ProgessBar>
                      <Background />
                      <Progress percent={percent} />
                    </ProgessBar>
                    <FormWrapper>
                      <LargeFlexDiv>
                        <FlexDiv column margin width>
                          <Label for="name">Company Name</Label>
                          <Input
                            type="text"
                            id="companyName"
                            name="companyName"
                            placeholder="Enter your company name"
                            value={alumni.companyName}
                            onChange={(e) => {
                              setAlumni({
                                ...alumni,
                                companyName: e.target.value,
                              });
                            }}
                          />
                        </FlexDiv>
                        {/* <FlexDiv column margin width>
                          <Label for="name">Company Name*</Label>
                          <Input
                            type="text"
                            id="companyName"
                            name="companyName"
                            placeholder="Enter your company name"
                            value={alumni.companyName}
                            onChange={(e) => {
                              setAlumni({
                                ...alumni,
                                companyName: e.target.value,
                              });
                            }}
                          />
                        </FlexDiv> */}
                        <FlexDiv column margin width>
                          <Label for="year">Employment Type</Label>
                          <Dropdown
                            type="text"
                            id="employmentType"
                            name="employmentType"
                            value={alumni.employmentType}
                            onChange={(e) => {
                              if (
                                e.target.value === "Enter your Employment Type"
                              ) {
                                setAlumni({
                                  ...alumni,
                                  employmentType: "",
                                });
                              } else {
                                setAlumni({
                                  ...alumni,
                                  employmentType: e.target.value,
                                });
                              }
                            }}
                          >
                            <option value="">Enter your Employment Type</option>
                            {constant.employmentType.map(
                              (employmentType, index) => (
                                <option value={employmentType}>
                                  {employmentType}
                                </option>
                              )
                            )}
                          </Dropdown>
                        </FlexDiv>
                      </LargeFlexDiv>
                      <LargeFlexDiv>
                        <FlexDiv column margin width>
                          <Label for="prn">Qualification*</Label>
                          <Input
                            type="text"
                            id="qualification"
                            name="qualification"
                            placeholder="Enter your Qualification"
                            value={alumni.qualification}
                            onChange={(e) => {
                              setAlumni({
                                ...alumni,
                                qualification: e.target.value,
                              });
                            }}
                          />
                        </FlexDiv>
                        <FlexDiv column margin width>
                          <Label for="prn">Designation</Label>
                          <Input
                            type="text"
                            id="designation"
                            name="designation"
                            placeholder="Enter your Designation"
                            value={alumni.designation}
                            onChange={(e) => {
                              setAlumni({
                                ...alumni,
                                designation: e.target.value,
                              });
                            }}
                          />
                        </FlexDiv>
                      </LargeFlexDiv>
                      <FlexDiv column margin>
                        <Label for="domain">Add Domains *</Label>
                        <TagMaindiv>
                          <Taglist>
                            {domains.map((domain, index) => (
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
                            ))}
                          </Taglist>
                          <Dropdown
                            type="text"
                            id="domains"
                            name="domains"
                            onChange={(e) => {
                              addTags(e);
                            }}
                          >
                            <option value="Enter your Domain">
                              Enter your Domain
                            </option>
                            {constant.domain.map((domainOption, index) =>
                              domains.includes(domainOption) ? null : (
                                <option value={domainOption}>
                                  {domainOption}{" "}
                                </option>
                              )
                            )}
                          </Dropdown>
                        </TagMaindiv>
                      </FlexDiv>
                      <CenterFlexDiv>
                        <BtnDiv>
                          <PrevBtn
                            onClick={(e) => {
                              e.preventDefault();
                              setStep(step - 1);
                            }}
                          >
                            PREVIOUS
                          </PrevBtn>
                          <NextBtn
                            onClick={(e) => {
                              e.preventDefault();
                              setStep(step + 1);
                            }}
                          >
                            NEXT
                          </NextBtn>
                        </BtnDiv>
                        <FlexDiv row center>
                          <AlreadyAccount>
                            Already have an account?
                          </AlreadyAccount>
                          <SignIn href={ROUTES.LANDINGPAGE}>Sign In</SignIn>
                        </FlexDiv>
                      </CenterFlexDiv>
                    </FormWrapper>
                  </>
                )}
                {step === 3 && (
                  <>
                    <Steps>Step 3 of 3</Steps>
                    <Heading2>Post Graduation Details & Social Links</Heading2>
                    <ProgessBar>
                      <Background />
                      <Progress percent={percent} />
                    </ProgessBar>
                    <FlexDiv column margint>
                      <Label for="name">College</Label>
                      <Input
                        type="text"
                        id="companyName"
                        name="companyName"
                        placeholder="Enter your college"
                        value={alumni.college}
                        onChange={(e) => {
                          setAlumni({
                            ...alumni,
                            college: e.target.value,
                          });
                        }}
                      />
                    </FlexDiv>
                    <LargeFlexDiv marginb>
                      <FlexDiv column margins width>
                        <Label for="name">Course</Label>
                        <Input
                          type="text"
                          id="companyName"
                          name="companyName"
                          placeholder="Enter your course"
                          value={alumni.course}
                          onChange={(e) => {
                            setAlumni({
                              ...alumni,
                              course: e.target.value,
                            });
                          }}
                        />
                      </FlexDiv>
                      <FlexDiv column margins width>
                        <Label for="name">PassOut Year</Label>
                        <Input
                          type="text"
                          id="companyName"
                          name="companyName"
                          placeholder="Enter your PassOut Year"
                          value={alumni.postGradYear}
                          onChange={(e) => {
                            setAlumni({
                              ...alumni,
                              postGradYear: e.target.value,
                            });
                          }}
                        />
                      </FlexDiv>
                    </LargeFlexDiv>
                    <FormWrapper>
                      <SmallFlexDiv column>
                        <SocialImage src={Linkedin} />
                        <FlexDiv column>
                          <Label for="name">LinkedIn</Label>
                          <Input
                            type="text"
                            id="linkedin"
                            name="linkedin"
                            placeholder="https/urllinkedi.com"
                            value={alumni.linkedin}
                            onChange={(e) => {
                              setAlumni({
                                ...alumni,
                                linkedin: e.target.value,
                              });
                            }}
                          />
                        </FlexDiv>
                      </SmallFlexDiv>
                      <SmallFlexDiv column margin>
                        <SocialImage src={Github} />
                        <FlexDiv column>
                          <Label for="name">Github</Label>
                          <Input
                            type="text"
                            id="github"
                            name="github"
                            placeholder="https/urlgithuib.com"
                            value={alumni.github}
                            onChange={(e) => {
                              setAlumni({
                                ...alumni,
                                github: e.target.value,
                              });
                            }}
                          />
                        </FlexDiv>
                      </SmallFlexDiv>
                      <CenterFlexDiv>
                        <BtnDiv>
                          <PrevBtn
                            onClick={(e) => {
                              e.preventDefault();
                              setStep(step - 1);
                            }}
                          >
                            PREVIOUS
                          </PrevBtn>
                          <CreateAccount
                            onClick={(e) => {
                              e.preventDefault();
                              createUser();
                            }}
                          >
                            SUBMIT
                          </CreateAccount>
                        </BtnDiv>
                        <FlexDiv row center>
                          <AlreadyAccount>
                            Already have an account?
                          </AlreadyAccount>
                          <SignIn href={ROUTES.LANDINGPAGE}>Sign In</SignIn>
                        </FlexDiv>
                      </CenterFlexDiv>
                    </FormWrapper>
                  </>
                )}
              </Form>
            </FlexDiv>
          </ShadowDiv>
        </MainContainer>
      </WhiteBg>
    </>
  );
};

export default AlumniRegistration;
