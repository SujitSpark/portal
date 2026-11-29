import styled from "styled-components";
import { useState } from "react";
import RegisterBg from "../Images/registrationbg.jpg";
import { userRegister } from "../Services/authorization";
import { toast } from "react-toastify";
import * as ROUTES from "../Constants/routes";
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
  margin: ${(props) => (props.margin ? "16px 0" : "0")};
  align-items: ${(props) => (props.center ? "center" : "none")};
  justify-content: ${(props) => (props.center ? "center" : "none")};
  padding: ${(props) => (props.padding ? "center" : "0")};

  @media ${(props) => props.theme.MediaQueries.l.query} {
    flex-direction: ${(props) => (props.column ? "column" : "row")};
    margin: ${(props) => (props.margin ? "16px 0" : "0")};
    width: ${(props) => (props.width ? "45%" : "auto")};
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
  flex-direction: column;
  @media ${(props) => props.theme.MediaQueries.l.query} {
    justify-content: space-between;
    flex-direction: row;
    align-items: center;
    width: 100%;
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
    height: 650px;
    width: 30%;
    border-radius: 25px 0 0 25px;
  }
`;

const Form = styled.form`
  background-color: #ffff;
  padding: 20px;
  border-radius: 0 0 25px 25px;
  @media ${(props) => props.theme.MediaQueries.l.query} {
    height: 650px;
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

const Label = styled.label`
  color: #959aac;
  font-family: ${(props) => props.theme.Fonts.Poppins};
  font-size: 14.4px;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    font-size: 16px;
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    font-size: 14.4px;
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
    font-size: 12px;
    color: #b2b8cc;
    @media ${(props) => props.theme.MediaQueries.m.query} {
      font-size: 14.4px;
    }
    @media ${(props) => props.theme.MediaQueries.l.query} {
      font-size: 12.8px;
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
  font-size: 12.8px;
  color: #626b70;
  width: ${(props) => (props.DatePicker ? "50%" : props.year ? "35%" : "100%")};
  border-bottom: 2px solid #d5dbed;
  cursor: pointer;

  @media ${(props) => props.theme.MediaQueries.m.query} {
    font-size: 12.4px;
  }

  @media ${(props) => props.theme.MediaQueries.l.query} {
  }

  &:focus {
    outline: none;
    border-bottom: 2px solid #4198ff;
  }
`;

const CreateAccount = styled.button`
  background-color: #ffc267;
  border: none;
  color: #ffff;
  font-family: ${(props) => props.theme.Fonts.Poppins};
  font-size: 11.2px;
  font-weight: 600;
  width: 155px;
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

  @media ${(props) => props.theme.MediaQueries.m.query} {
    font-size: 14.4px;
    width: 190px;
    padding: 17px 17px;
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    margin-top: 20px;
    font-size: 11.2px;
    width: 150px;
    padding: 13px 13px;
  }
`;

const AlreadyAccount = styled.p`
  color: #626b70;
  font-family: ${(props) => props.theme.Fonts.Poppins};
  font-size: 11.2px;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    font-size: 12.8px;
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    font-size: 11.2px;
  }
`;

const SignIn = styled.a`
  margin-left: 2px;
  color: #4198ff;
  font-family: ${(props) => props.theme.Fonts.Poppins};
  font-size: 11.2px;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    font-size: 12.8px;
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    font-size: 11.2px;
  }
`;

const UserRegistration = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState({
    name: "",
    email: "",
    prn: "",
    branch: "",
    year: "",
    gender: "",
    dob: "",
  });

  const createUser = () => {
    const { name, email, prn, branch, year, gender, dob } = user;
    const validateEduId = (url) => {
      let pattern = /^[a-zA-Z0-9._%+-]+@gst\.sies\.edu\.in$/;
      return pattern.test(url);
    };

    const validateGstId = (url) => {
      let pattern = /^[a-zA-Z0-9._%+-]+@siesgst\.ac\.in$/;
      return pattern.test(url);
    };

    if (!name.trim()) {
      toast.warn("Please enter your name");
      return false;
    } else if (!validateEduId(email) && !validateGstId(email)) {
      toast.warn("Please enter gst or edu id");
      return false;
    } else if (!(prn.length === 8 || prn.length === 9)) {
      toast.warn("Please provide appropriate PRN");
      return false;
    } else if (!constant.branch.includes(branch)) {
      toast.warn("Please enter a valid branch");
      return false;
    } else if (!constant.year.includes(year)) {
      toast.warn("Please enter a valid year");
      return false;
    } else if (!constant.gender.includes(gender)) {
      toast.warn("Please select a gender");
      return false;
    } else if (!dob) {
      toast.warn("Please enter your date of birth");
      return false;
    }
    userRegister(user)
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

  return (
    <WhiteBg>
      <MainContainer>
        <ShadowDiv>
          <FlexDiv>
            <Photo src={RegisterBg} />
            <Form>
              <Heading>Welcome to Portal 2.0</Heading>
              <FormWrapper>
                <FlexDiv column margin>
                  <Label for="name">Name*</Label>
                  <Input
                    type="text"
                    id="name"
                    name="name"
                    placeholder="Enter your name"
                    onChange={(e) => {
                      setUser({ ...user, name: e.target.value.trim() });
                    }}
                  />
                </FlexDiv>
                <LargeFlexDiv>
                  <FlexDiv column margin width>
                    <Label for="email">Email*</Label>
                    <Input
                      type="text"
                      id="email"
                      name="email"
                      placeholder="Enter your email"
                      onChange={(e) => {
                        setUser({ ...user, email: e.target.value.toLowerCase().trim() });
                      }}
                    />
                  </FlexDiv>
                  <FlexDiv column margin width>
                    <Label for="prn">PRN*</Label>
                    <Input
                      type="text"
                      id="prn"
                      name="prn"
                      placeholder="Enter your PRN"
                      onChange={(e) => {
                        setUser({ ...user, prn: e.target.value.trim() });
                      }}
                    />
                  </FlexDiv>
                </LargeFlexDiv>
                <LargeFlexDiv>
                  <FlexDiv column margin width>
                    <Label for="prn">Branch*</Label>
                    <Dropdown
                      type="text"
                      id="prn"
                      name="prn"
                      value={user.branch}
                      onChange={(e) => {
                        setUser({ ...user, branch: e.target.value });
                      }}
                    >
                      <option disabled value="">
                        Enter your branch
                      </option>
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
                  <FlexDiv column margin width>
                    <Label for="year">Year*</Label>
                    <Dropdown
                      type="text"
                      id="year"
                      name="year"
                      value={user.year}
                      onChange={(e) => {
                        setUser({ ...user, year: e.target.value });
                      }}
                    >
                      <option disabled value="">
                        Enter your year
                      </option>
                      <option value="FE">FE</option>
                      <option value="SE">SE</option>
                      <option value="TE">TE</option>
                      <option value="BE">BE</option>
                    </Dropdown>
                  </FlexDiv>
                </LargeFlexDiv>
                <LargeFlexDiv>
                  <FlexDiv column margin width>
                    <Label for="gender">Gender*</Label>
                    <Dropdown
                      type="text"
                      id="gender"
                      name="gender"
                      value={user.gender}
                      onChange={(e) => {
                        setUser({ ...user, gender: e.target.value });
                      }}
                    >
                      <option disabled value="">
                        Enter your gender
                      </option>
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Others">Others</option>
                    </Dropdown>
                  </FlexDiv>
                  <FlexDiv column margin width>
                    <Label for="dob">DOB*</Label>
                    <Input
                      type="date"
                      id="dob"
                      name="dob"
                      placeholder="Enter DOB"
                      onChange={(e) => {
                        setUser({ ...user, dob: new Date(e.target.value) });
                      }}
                    />
                  </FlexDiv>
                </LargeFlexDiv>
                <CenterFlexDiv>
                  <CreateAccount
                    onClick={(e) => {
                      e.preventDefault();
                      createUser();
                    }}
                  >
                    CREATE ACCOUNT
                  </CreateAccount>
                  <FlexDiv row center>
                    <AlreadyAccount>Already have an account?</AlreadyAccount>
                    <SignIn href={ROUTES.LANDINGPAGE}>Sign In</SignIn>
                  </FlexDiv>
                </CenterFlexDiv>
              </FormWrapper>
            </Form>
          </FlexDiv>
        </ShadowDiv>
      </MainContainer>
    </WhiteBg>
  );
};

export default UserRegistration;
