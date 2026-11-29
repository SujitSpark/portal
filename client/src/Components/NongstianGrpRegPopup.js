import React, { useEffect, useState } from "react";
import styled from "styled-components";
import { toast } from "react-toastify";
// import TmlGstianPopUp from "./TmlGstianPopUp";
import {
  gstianRegistration,
  nonGstianGroupRegistration,
} from "../Services/tml";
const formData = require("form-data");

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

const PopupDiv = styled.div`
  box-shadow: ${(props) => props.theme.Colors.Shadow};
  /* padding: 16px; */
  z-index: 10;
  position: fixed;
  width: 90%;
  max-width: 350px;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  font-family: ${(props) => props.theme.Fonts.Inter};
  background: ${(props) => props.theme.Colors.Black};
  border: 1px solid ${(props) => props.theme.Colors.PlaceholderBorder};
  border-radius: 8px;
  @media ${(props) => props.theme.MediaQueries.s.query} {
    max-width: 400px;
  }
  @media ${(props) => props.theme.MediaQueries.m.query} {
    max-width: 600px;
  }
`;

const FlexDiv = styled.div`
  display: flex;
  align-items: center;
  justify-content: ${(props) => (props.center ? "space-between" : "flex-end")};
  margin: ${(props) => (props.margin ? "20px 30px 16px 0" : "0")};
  grid-gap: ${(props) => (props.center ? "10px" : "0")};
`;
const Heading = styled.h1`
  margin: 16px 0 0 30px;
  color: ${(props) => props.theme.Colors.PopUpText};
  font-size: 16px;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    font-size: 19.2px;
  }
`;

const CancelButton = styled.button`
  cursor: pointer;
  font-family: ${(props) => props.theme.Fonts.Inter};
  font-size: 12.8px;
  border: none;
  background: none;
  padding: 8px 24px;
  color: ${(props) => props.theme.Colors.BodyText};
  @media ${(props) => props.theme.MediaQueries.m.query} {
    font-size: 16px;
  }
`;

const AddButton = styled.button`
  cursor: pointer;
  color: white;
  font-family: ${(props) => props.theme.Fonts.Inter};
  font-size: 12.8px;
  background: #009cd6;
  border: none;
  border-radius: 8px;
  padding: 8px 24px;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    font-size: 16px;
  }
`;

const Line = styled.hr`
  border: 0.01px solid ${(props) => props.theme.Colors.PlaceholderBorder};
  margin: 16px 0;
`;

const Wrapper = styled.div`
  width: 100%;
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

const WrapperDiv = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
`;

const GstianButton = styled.div`
  cursor: pointer;
  padding: ${(props) => (props.nonGstian ? "10px 50px" : "10px 70px")};
  border-radius: 15px;
  background: ${(props) =>
    props.nonGstian
      ? "#4198FF14"
      : "linear-gradient(91.69deg, #009CD6 0%, #25C4FF 79.22%)"};
  color: ${(props) => (props.nonGstian ? "#4198ff" : "#ffffff")};
  margin: 15px 0;
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  border: ${(props) => (props.nonGstian ? "1px solid #4198ff" : "none")};
`;

const AddDiv = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  margin-bottom: 16px;
  margin-right: 2rem;
  @media ${(props) => props.theme.MediaQueries.s.query} {
    justify-content: flex-end;
  }
`;

const Featureimg = styled.img`
  fill: #ffff;
  width: 15px;
  height: 15px;
  margin-left: 10px;
  cursor: pointer;
`;

const Option = styled.div`
  margin-left: 1rem;
  display: flex;
  align-items: center;
  cursor: pointer;
`;

const Labelheading = styled.div`
  cursor: ${(props) => (props.pointer ? "pointer" : "none")};
  color: #009cd6;
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  font-weight: 600;
  font-size: 14.4px;
  margin-left: 2rem;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    font-size: 16.4px;
  }
`;
const ButtonCircle = styled.button`
  cursor: pointer;
  border: 0.7px solid ${(props) => props.theme.Colors.PlaceholderBorder};
  width: max-content;
  border-radius: 40px;
  padding: 0;
  background-color: transparent;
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

const TeamDiv = styled.div`
  overflow: auto;
  overflow-x: hidden;
  max-height: 600px;
`;

const PopupHeading = styled.h1`
  font-size: 1.4em;
  color: white;
  margin: 10px;
  padding: 10px;
`;
const Form = styled.form`
  display: grid;
  /* flex-direction: column; */
  grid-template-columns: 2fr 2fr;
  width: 90%;
  margin: 0 auto;
  @media ${(props) => props.theme.MediaQueries.l.query} {
    max-width: 900px;
  }
`;

const Label = styled.label`
  cursor: ${(props) => (props.pointer ? "pointer" : "normal")};
  color: #009cd6;
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  font-weight: 400;
  font-size: 14px;
  padding: ${(props) => (props.pointer ? "0 8px 0 0" : "10px 0 7px 0px")};
  @media ${(props) => props.theme.MediaQueries.m.query} {
    padding: ${(props) => (props.pointer ? "0 8px 0 0" : "15px 0 7px 0px")};
  }
`;

const Input = styled.input`
  height: 40px;
  border: 0.7px solid #404040;
  font-family: ${(props) => props.theme.Fonts.Inter};
  box-sizing: border-box;
  border-radius: 10px;
  font-size: 14px;
  padding-left: 10px;
  margin-bottom: 20px;
  margin-top: 10px;
  width: 90%;
  color: white;
  background-color: transparent;
`;

const Icon = styled.button`
  cursor: pointer;
  border: 0.7px solid #404040;
  width: 40px;
  height: 40px;
  border-radius: 40px;
  padding: 0;
  background-color: transparent;
  display: flex;
  align-items: center;
  margin-right: 10px;
  margin-top: 10px;
  & box-icon {
    width: 20px;
    height: 20px;
    margin: 10px;
    fill: #ababab !important;
    background-color: ${(props) => (props.primary ? "#5DADEC" : "transparent")};
    @media ${(props) => props.theme.MediaQueries.m.query} {
      width: 24px !important;
      height: 24px !important;
    }
  }
`;

const FormDiv = styled.div``;
const AddMember = ({
  showModal,
  slug,
  setShow,
  eventName,
  register,
  setShowModal,
  numberOfParticipants,
  setToggle,
}) => {
  // const [toggleState, setToggleState] = useState(3);
  // const [slug, setSlug] = useState("");
  // const [show, setShow] = useState(false);
  // const [toggle, setToggle] = useState(false);

  const [members, setMember] = useState([
    {
      user: {
        name: "",
        email: "",
        contactNumber: "",
        college: "",
      },
    },
    {
      user: {
        name: "",
        email: "",
        contactNumber: "",
        college: "",
      },
    },
  ]);

  const addMember = () => {
    if (members.length < numberOfParticipants) {
      setMember([
        ...members,
        {
          user: {
            name: "",
            email: "",
            contactNumber: "",
            college: "",
          },
        },
      ]);
    } else {
      toast.error(`You can't add more than ${numberOfParticipants} members`);
    }
  };

  const DeleteMember = (i) => {
    let organisers = [...members];
    organisers.splice(i, 1);
    setMember(organisers);
  };

  const handleMember = (name, i) => (event) => {
    let value = event.target.value;
    let newMember = [...members];
    if (name === "name") {
      newMember[i].user[name] = value;
      setMember(newMember);
    } else if (name === "email") {
      newMember[i].user[name] = value;
      setMember(newMember);
    } else if (name === "contactNumber") {
      newMember[i].user[name] = value;
      setMember(newMember);
    } else if (name === "college") {
      newMember[i].user[name] = value;
      setMember(newMember);
    }
    newMember[i][name] = value;
    setMember(newMember);
  };

  const groupReg = () => {
    nonGstianGroupRegistration(members, slug)
      .then((result) => {
        if (result.data.success) {
          setShowModal(false);
          setShow(true);
          setToggle(true);
          toast.success(result.data.message);
        } else {
          toast.warn(result.data.message);
        }
      })
      .catch((err) => {
        toast.warn(err.response.data.message);
      });
  };

  return (
    <>
      {showModal ? (
        <Modal>
          <PopupDiv showModal={showModal}>
            {/* <Wrapper
              className={toggleState === 1 ? "active-content" : "content"}
            >
              <FlexDiv center>
                <PopupHeading>Participate As</PopupHeading>
                <ButtonCircle>
                  <box-icon
                    name="x"
                    onClick={() => {
                      setShowModal(false);
                    }}
                  ></box-icon>
                </ButtonCircle>
              </FlexDiv>
              <Line />
              <WrapperDiv>
                <GstianButton
                  onClick={() => {
                    setToggleState(2);
                    // setList({ ...list, isGstian: true });
                  }}
                >
                  Solo
                </GstianButton>
                <Label>or</Label>
                <GstianButton
                  nonGstian
                  onClick={() => {
                    setToggleState(3);
                    // setList({ ...list, isGstian: false });
                  }}
                >
                  Team
                </GstianButton>
              </WrapperDiv>
            </Wrapper> */}
            {/* <Wrapper
              className={toggleState === 2 ? "active-content" : "content"}
            >
              <TmlGstianPopUp
                showModal={showModal}
                setShowModal={setShowModal}
                register={Registration}
                // slug={slug}
                setToggleState={setToggleState}
              />
            </Wrapper> */}
            <Wrapper
              // className={toggleState === 3 ? "active-content" : "content"}
              className="active-content"
            >
              <TeamDiv>
              <FlexDiv center>
                  <Heading>NonGstian Team Registration</Heading>
                  <Icon
                    onClick={() => {
                      setShowModal(false);
                      // setToggleState(1);
                    }}
                  >
                    <box-icon name="x"></box-icon>
                  </Icon>
                </FlexDiv>
                <Line />
                {members.map((event, i) => {
                  if (i === 0) {
                    return (
                      <>
                        <Form>
                          <FormDiv>
                            <Label>Team Leader Name *</Label>
                            <Input
                              placeholder="Enter member's Name"
                              // value={event.user.name}
                              onChange={handleMember("name", i)}
                            />
                          </FormDiv>
                          <FormDiv>
                            <Label>Team Leader Email *</Label>
                            <Input
                              placeholder="Enter member's email"
                              // value={event.user.email}
                              onChange={handleMember("email", i)}
                            />
                          </FormDiv>
                          <FormDiv>
                            <Label>Team Leader Contact Number *</Label>
                            <Input
                              placeholder="Enter member's contact"
                              // value={event.user.contactNumber}
                              onChange={handleMember("contactNumber", i)}
                            />
                          </FormDiv>
                          <FormDiv>
                            <Label>Team Leader College Name *</Label>
                            <Input
                              placeholder="Enter member's College name'"
                              // value={event.user.college}
                              onChange={handleMember("college", i)}
                            />
                          </FormDiv>
                        </Form>
                        {/* <Labelheading>Members</Labelheading> */}
                        <Line />
                      </>
                    );
                  } else {
                    return (
                      <div key={i + 1}>
                        <Form>
                          <FormDiv>
                            <Label>Member {i} Name *</Label>
                            <Input
                              placeholder="Enter member's Name"
                              // value={event.user.name}
                              onChange={handleMember("name", i)}
                            />
                          </FormDiv>
                          <FormDiv>
                            <Label>Member {i} Email *</Label>
                            <Input
                              placeholder="Enter members email"
                              // value={event.user.email}
                              onChange={handleMember("email", i)}
                            />
                          </FormDiv>
                          <FormDiv>
                            <Label>Member {i} Contact Number *</Label>
                            <Input
                              placeholder="Enter member's contact'"
                              // value={event.user.contactNumber}
                              onChange={handleMember("contactNumber", i)}
                            />
                          </FormDiv>
                          <FormDiv>
                            <Label>Member {i} College Name *</Label>
                            <Input
                              placeholder="Enter member's College name'"
                              // value={event.user.college}
                              onChange={handleMember("college", i)}
                            />
                          </FormDiv>
                        </Form>
                        {i === 1 ? null : (
                          <AddDiv>
                            <Option
                              onClick={() => {
                                DeleteMember(i);
                              }}
                            >
                              <Label pointer>Delete Member</Label>
                              <box-icon
                                name="trash-alt"
                                type="solid"
                                color="#fe5d5d"
                              ></box-icon>
                            </Option>
                          </AddDiv>
                        )}
                      </div>
                    );
                  }
                })}
                {members.length < numberOfParticipants ? (
                  <AddDiv>
                    <Option
                      onClick={() => {
                        addMember();
                      }}
                    >
                      <Label pointer>Add Member</Label>
                      <box-icon name="plus" color="#ffffff"></box-icon>
                    </Option>
                  </AddDiv>
                ) : null}
                <FlexDiv margin>
                  <CancelButton
                    onClick={() => {
                      setShowModal(false);
                      // setToggleState(1);
                    }}
                  >
                    Cancel
                  </CancelButton>
                  <AddButton
                    onClick={() => {
                      groupReg();
                    }}
                  >
                    Add
                  </AddButton>
                </FlexDiv>
              </TeamDiv>
            </Wrapper>
          </PopupDiv>
        </Modal>
      ) : null}
    </>
  );
};

export default AddMember;
