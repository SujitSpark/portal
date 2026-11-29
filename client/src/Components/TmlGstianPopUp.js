import React, { useState, useEffect } from "react";
import styled from "styled-components";
import { useSelector } from "react-redux";
import Loader from "../Components/CommonComponents/Loader";
import { getStudent } from "../Services/student";
import Lottie from "react-lottie";
import warn from "../Images/warn.json";
import * as ROUTES from "../Constants/routes";

const Modal = styled.div`
  width: 100vw;
  height: 100vh;
  background-color: #00000094;
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  z-index: 11;
  @media ${(props) => props.theme.MediaQueries.l.query} {
    padding: 64px 0 0 52px;
  }
`;

const Container = styled.div`
  box-shadow: ${(props) => props.theme.Colors.Shadow};
  z-index: 10;
  position: fixed;
  width: 100%;
  max-width: 300px;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  padding: 15px;
  font-family: ${(props) => props.theme.Fonts.Inter};
  background: black;
  border: 0.7px solid #404040;
  border-radius: 20px;
  @media ${(props) => props.theme.MediaQueries.s.query} {
    max-width: 400px;
  }
  @media ${(props) => props.theme.MediaQueries.m.query} {
    max-width: 740px;
    padding: 30px;
  }
`;

const Heading = styled.h1`
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  font-size: 14px;
  color: white;
  font-size: ${(props) => (props.primary ? "18px" : "20px")};
  margin-top: ${(props) => (props.primary ? "32px" : "0")};
  display: flex;
  align-items: center;
  justify-content: space-between;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    font-size: 24px;
    font-size: ${(props) => (props.primary ? "18px" : "24px")};
  }
`;

const Label = styled.label`
// for diwali theme
  // color: #F9AA47;
  color: #5AFDF9;
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  font-weight: 600;
  padding: 10px 0 7px 0;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    padding: 20px 0 7px 0;
    padding: ${(props) => (props.primary ? "0 0 7px 0" : "20px 0 7px 0")};
  }
`;

const RedLabel = styled.span`
  margin-left: 4px;
  font-size: 13px;
  color: #009CD6;
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  font-weight: 600;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    font-size: 16px;
  }
`;

const SubLabel = styled.p`
  display: inline-block;
  font-size: 13px;
  color: #999999;
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  font-weight: 600;
  padding: 10px 0 30px 0;
  border-bottom: 1px solid #404040;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    font-size: 16px;
  }
`;

const Input = styled.input`
  height: 50px;
  border: 0.7px solid #404040;
  font-family: ${(props) => props.theme.Fonts.Inter};
  box-sizing: border-box;
  border-radius: 10px;
  font-size: 16px;
  padding-left: 10px;
  margin-bottom: 20px;
  color: white;
  background-color: transparent;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    margin-right: 22px;
  }
`;

const BtnGroup = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-around;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    justify-content: flex-end;
  }
`;

const Icon = styled.button`
  cursor: pointer;
  border: 0.7px solid #404040;
  border-radius: 40px;
  padding: 0;
  background-color: transparent;
  display: flex;
  align-items: center;
  & box-icon {
    width: 20px;
    height: 20px;
    margin: 10px;
    fill: #ababab !important;
    background-color: ${(props) => (props.primary ? "#1B1B1B" : "transparent")};
    @media ${(props) => props.theme.MediaQueries.m.query} {
      width: 24px !important;
      height: 24px !important;
    }
  }
`;

const Button = styled.button`
  cursor: pointer;
  border-radius: 10px;
  border: none;
  font-size: 18px;
  font-weight: 500;
  padding: 10px 30px;
  background-color: #F9AA47;
  // background-color: #009CD6;
  color: white;
`;

const ButtonLight = styled.button`
  cursor: pointer;
  border-radius: 10px;
  border: 0.7px solid #999999;
  font-size: 18px;
  font-weight: 500;
  padding: 10px 30px;
  background: none;
  color: #ffffff;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    margin-right: 30px;
  }
`;

const Form = styled.form`
  height: 200px;
  margin-bottom: 15px;
  overflow: auto;
  display: flex;
  flex-direction: column;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    height: auto;
  }
`;

const Info = styled.p`
  font-family: ${(props) => props.theme.Fonts.Inter};
  box-sizing: border-box;
  border-radius: 10px;
  font-size: 12px;
  margin: 5px 0 25px 0;
  color: white;
  background-color: transparent;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    margin-right: 22px;
    margin-bottom: 25px;
    font-size: 14px;
  }
`;

const FlexDiv = styled.div`
  display: flex;
  justify-content: ${(props) => (props.right ? "flex-end" : null)};
  flex-direction: ${(props) => (props.column ? "column" : "row")};
  @media ${(props) => props.theme.MediaQueries.m.query} {
    flex-direction: ${(props) => (props.row ? "row" : "column")};
  }
`;

const SubDiv = styled.div`
  width: 50%;
`;
const Div = styled.div`
  width: 200px;
  margin: 0 auto;
`;
const Span = styled.span`
  color: #f75e5e;
`;

const Note = styled.p`
  display: inline-block;
  font-size: 13px;
  color: #999999;
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  font-weight: 600;
  text-align: center;
  border-bottom: ${(props) => (props.border ? " 1px solid #404040" : null)};
  @media ${(props) => props.theme.MediaQueries.m.query} {
    font-size: 16px;
  }
  margin-top: 0;
  padding-bottom: 20px;
`;

const EditLink = styled.a`
  text-decoration: underline;
  cursor: pointer;
  // for diwali theme
  // color: #F9AA47;
  color: #5AFDF9;
  margin-left: 4px;
  font-size: 13px;
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  font-weight: 600;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    font-size: 16px;
  }
`;

const TmlGstianPopUp = ({ showModal, setShowModal, register, eventName }) => {
  const loaderOptions = {
    loop: false,
    autoplay: true,
    animationData: warn,
    rendererSettings: {
      preserveAspectRatio: "xMidYMid slice",
    },
  };
  const user = useSelector((state) => state.user);
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState({
    createdBy: {
      name: "",
      email: "",
    },
    branch: "",
    year: "",
    prn: "",
    contactNumber: "",
  });

  useEffect(() => {
    setLoading(true);
    getStudent(user.slug)
      .then((result) => {
        setResponse(result.data.data);
        setLoading(false);
      })
      .catch((err) => {
        setLoading(false);
      });
  }, []);

  return (
    <>
      {showModal ? (
        <Modal>
          {loading && <Loader />}
          <Container showModal={showModal}>
            {user.isLoggedIn && (
              <>
                <Heading>Confirm Details</Heading>
                <SubLabel>
                  Following details will be auto-generated from your profile
                  while registering for this event. If facing any issue contact
                  <EditLink href="mailto:council_tech@siesgst.ac.in">council_tech@siesgst.ac.in</EditLink>
                  <br></br><br></br>
                  For Team Events, only one of the team member should register on the portal.
                  <br></br><br></br>
                  Note: To update any of the details, please edit your
                  profile. <EditLink href={ROUTES.EDITPROFILE}>Click here to edit.</EditLink>
                </SubLabel>
                <Form>
                  <FlexDiv column row>
                    <SubDiv>
                      <Label>FULL NAME</Label>
                      <Info>{response.createdBy.name}</Info>
                      <Label>Email</Label>
                      <Info>{response.createdBy.email}</Info>
                      <Label>PHONE</Label>
                      <Info>
                        {response.contactNumber ? response.contactNumber : "-"}
                      </Info>
                    </SubDiv>
                    <FlexDiv column>
                      <FlexDiv row>
                        <SubDiv>
                          <Label>YEAR</Label>
                          <Info>{response.year}</Info>
                        </SubDiv>
                        <SubDiv>
                          <Label>BRANCH</Label>
                          <Info>{response.branch}</Info>
                        </SubDiv>
                      </FlexDiv>
                      <Label primary>PRN</Label>
                      <Info>{response.prn}</Info>
                    </FlexDiv>
                  </FlexDiv>
                </Form>
                <BtnGroup>
                  <ButtonLight
                    onClick={() => {
                      setShowModal(false);
                    }}
                  >
                    Cancel
                  </ButtonLight>
                  <Button
                    onClick={() => {
                      register();
                    }}
                  >
                    Confirm
                  </Button>
                </BtnGroup>
              </>
            )}
            {!user.isLoggedIn && (
              <>
                <FlexDiv row right>
                  <Icon onClick={() => setShowModal(false)}>
                    <box-icon name="x"></box-icon>
                  </Icon>
                </FlexDiv>
                <Div>
                  <Lottie options={loaderOptions} />
                </Div>
                <Note border>Please Login to Register in Events</Note>
                <Note>
                  Note: If you are Non-Gstian, contact eventhead of 
                  <Span>{eventName}</Span>
                </Note>
              </>
            )}
          </Container>
        </Modal>
      ) : null}
    </>
  );
};

export default TmlGstianPopUp;