import styled from "styled-components";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import * as ROUTES from "../Constants/routes";
import { getProfile } from "../Services/alumni";

const Wrapper = styled.div`
  overflow-x: auto;
  margin-bottom: 32px;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    /* padding-left: 10px; */
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    /* padding-left: 52px; */
  }
`;

const MainTable = styled.table`
  max-width: 900px;
  margin: 0 auto;
  border: 1px solid ${(props) => props.theme.Colors.PlaceholderBorder};
`;

const AlumniHeader = styled.th`
  color: ${(props) => props.theme.Colors.Blackwhite};
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  border-bottom: 1px solid ${(props) => props.theme.Colors.Blackwhite};
  text-align: ${(props) => (props.center ? "center" : "left")};
  /* width: 160px; */
  height: 48px;
  font-size: 14px;
  padding-left: ${(props) => (props.pad ? "15px" : "5px")};
  font-weight: 600;
  min-width: ${({ divwidth }) => {
    if (divwidth === "Name") return "264px";
    else if (divwidth === "Branch") return "138px";
    else if (divwidth === "Year") return "100px";
  }};

  &.all {
    display: none;
  }
`;

const AlumniData = styled.td`
  padding-left: ${(props) => (props.pad ? "15px" : "5px")};
  color: ${(props) => props.theme.Colors.LabelText};
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  height: 48px;
  font-size: 14px;
  font-weight: 600;
  overflow: hidden;
  text-overflow: ellipsis;
  text-align: ${(props) => (props.center ? "center" : "left")};
  max-width: 280px;
  cursor: pointer;
`;

const AlumniTable = ({alumni}) => {
  const navigate = useNavigate();
  return (
    <>
      <Wrapper>
        <MainTable>
          <tbody>
            <tr>
              <AlumniHeader divwidth="Name">Name</AlumniHeader>
              <AlumniHeader divwidth="Name">Email</AlumniHeader>
              <AlumniHeader divwidth="Branch">Branch</AlumniHeader>
              <AlumniHeader divwidth="Year">Year</AlumniHeader>
            </tr>
            {alumni.map((alumni, index) => (
              <tr key={index} 
              onClick={() =>
                  navigate(`${ROUTES.ALUMNIPROFILE.split(":")[0]}${alumni.slug}`)
              }>
                <AlumniData pad>{alumni.createdBy.name}</AlumniData>
                <AlumniData pad>{alumni.createdBy.email}</AlumniData>
                <AlumniData pad>{alumni.branch}</AlumniData>
                <AlumniData pad>{alumni.passOutYear}</AlumniData>
              </tr>
            ))}
          </tbody>
        </MainTable>
      </Wrapper >
    </>
  )
}

export default AlumniTable;