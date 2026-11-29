import styled from "styled-components";
import dropdown from "../../Images/Down-arrow.svg";

export const Title = styled.h1`
  color: ${(props) => props.theme.Colors.HeaderText};
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  font-size: 26px;
  font-weight: 600;
  margin: 16px 0;
  text-align: center;
  padding: 15px 0;
  @media ${(props) => props.theme.MediaQueries.l.query} {
    font-size: 32px;
  padding: 30px 0;
  }
`;
export const Form = styled.div`
  width: 90%;
  margin: 0 auto;
  @media ${(props) => props.theme.MediaQueries.l.query} {
    max-width: 900px;
  }
`;

export const Formlabel = styled.label`
  cursor:  ${(props) => (props.pointer ? "pointer" : "none")};
  color: ${(props) => props.theme.Colors.LabelText};                       // declare link in dark and light mode 
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  font-weight: 600;
  font-size: 14.4px;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    font-size: 16.4px;
  }
  &.delete {
    color: #ff5d61;
  }
  &.add{
    color: ${(props) => props.theme.Colors.HeaderText};
  }
`;

export const FormInput = styled.textarea`
  width: 100%;
  height: 100px;
  resize: vertical;
  border: 0.7px solid ${(props) => props.theme.Colors.PlaceholderBorder};
  font-family: ${(props) => props.theme.Fonts.Inter};
  box-sizing: border-box;
  border-radius: 10px;
  font-size: 14px;
  padding: 8px;
  color: ${(props) => props.theme.Colors.PlaceholderText};
  background-color: ${(props) => props.theme.Colors.PlaceholderBg};
  //for diwali
  ::placeholder {
    color: ${(props) => props.theme.Colors.LabelText};
  }
  margin: ${(props) => (props.mt ? "7px 0" : "0")};
  &:focus {
    outline: none;
  }
  flex-shrink: 0;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    margin-right: 22px;
  }
`;

export const FormData = styled.input`
  /* display: ${(props) => (props.hidden ? "none" : "inline")} */
  width: 100%;
  height: 45px;
  margin: 7px 0 20px 0;
  border: 0.7px solid ${(props) => props.theme.Colors.PlaceholderBorder};
  font-family: ${(props) => props.theme.Fonts.Inter};
  box-sizing: border-box;
  border-radius: 10px;
  font-size: 12.8px;
  padding-left: 10px;
  color: ${(props) => props.theme.Colors.PlaceholderText};
  background-color: ${(props) => props.theme.Colors.PlaceholderBg};
  &:focus {
    outline: none;
    color: ${(props) => props.theme.Colors.PlaceholderText};
    border: 1px solid ${(props) => props.theme.Colors.PlaceholderBorder};
  }
  :: placeholder {
    color: ${(props) => props.theme.Colors.PlaceholderText};
  }
  flex-shrink: 0;
  @media ${(props) => props.theme.MediaQueries.s.query} {
    width: ${(props) => (props.date ? "95%" : "100%")};
  }
`;

export const FormSelect = styled.select`
  width: 100%;
  cursor: pointer;
  height: 40px;
  border: 0.7px solid ${(props) => props.theme.Colors.PlaceholderBorder};
  box-sizing: border-box;
  border-radius: 10px;
  font-size:14.4px;
  padding-left: 10px;
  margin: 7px 10px 20px 0;
  appearance: none;
  background: url(${dropdown}) no-repeat right 15px center;
  outline: none;
  color: ${(props) => props.theme.Colors.PlaceholderText};
  background-color: ${(props) => props.theme.Colors.PlaceholderBg};
  &:focus {
    outline: none;
  }
  font-family: ${(props) => props.theme.Fonts.Inter};
  padding-left: 10px;
  color: ${(props) => props.theme.Colors.PlaceholderText};
  background-color: ${(props) => props.theme.Colors.PlaceholderBg};
  flex-shrink: 0;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    margin-right: 22px;
  }
  &:focus {
    color: ${(props) => props.theme.Colors.PlaceholderText};
    border: 1px solid ${(props) => props.theme.Colors.PlaceholderBorder};
    outline: none;
  }
  &:valid {
    color: ${(props) => props.theme.Colors.PlaceholderText};
  }
`;
