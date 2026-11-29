import React from "react";
import styled from "styled-components";
import { useNavigate } from "react-router-dom";

const CancelButton = styled.a`
  color: ${(props) => props.theme.Colors.LightGrey};
  border: 2px solid ${(props) => props.theme.Colors.LightGrey};
  border-radius: 20px;
  padding: 16px 38.4px;
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  font-weight: 700;
  font-size: 14px;
  margin-right: 16px;
  cursor: pointer;
`;
const CreateButton = styled.a`
  background-color: ${(props) => props.theme.Colors.YellowBtn};
  color: ${(props) => props.theme.Colors.White};
  border: 1px solid ${(props) => props.theme.Colors.YellowBtn};
  border-radius: 20px;
  padding: 16px 38.4px;
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  font-weight: 700;
  font-size: 14px;
  cursor: pointer;
  &:hover {
    background-color: ${(props) => props.theme.Colors.YellowBtnHover};
  }
`;

const FormButton = ({ create, type }) => {
  const navigate = useNavigate();
  return (
    <>
      <div>
        <CancelButton onClick={() => navigate(-1)}>Cancel</CancelButton>
        <CreateButton onClick={create}>{type}</CreateButton>
      </div>
    </>
  );
};

export default FormButton;
