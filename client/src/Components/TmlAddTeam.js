import React, { useEffect, useState } from "react";
import styled from "styled-components";
import { Form, Formlabel, FormData } from "./CommonComponents/Forms";
import { toast } from "react-toastify";
import { useParams } from "react-router-dom";
import TmlGstianPopUp from "./TmlGstianPopUp";
import { gstianRegistration, groupRegistration } from "../Services/fest";
import Delete from "../Images/Deleteq.svg";
import Addq from "../Images/Addquestion.svg";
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
  background: ${(props) => props.theme.Colors.PageBg};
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
  margin: ${(props) => (props.margin ? "0 30px 16px 0" : "0")};
  grid-gap: ${(props) => (props.center ? "10px" : "0")};
  margin: 1rem;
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
  background: #ff9f0f;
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
  background: ${(props) => (props.nonGstian ? "#4198FF14" : "#4198ff")};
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
`;

const Formlabelheading = styled.div`
  cursor: ${(props) => (props.pointer ? "pointer" : "none")};
  color: ${(props) => props.theme.Colors.LabelText};
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  font-weight: 600;
  font-size: 14.4px;
  margin-left: 2rem;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    font-size: 16.4px;
  }
  &.delete {
    color: #ff5d61;
  }
  &.add {
    color: ${(props) => props.theme.Colors.LabelText};
  }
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

const TeamDiv = styled.div`
  overflow: auto;
  overflow-x: hidden;
  max-height: 500px;
`;

const PopupHeading = styled.h1`
  font-size: 1.4em;
  color: white;
`;

const AddMember = ({
  setTrigger,
  setRender,
  render,
  showModal,
  slugs,
  setShow,
  eventName,
  register,
  setShowModal,
}) => {
  //   const { slug } = useParams();
  const [toggleState, setToggleState] = useState(1);
  // const [slug, setSlug] = useState("");
  // const [show, setShow] = useState(false);
  const [toggle, setToggle] = useState(false);
  // const [eventName, setEventName] = useState("");
  // const [list, setList] = useState({
  //   email: "",
  //   rank: "",
  //   name: "",
  //   displayPosition: "",
  //   isGstian: false,
  // });

  // function toggle(value) {
  //   setToggleState(value)
  // }
  const [member, setMember] = useState([
      {
        user: {
          email: "",
        },
      },
      {
        user: {
          email: "",
        },
      },
  ]);

  // let memberJson = {
  //   members : [
  //     member
  //   ]
  // } 
  const addMember = () => {
    setMember([
      ...member,
      {
        user: {
          email: "",
        },
      },
    ]);
  };

  const DeleteMember = (i) => {
    let organisers = [...member];
    organisers.splice(i, 1);
    setMember(organisers);
  };

  const handleMember = (name, i) => (event) => {
    let value = event.target.value;
    let newMember = [...member];
    if (name === "email") {
      newMember[i].user[name] = value;
      setMember(newMember);
    }
    newMember[i][name] = value;
    setMember(newMember);
  };

  // let form = new formData();
  // form.set("members",JSON.stringify(member));
  // console.log(form);
  // const handleChange = (name) => (e) => {
  //   setList({ ...list, [name]: e.target.value.trim() });
  // };

  // const addWinners = () => {
  //   if (list.isGstian) {
  //     if (!list.email.trim()) {
  //       toast.warn("Please provide the winner email");
  //       return false;
  //     }
  //   } else {
  //     if (list.name === "") {
  //       toast.warn("Please provide the winner name");
  //       return false;
  //     }
  //   }

  //   if (list.rank === "") {
  //     toast.warn("Please provide the winner rank");
  //     return false;
  //   } else if (list.displayPosition === "") {
  //     toast.warn("Please provide the winner display Position");
  //     return false;
  //   }

  //   addWinner(list, slug)
  //     .then((data) => {
  //       toast.success(data.data.message);
  //       setTrigger(false);
  //       setRender(() => !render);
  //     })
  //     .catch((err) => {
  //       toast.warn(err.response.data.message);
  //     });
  // };
  const groupReg = () => {
    groupRegistration(member, slugs)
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

  const Registration = () => {
    gstianRegistration(slugs)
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
            <Wrapper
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
                <Formlabel>or</Formlabel>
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
            </Wrapper>
            <Wrapper
              className={toggleState === 2 ? "active-content" : "content"}
            >
              <TmlGstianPopUp
                showModal={showModal}
                setShowModal={setShowModal}
                register={Registration}
                slug={slugs}
                setToggleState={setToggleState}
                setShow={setShow}
              />
              {/* <Form>
                <span>
                  <Formlabel>Email</Formlabel>
                  <FormData onChange={handleChange("email")} />
                </span>
              </Form>
              <Form>
                <FlexDiv center>
                  <span>
                    <Formlabel>Rank</Formlabel>
                    <FormData onChange={handleChange("rank")} />
                  </span>
                  <span>
                    <Formlabel>Card Position</Formlabel>
                    <FormData
                      onChange={handleChange("displayPosition")}
                      type="number"
                      min="1"
                    />
                  </span>
                </FlexDiv>
              </Form>
              <FlexDiv margin>
                <CancelButton
                  onClick={() => {
                    setShowModal(false);
                  }}
                >
                  Cancel
                </CancelButton>
                <AddButton
                  onClick={() => {
                    register();
                  }}
                >
                  Add
                </AddButton>
              </FlexDiv> */}
            </Wrapper>
            <Wrapper
              className={toggleState === 3 ? "active-content" : "content"}
            >
              <TeamDiv>
                <Heading>Team Registration</Heading>
                <Line />
                {member.map((event, i) => {
                  if (i === 0) {
                    return (
                      <>
                        <Form>
                          {/* <span>
                    <Formlabel>Name *</Formlabel>
                    <FormData onChange={handleChange("name")} />
                  </span> */}
                          <span>
                            <Formlabel>Team Leader Email *</Formlabel>
                            <FormData
                              placeholder="Enter member email"
                              onChange={handleMember("email", 0)}
                            />
                          </span>
                        </Form>
                        <Formlabelheading>Members</Formlabelheading>
                        <Line />
                      </>
                    );
                  } else {
                    return (
                      <div key={i + 1}>
                        <Form>
                          {/* <span>
                          <Formlabel>Member Name *</Formlabel>
                          <FormData
                            placeholder="Enter member name"
                            //   date
                            //   required
                            value={event.Mname}
                            onChange={handleOrganiser("name", i)}
                          />
                        </span> */}
                          <span>
                            <Formlabel>Member {i} Email *</Formlabel>
                            <FormData
                              placeholder="Enter member email"
                              value={event.user.email}
                              onChange={handleMember("email", i)}
                            />
                          </span>
                        </Form>
                        <AddDiv>
                          <Option
                            onClick={() => {
                              DeleteMember(i);
                            }}
                          >
                            <Formlabel pointer>Delete Member</Formlabel>
                            <Featureimg src={Delete} />
                          </Option>
                        </AddDiv>
                      </div>
                    );
                  }
                })}
                <AddDiv>
                  <Option
                    onClick={() => {
                      addMember();
                    }}
                  >
                    <Formlabel pointer>Add Member</Formlabel>
                    <Featureimg src={Addq} />
                  </Option>
                </AddDiv>
                <FlexDiv margin>
                  <CancelButton
                    onClick={() => {
                      setShowModal(false);
                      setToggleState(1);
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