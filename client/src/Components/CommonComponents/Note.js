import React from "react";
import styled from "styled-components";

const Note = () => {
  const NoteDiv = styled.ul`
    color: ${(props) => props.theme.Colors.HeaderText};
    font-family: ${(props) => props.theme.Fonts.Quicksand};
    font-weight: 600;
    padding: 0 0 0 15px;
    margin: 20px 0 0 0;
    font-size: 11.2px;
    @media ${(props) => props.theme.MediaQueries.l.query} {
      font-size: 12.8px;
    }
  `;
  const NotePoint = styled.li`
    list-style-type: disc;
  `;
  return (
    <NoteDiv>
      Note:
      <NotePoint> Image size should be less than 1MB.</NotePoint>
      <NotePoint> Image format should be of jpg, jpeg or png only.</NotePoint>
    </NoteDiv>
  );
};

export default Note;
