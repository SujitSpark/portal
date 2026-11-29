import React, { useState, useEffect } from "react";
import styled from "styled-components";
import { Formlabel, FormInput } from "../Components/CommonComponents/Forms";
import { stationList } from "../Constants/constant";
import { getPendingApplication, updateApplication } from "../Services/railway";
import * as constant from "../Constants/constant";
import { toast } from "react-toastify";
import Loader from "../Components/CommonComponents/Loader";

const Modal = styled.div`
  width: 100vw;
  height: 100vh;
  background-color: #00000094;
  position: fixed;
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1;
  @media ${(props) => props.theme.MediaQueries.l.query} {
    padding: 64px 0 0 52px;
  }
`;

const Icon = styled.button`
  cursor: pointer;
  border: 0.7px solid ${(props) => props.theme.Colors.PlaceholderBorder};
  width: 40px;
  height: 40px;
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
    }
  }
`;
const LeftSection = styled.div`
  box-shadow: ${(props) => props.theme.Colors.Shadow};
  background: ${(props) => props.theme.Colors.NavbarSideNavBg};
  width: 100%;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  padding: 25px;
  border-radius: 19.2px;
  max-width: 310px;
  height: 600px;
  @media ${(props) => props.theme.MediaQueries.s.query} {
    max-width: 410px;
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    margin-top: 30px;
  }
`;

const HeaderText = styled.h1`
  color: ${(props) => props.theme.Colors.HeaderText};
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  font-weight: bold;
  font-size: 24px;
  margin-bottom: 22.4px;
`;

const FlexDiv = styled.div`
  display: flex;
  justify-content: ${(props) => (props.center ? "center" : "space-between")};
  flex-direction: ${(props) => (props.column ? "column" : "row")};
`;

const ApplyButton = styled.a`
  margin-top: 25px;
  background-color: ${(props) => props.theme.Colors.YellowBtn};
  color: ${(props) => props.theme.Colors.White};
  border: 1px solid ${(props) => props.theme.Colors.YellowBtn};
  border-radius: 40px;
  text-align: center;
  padding: 16px 32px;
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  font-weight: 700;
  font-size: 14px;
  cursor: pointer;
  &:hover {
    background-color: ${(props) => props.theme.Colors.YellowBtnHover};
  }
`;

export const Text = styled.p`
  color: ${(props) => props.theme.Colors.BlogAuthor};
  font-family: ${(props) => props.theme.Fonts.Poppins};
  font-weight: ${(props) => (props.large ? "600" : "400")};
  margin: ${(props) => (props.center ? "0" : "4.8px 0 24px 0")};
  font-size: ${(props) => (props.large ? "16.8px" : "12.8px")};
  text-align: ${(props) => (props.center ? "center" : "none")};
  @media ${(props) => props.theme.MediaQueries.l.query} {
    font-size: ${(props) => (props.large ? "20px" : "16px")};
  }
`;

export const SubText = styled.p`
  color: ${(props) => props.theme.Colors.LabelText};
  font-family: ${(props) => props.theme.Fonts.Poppins};
  font-weight: 600;
  margin: 0;
  font-size: 10.4px;
`;

const Dropdown = styled.select`
  border-top: none;
  border-left: none;
  border-right: none;
  margin: 7px 0 20px 0;
  font-family: ${(props) => props.theme.Fonts.Poppins};
  font-size: 14px;
  font-weight: 500;
  color: ${(props) => props.theme.Colors.HeaderText};
  background: ${(props) => props.theme.Colors.NavbarSideNavBg};
  width: 100%;
  border-bottom: 1px solid ${(props) => props.theme.Colors.HeaderText};
  cursor: pointer;

  @media ${(props) => props.theme.MediaQueries.l.query} {
    font-size: 16px;
  }

  &:focus {
    outline: none;
    border-bottom: 2px solid #4198ff;
  }
`;

const WidthDiv = styled.div`
  width: 47%;
`;
const RailwayUpdate = ({ showModel, setShowModel, setToggle }) => {
  const stations = (Line) => {
    if (stationList[Line]) return stationList[Line];
    else return [];
  };

  const [loading, setLoading] = useState(false);
  // const [application, setApplication] = useState({
  //   line: "",
  //   to: "",
  //   journeyClass: "",
  //   address: "",
  // });
  const [application, setApplication] = useState({
    line: "",
    from: "",
    journeyClass: "",
    address: "",
  });
  const handleChange = (name) => (event) => {
    setApplication({ ...application, [name]: event.target.value });
  };

  const update = () => {
    // if (!constant.line.includes(application.line)) {
    //   toast.warn("Please select the Railway line");
    //   return false;
    // } else if (!application.to) {
    //   toast.warn("Please select the start Destination");
    //   return false;
    // } else if (!application.journeyClass) {
    //   toast.warn("Please select a Class");
    //   return false;
    // } else if (!application.address.trim()) {
    //   toast.warn("Please enter the address");
    //   return false;
    // }
    if (!constant.line.includes(application.line)) {
      toast.warn("Please select the Railway line");
      return false;
    } else if (!application.from) {
      toast.warn("Please select the start Destination");
      return false;
    } else if (!application.journeyClass) {
      toast.warn("Please select a Class");
      return false;
    } else if (!application.address.trim()) {
      toast.warn("Please enter the address");
      return false;
    }
    updateApplication(application)
      .then((data) => {
        if (data.data.success) {
          toast.success(data.data.message, { autoclose: 1000 });
          setToggle(true);
          setShowModel(false);
        }
      })
      .catch((err) => {
        toast.warn(err.response.data.message);
      });
  };
  useEffect(() => {
    document.title = `Railway`;
    if (showModel === true) {
      setLoading(true);
      getPendingApplication()
        .then((result) => {
          setApplication(result.data.data);
          setLoading(false);
        })
        .catch(() => {
          setLoading(false);
        });
    }
  }, [showModel]);

  return (
    <>
      {loading && <Loader />}
      {showModel && (
        <Modal>
          <LeftSection>
            <FlexDiv>
              <HeaderText>Update Application</HeaderText>
              <Icon onClick={() => setShowModel(false)}>
                <box-icon name="x"></box-icon>
              </Icon>
            </FlexDiv>
            <Formlabel>Railway line</Formlabel>
            <Dropdown onChange={handleChange("line")} value={application.line}>
              <option value="" selected disabled>
                Select the Railway Line
              </option>
              <option value="Central">Central</option>
              <option value="Western">Western</option>
              <option value="TransHarbour">Trans-Harbour</option>
              <option value="Harbour">Harbour</option>
              <option value="Uran">Uran</option>
              <option value="VasaiRoha">Vasai-Roha</option>
            </Dropdown>
            {/* <Formlabel>From</Formlabel>
            <Dropdown disabled>
              <option value="Nerul" selected disabled>
                Nerul
              </option>
            </Dropdown> */}
            <Formlabel>From</Formlabel>
            <Dropdown onChange={handleChange("from")} value={application.from}>
              <option value="" selected disabled>
                From
              </option>
              {stations(application.line).map((item) => {
                return (
                  <option value={item} key={item}>
                    {item}
                  </option>
                );
              })}
            </Dropdown>
            <Formlabel>To</Formlabel>
            <Dropdown disabled>
              <option value="Nerul" selected disabled>
                Nerul
              </option>
            </Dropdown>
            {/* <Formlabel>To</Formlabel>
            <Dropdown onChange={handleChange("to")} value={application.tp}>
              <option value="" selected disabled>
                To
              </option>
              {stations(application.line).map((item) => {
                return (
                  <option value={item} key={item}>
                    {item}
                  </option>
                );
              })}
            </Dropdown> */}
            <FlexDiv>
              <WidthDiv>
                <Formlabel>Period</Formlabel>
                <Dropdown disabled>
                  <option value="Quarterly" selected disabled>
                    Quarterly
                  </option>
                </Dropdown>
              </WidthDiv>
              <WidthDiv>
                <Formlabel>Class</Formlabel>
                <Dropdown
                  onChange={handleChange("journeyClass")}
                  value={application.journeyClass}
                >
                  <option value="" selected disabled>
                    Select Class
                  </option>
                  <option value="I">I</option>
                  <option value="II">II</option>
                </Dropdown>
              </WidthDiv>
            </FlexDiv>
            <Formlabel>Address</Formlabel>
            <FormInput
              onChange={handleChange("address")}
              mt
              placeholder="Enter your address"
              value={application.address}
            />

            {/* <Note>Note: PRN Branch Year would be taken from your profile</Note> */}
            <ApplyButton onClick={update}>Update</ApplyButton>
          </LeftSection>
        </Modal>
      )}
    </>
  );
};

export default RailwayUpdate;
