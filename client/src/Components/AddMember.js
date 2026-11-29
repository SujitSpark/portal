import React, { useState } from "react";
import styled from "styled-components";
import { toast } from "react-toastify";
import { useParams } from "react-router-dom";
import { addTeamMember } from "../Services/team";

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
  }
`;

const Label = styled.label`
  color: ${(props) => props.theme.Colors.LabelText};
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  font-weight: 600;
  padding: 10px 0 7px 0;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    padding: 20px 0 7px 0;
  }
`;

const Input = styled.input`
  height: 50px;
  border: 0.7px solid ${(props) => props.theme.Colors.PlaceholderBorder};
  font-family: ${(props) => props.theme.Fonts.Inter};
  box-sizing: border-box;
  border-radius: 10px;
  font-size: 16px;
  padding-left: 10px;
  margin-bottom: 20px;
  color: ${(props) => props.theme.Colors.PlaceholderText};
  background-color: ${(props) => props.theme.Colors.PlaceholderBg};
  width: ${(props) => (props.width ? "100%" : null)};
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
`;

const AddMember = ({ setTrigger, setRender, render, year }) => {
  const { slug } = useParams();
  const [list, setList] = useState({
    member: "",
    position: null,
    year,
    displayPosition: "",
  });

  const handleChange = (name) => (e) => {
    setList({ ...list, [name]: e.target.value });
  };

  const addMember = () => {
    const validateEduId = (url) => {
      let pattern = /^[a-zA-Z0-9._%+-]+@gst\.sies\.edu\.in$/;
      return pattern.test(url);
    };

    const validateGstId = (url) => {
      let pattern = /^[a-zA-Z0-9._%+-]+@siesgst\.ac\.in$/;
      return pattern.test(url);
    };
    if (!validateEduId(list.member) && !validateGstId(list.member)) {
      toast.warn("Enter member's gst or edu email id");
      return null;
    }
    if (!list.position.trim()) {
      toast.warn("Enter member's role");
      return null;
    }
    if (!list.displayPosition) {
      toast.warn("Enter member's display position");
      return null;
    }
    addTeamMember(list, slug)
      .then(() => {
        setRender(() => !render);
        setTrigger(false);
        toast.success("Team Member Added Successfully");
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
          <Label>Email</Label>
          <Input onChange={handleChange("member")} 
                placeholder="Enter member's email"/>
          <FlexDiv center>
            <div>
              <Label>Role</Label>
              <Input onChange={handleChange("position")} width 
                placeholder="Enter member's role"/>
            </div>
            <div>
              <Label>Card Position</Label>
              <Input
                onChange={handleChange("displayPosition")}
                width
                type="number"
                min="1"
                placeholder="Enter member's displayPosition"
              />
            </div>
          </FlexDiv>
        </Form>

        <FlexDiv margin>
          <CancelButton
            onClick={() => {
              setTrigger(false);
            }}
          >
            Cancel
          </CancelButton>
          <AddButton
            onClick={() => {
              addMember();
            }}
          >
            Add
          </AddButton>
        </FlexDiv>
      </PopupDiv>
    </Modal>
  );
};

export default AddMember;
