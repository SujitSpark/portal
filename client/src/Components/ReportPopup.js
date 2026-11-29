import React, { useCallback, useState } from "react";
import styled from "styled-components";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { Formlabel, FormData, FormInput } from "./CommonComponents/Forms";
import { rejectReport } from "../Services/reports";
import { eachEvent } from "../Services/event"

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
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  color: ${(props) => props.theme.Colors.HeaderText};
  font-size: 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 20px;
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

const RejectButton = styled.button`
  cursor: pointer;
  font-family: ${(props) => props.theme.Fonts.Inter};
  font-size: 12.8px;
  background: #ff5d61;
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

const SubDiv = styled.div``;

const Info = styled.p`
  font-family: ${(props) => props.theme.Fonts.Inter};
  box-sizing: border-box;
  border-radius: 10px;
  font-size: 12px;
  margin: 5px 0 25px 0;
  color: ${(props) => props.theme.Colors.HeaderText};
  background-color: transparent;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    margin-right: 22px;
    margin-bottom: 25px;
    font-size: 14px;
  }
`;

const Icon = styled.button`
  cursor: pointer;
  border: 0.7px solid ${(props) => props.theme.Colors.PlaceholderBorder};
  position: relative;
  top: -45px;
  right: -35px;
  border-radius: 40px;
  padding: 0;
  background-color: transparent;
  display: flex;
  align-items: center;
  & box-icon {
    width: 20px;
    height: 20px;
    margin: 10px;
    fill: ${(props) => props.theme.Colors.BodyText} !important;
    background-color: ${(props) => (props.primary ? "#5DADEC" : "transparent")};
    @media ${(props) => props.theme.MediaQueries.m.query} {
      width: 24px !important;
      height: 24px !important;
      top: -35px;
      right: -48px;
    }
  }
`;

const EditLink = styled.a`
  text-decoration: underline;
  cursor: pointer;
  color: ${(props) => props.theme.Colors.LabelText};
  margin-left: 4px;
  font-size: 13px;
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  @media ${(props) => props.theme.MediaQueries.m.query} {
    font-size: 16px;
  }
`;

const SubLabel = styled.p`
  font-size: 1px;
  color: ${(props) => props.theme.Colors.BodyText};
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  font-weight: 600;
  padding: 0 0 20px 0;
  margin: 0 0 30px 0;
  border-bottom: 1px solid ${(props) => props.theme.Colors.PlaceholderBorder};
  @media ${(props) => props.theme.MediaQueries.m.query} {
    font-size: 16px;
  }
`;

const ReportPopup = ({
  showModal,
  setShowModal,
  eventName,
  id,
  showTeam,
  rejectedBy,
  reason,
  slug,
  createdBy,
  fest,
  toggle,
  setToggle,
  setToggleState
}) => {
  let navigate = useNavigate();
  const [details, setDetails] = useState({
    reason: ""
  });

  const reject = (id) => {
    rejectReport(id, details)
      .then((result) => {
        setDetails({
          reason: ""
        })
        toast.success(result.data.message);
      })
      .catch((err) => {
        toast.warn(err.response.data.message);
      });
  };

  return (
    <>
      {showModal ? (
        <Modal>
          <PopupDiv>
            <Heading>{eventName}
              {showTeam && (
                <Icon
                  onClick={() => {
                    setShowModal(false);
                  }}
                >
                  <box-icon name="x"></box-icon>
                </Icon>
              )}
            </Heading>
            {!showTeam && (
              <SubLabel>
                {createdBy} ({fest})
              </SubLabel>
            )}
            <Form>
              <SubDiv>
                {showTeam && (
                  <>
                    <Formlabel>Rejected By</Formlabel>
                    <Info>{rejectedBy}</Info>
                  </>
                )}
              </SubDiv>
              <SubDiv>
                <Formlabel>Reason of Rejection</Formlabel>
                {!showTeam && (
                  <FormInput mt
                    placeholder="Enter Reason eg. not in proper format"
                    onChange={(e) => {
                      setDetails({ ...details, reason: e.target.value });
                    }}
                  />
                )}
                {showTeam && (
                  <Info>{reason}</Info>
                )}
              </SubDiv>
            </Form>

            <FlexDiv margin>
              {!showTeam ? (
                <>
                  <CancelButton
                    onClick={() => {
                      setShowModal(false);
                    }}>
                    Cancel
                  </CancelButton>
                  <RejectButton
                    onClick={() => {
                      reject(id);
                      setShowModal(false);
                      setToggle(true);
                      setToggleState(3);
                    }}>
                    Reject
                  </RejectButton>
                </>
              ) : null}
            </FlexDiv>
            {showTeam && (
              <Info light>
                To submit a new report, please update your report link.
                <EditLink
                  onClick={() =>
                    navigate(`../events/update/${slug}`, { replace: false })
                  }>Click here to edit.</EditLink>
              </Info>
            )}
          </PopupDiv>
        </Modal>
      ) : null}
    </>
  );
};

export default ReportPopup;
