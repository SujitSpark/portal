import React, { useState } from "react";
import styled from "styled-components";
import { updateTeamMember } from "../Services/team";
import { toast } from "react-toastify";
import { useParams } from "react-router-dom";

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
  justify-content: center;
  @media ${(props) => props.theme.MediaQueries.s.query} {
    justify-content: flex-end;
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
  }
`;

const UpdateButton = styled.button`
  cursor: pointer;
  font-family: ${(props) => props.theme.Fonts.Inter};
  font-size: 12.8px;
  background: #ff9f0f;
  color: #fff;
  border: none;
  border-radius: 8px;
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
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
`;

const UpdateMember = ({ setTrigger, setRender, render, member }) => {
  const { slug } = useParams();
  const [list, setList] = useState(member);

  const handleChange = (name) => (e) => {
    setList({ ...list, [name]: e.target.value });
  };

  const updateMember = () => {
    if (!list.position.trim()) {
      toast.warn("Enter member's role");
      return null;
    }
    if (!list.displayPosition || list.displayPosition < 1) {
      toast.warn("Enter member's display position");
      return null;
    }
    updateTeamMember(list, slug)
      .then(() => {
        toast.success("Team Member Updated Successfully");
        setRender(() => !render);
        setTrigger(false);
      })
      .catch((err) => {
        toast.warn(err.response.data.message);
      });
  };

  return (
    <Modal>
      <PopupDiv>
        <Heading>Update Member</Heading>
        <Form>
          <Label>Role</Label>
          <Input
            onChange={handleChange("position")}
            value={list.position}
            placeholder="Enter member's role"
          />

          <Label>Card Position</Label>
          <Input
            type="number"
            onChange={handleChange("displayPosition")}
            value={list.displayPosition}
            min="1"
            placeholder="Enter member's displayPosition"
          />
        </Form>

        <FlexDiv>
          <CancelButton
            onClick={() => {
              setTrigger(false);
            }}
          >
            Cancel
          </CancelButton>
          <UpdateButton
            onClick={() => {
              updateMember();
            }}
          >
            Update
          </UpdateButton>
        </FlexDiv>
      </PopupDiv>
    </Modal>
  );
};

export default UpdateMember;
