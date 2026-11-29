import React, { useState } from "react";
import styled from "styled-components";
import { addWinner } from "../Services/event";
import { Form, Formlabel, FormData } from "./CommonComponents/Forms";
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

const AddWinner = ({ setTrigger, setRender, render }) => {
  const { slug } = useParams();
  const [toggleState, setToggleState] = useState(1);
  const [list, setList] = useState({
    email: "",
    rank: "",
    name: "",
    displayPosition: "",
    isGstian: false,
  });

  const handleChange = (name) => (e) => {
    setList({ ...list, [name]: e.target.value.trim() });
  };

  const addWinners = () => {
    if (list.isGstian) {
      if (!list.email.trim()) {
        toast.warn("Please provide the winner email");
        return false;
      }
    } else {
      if (list.name === "") {
        toast.warn("Please provide the winner name");
        return false;
      }
    }

    if (list.rank === "") {
      toast.warn("Please provide the winner rank");
      return false;
    } else if (list.displayPosition === "") {
      toast.warn("Please provide the winner display Position");
      return false;
    }

    addWinner(list, slug)
      .then((data) => {
        toast.success(data.data.message);
        setTrigger(false);
        setRender(() => !render);
      })
      .catch((err) => {
        toast.warn(err.response.data.message);
      });
  };

  return (
    <Modal>
      <PopupDiv>
        <Heading>Add Winner</Heading>
        <Line />
        <Wrapper className={toggleState === 1 ? "active-content" : "content"}>
          <WrapperDiv>
            <GstianButton
              onClick={() => {
                setToggleState(2);
                setList({ ...list, isGstian: true });
              }}
            >
              Add Gstian Winner
            </GstianButton>
            <Formlabel>or</Formlabel>
            <GstianButton
              nonGstian
              onClick={() => {
                setToggleState(3);
                setList({ ...list, isGstian: false });
              }}
            >
              Add Non-gstian Winner
            </GstianButton>
          </WrapperDiv>
        </Wrapper>
        <Wrapper className={toggleState === 2 ? "active-content" : "content"}>
          <Form>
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
                <FormData onChange={handleChange("displayPosition")} type="number" min="1"/>
              </span>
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
                addWinners();
              }}
            >
              Add
            </AddButton>
          </FlexDiv>
        </Wrapper>
        <Wrapper className={toggleState === 3 ? "active-content" : "content"}>
          <Form>
            <span>
              <Formlabel>Name</Formlabel>
              <FormData onChange={handleChange("name")} />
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
                <FormData onChange={handleChange("displayPosition")} />
              </span>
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
                setTrigger(false);
                addWinners();
              }}
            >
              Add
            </AddButton>
          </FlexDiv>
        </Wrapper>
      </PopupDiv>
    </Modal>
  );
};

export default AddWinner;
