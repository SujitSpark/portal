import React, { useState } from "react";
import styled from "styled-components";
import { toast } from "react-toastify";
import { useParams } from "react-router-dom";
import { registerNonGstain } from "../Services/tml";
import { Formlabel, FormData } from "./CommonComponents/Forms";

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
  z-index: 10;
  position: fixed;
  width: 100%;
  max-width: 300px;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  padding: 30px;
  font-family: ${(props) => props.theme.Fonts.Inter};
  background: ${(props) => props.theme.Colors.PageBg};
  border: 1px solid ${(props) => props.theme.Colors.PlaceholderBorder};
  border-radius: 20px;
  @media ${(props) => props.theme.MediaQueries.s.query} {
    max-width: 500px;
  }
  @media ${(props) => props.theme.MediaQueries.m.query} {
    max-width: 600px;
  }
`;

const FlexDiv = styled.div`
  display: flex;
  align-items: center;
  flex-direction: ${(props) => (props.center ? "column" : "row")};
  justify-content: ${(props) => (props.center ? "space-between" : "flex-end")};
  margin: ${(props) => (props.margin ? "0 30px 16px 0" : "0")};
  grid-gap: ${(props) => (props.center ? "10px" : "0")};
  @media ${(props) => props.theme.MediaQueries.s.query} {
    flex-direction: row;
  }
`;

const Heading = styled.h1`
  margin-bottom: 30px;
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  color: ${(props) => props.theme.Colors.HeaderText};
  font-size: 20px;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    font-size: 24px;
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
    padding: 8px 30px;
  }
`;

const AddButton = styled.button`
  cursor: pointer;
  font-family: ${(props) => props.theme.Fonts.Inter};
  font-size: 12.8px;
  background: #ff9f0f;
  border: none;
  border-radius: 8px;
  color: #fff;
  padding: 8px 24px;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    font-size: 16px;
    padding: 8px 30px;
  }
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
`;

const SubDiv = styled.div`
  @media ${(props) => props.theme.MediaQueries.s.query} {
    width: 50%;
  }
`;

const TmlAddParticipant = ({
  showModal,
  setShowModal,
  slug,
  toggle,
  setToggle,
}) => {
  const [value, setValue] = useState(false);
  const [list, setList] = useState({
    email: "",
    contactNumber: "",
    name: "",
    college: "",
    slug: slug,
  });

  const handleChange = (field) => (e) => {
    setList({ ...list, [field]: e.target.value });
  };

  const addParticipant = () => {
    if (!list.name) {
      toast.warn("Please enter a name");
      return false;
    } else if (!list.college) {
      toast.warn("Please enter a college name");
      return false;
    } else if (!list.email) {
      toast.warn("Please enter an email");
      return false;
    } else if (!list.contactNumber || list.contactNumber.length !== 10) {
      toast.warn("Please enter a contact number");
      return false;
    }

    registerNonGstain(list)
      .then(() => {
        // setRender(() => !render);
        setShowModal(false);
        toast.success("Participant Added Successfully");
        setShowModal(!showModal);
        setToggle(!toggle);
      })
      .catch((err) => {
        toast.warn(err.response.data.message);
      });
  };

  return (
    <Modal>
      <PopupDiv>
        <Heading>Add Member</Heading>
        <Form>
          <FlexDiv center>
            <SubDiv>
              <Formlabel>Name</Formlabel>
              <FormData
                placeholder="Enter Name"
                onChange={handleChange("name")}
              />
            </SubDiv>
            
            <SubDiv>
              <Formlabel>College</Formlabel>
              <FormData
                placeholder="Enter College"
                onChange={handleChange("college")}
              />
            </SubDiv>
          </FlexDiv>
          <FlexDiv center>
            <SubDiv>
              <Formlabel>Email</Formlabel>
              <FormData
                placeholder="Enter Email"
                onChange={handleChange("email")}
              />
            </SubDiv>
            <SubDiv>
              <Formlabel>Contact Number</Formlabel>
              <FormData
                type="number"
                min="0"
                placeholder="Enter Contact Number"
                onChange={handleChange("contactNumber")}
              />
            </SubDiv>
          </FlexDiv>
        </Form>

        <FlexDiv margin>
          <CancelButton
            onClick={() => {
              // remove();
              setShowModal(!showModal);
            }}
          >
            Cancel
          </CancelButton>
          <AddButton
            onClick={() => {
              addParticipant(list);
            }}
          >
            Add
          </AddButton>
        </FlexDiv>
      </PopupDiv>
    </Modal>
  );
};

export default TmlAddParticipant;
