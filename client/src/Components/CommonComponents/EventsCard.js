import React, { useState } from "react";
import styled from "styled-components";
import ImagePopup from "./ImagePopup";
import * as ROUTES from "../../Constants/routes";
import { useNavigate , useLocation } from "react-router-dom";

const ContainerWrap = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 34px 20px 25px 20px;
`;

const CardContainer = styled.div`
  cursor: pointer;
  background: ${(props) => props.theme.Colors.NavbarSideNavBg};
  box-shadow: 0px 0px 100px rgba(0, 0, 0, 0.06),
    0px 17.1113px 34.9987px rgba(0, 0, 0, 0.0279534),
    0px 9.4682px 3.4133px rgba(0, 0, 0, 0.00917414);
  border-radius: 20px;
  padding-top: 152px;
  width: 160px;
  height: 195px;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    width: 230px;
    height: 280px;
    padding-top: 224px;
    border-radius: 36.8px;
  }
`;

const ImageDiv = styled.div`
  position: absolute;
  width: 180px;
  height: 180px;
  top: -33px;

  @media ${(props) => props.theme.MediaQueries.m.query} {
    width: 250px;
    height: 250px;
  }
`;

const ImageContainer = styled.img`
  cursor: pointer;
  z-index: 1;
  width: 180px;
  height: 180px;
  border-radius: 25px;
  object-fit: cover;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    width: 250px;
    height: 250px;
    border-radius: 36.8px;
  }
`;

const CardTitle = styled.div`
  font-family: ${(props) => props.theme.Fonts.Poppins};
  font-weight: bold;
  font-size: 14px;
  color: ${(props) => props.theme.Colors.HeaderText};
  padding: 0 16px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    font-weight: 600;
    font-size: 16px;
    padding: 0 27.2px;
  }
`;

const CardBody = styled.p`
  font-family: ${(props) => props.theme.Fonts.Inter};
  font-weight: 500;
  font-size: 10px;
  padding: 0 15px 12px;
  color: ${(props) => props.theme.Colors.LabelText};
  margin-top: 3px;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    font-weight: 400;
    font-size: 12px;
    padding: 0 28px 12px;
  }
`;

const EventsCard = ({ image, title, body, slug, fest }) => {
  let navigate = useNavigate();
  let location = useLocation()
  const [model, setModel] = useState(false);
  return (
    <>
      {model && <ImagePopup setModel={setModel} Image={image} />}
      <ContainerWrap>
        <ImageDiv>
          <ImageContainer
            onClick={() => {
              setModel(true);
            }}
            src={image}
            alt=""
          />
        </ImageDiv>

        <CardContainer >
          <CardTitle 
            onClick={() => {
              if (fest !== "TML")
                navigate(`../events/${slug}`, { replace: false });
              else navigate(`../tml/${slug}`, { replace: false });
            }}
          >
            {title}
          </CardTitle>
          <CardBody
            onClick={() => {
              if (fest !== "TML")
                navigate(`../events/${slug}`, { replace: false });
              else navigate(`../tml/${slug}`, { replace: false });
            }}
          >
            {new Date(body).toDateString()}
          </CardBody>
        </CardContainer>
      </ContainerWrap>
    </>
  );
};

export default EventsCard;
