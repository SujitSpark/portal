import React, { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import styled, { keyframes } from "styled-components";
import JumbotronImg from "../Images/AnnounceImg.jpg";
import { Formlabel, FormInput, FormData } from "../Components/CommonComponents/Forms";
import Datepicker from "react-datepicker";
import dateFormat from "../Helpers/dateFormat.js";
import "react-datepicker/dist/react-datepicker.css";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { createPermission } from "../Services/permission";
import * as ROUTES from "../Constants/routes";
import Loader from '../Components/CommonComponents/Loader';
const formData = require("form-data");


const Container = styled.main`
  margin-top: 20px;
  padding-bottom: 30px;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    margin-top: 40px;
    max-width: unset;
    padding-left: 10px;
    padding-right: 10px;
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    padding-left: 58px;
    max-width: 1400px;
  }
`;

const Div = styled.main`
  max-width: unset;
  padding-right: 0;
  padding-bottom: 20px !important;
  @media ${(props) => props.theme.MediaQueries.l.query} {
    padding-left: 53px;
  }
`;

const Title = styled.h1`
  color: ${(props) => props.theme.Colors.HeaderText};
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  font-weight: 700;
  font-size: 19px;
  padding: 0px 15px;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    width: 100%;
    font-size: 26px;
    margin-bottom: 35px;
    max-width: 500px;
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    max-width: unset;
  }
`;

const SubTitle = styled.h2`
  font-family: ${(props) => props.theme.Fonts.Inter};
  padding-top: 6.4px;
  font-weight: 500;
  font-size: 15px;
  padding: 0px 15px;
  color: ${(props) => props.theme.Colors.SubTitle};
  @media ${(props) => props.theme.MediaQueries.l.query} {
    font-size: 18px;
  }
`;

const JumbotronContainer = styled.div`
  margin-bottom: 50px;
  width: 100%;
  background-repeat: no-repeat;
  background-size: cover;
  border-radius: 0 0 16px 16px;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    height: 360px;
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    height: 408px;
    border-radius: 0 0 32px 32px;
  }
`;

const JumbotronContent = styled.div`
  padding: 48px 0 48px;
  text-align: left;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    padding-top: 128px;
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    padding-top: 112px;
  }
`;

const JumbotronBody = styled.div`
  width: 100%;
  background: ${(props) => props.theme.Colors.NavbarSideNavBg};
  color: ${(props) => props.theme.Colors.HeaderText};
  padding: 20px 10px;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
`
const MainWrapper = styled.main`
  display: flex;
  flex-wrap: wrap;
  justify-content: space-evenly;
  margin: 0 auto;
  padding: 0 !important;
  width:100%;
`;

const LeftSection = styled.div`
  box-shadow: ${(props) => props.theme.Colors.Shadow};
  background: ${(props) => props.theme.Colors.NavbarSideNavBg};
  width: 100%;
  max-width: 80%;
  display: flex;
  flex-direction: column;
  gap: 5px;
  padding: 25px;
  border-radius: 19.2px;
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

const Datediv = styled.div`
  width: ${(props) => (props.half ? "47.5%" : "100%")};

  @media (max-width: 768px) {
    width: 100%;
  }
`;

const StyledFormData = styled(FormData)`
  height: 56px;
  font-size: 16px; 
  padding: 0 16px;
  border-radius: 14px;
  padding: 8px;

  &::placeholder {
    font-size: 16px;
  }
`;

const TimeInput = styled.input`
  width: 48px;
  text-align:center;
  border-top: none;
  border-left: none;
  border-right: none;
  font-family: ${(props) => props.theme.Fonts.Poppins};
  font-size: 14px;
  font-weight: 500;
  color: ${(props) => props.theme.Colors.HeaderText};
  background: ${(props) => props.theme.Colors.NavbarSideNavBg};
  border-bottom: 2px solid ${(props) => props.theme.Colors.HeaderText};
  cursor: pointer;
  border-radius: 0;
  &:focus {
    outline: none;
  }
`

const AmPmSelect = styled.select`
  padding: 4px 8px;
  font-family: ${(props) => props.theme.Fonts.Poppins};
  font-size: 14px;
  font-weight: 500;
  color: ${(props) => props.theme.Colors.HeaderText};
  background: ${(props) => props.theme.Colors.NavbarSideNavBg};
  border: 2px solid ${(props) => props.theme.Colors.HeaderText};
  border-radius: 5px;
  cursor: pointer;
  margin-left: 8px;
  &:focus {
    outline: none;
  }
`
const FlexDiv = styled.div`
  display: flex;
  justify-content: ${(props) => (props.center ? "center" : "space-between")};
  flex-direction: ${(props) => (props.column ? "column" : "row")};
  @media (max-width: 768px) {
    flex-wrap: ${(props) => (props.column ? "nowrap" : "wrap")};
    gap: 16px;
  }
`;

const TimeRow = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  margin-top: none;
`;

const Colon = styled.span`
  color: ${(props) => props.theme.Colors.HeaderText};
  font-size: 18px;
  font-weight: 600;
  margin: 0 4px;
`;

const DateTimeGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1.2fr;
  gap: 40px;
  align-items: start;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 24px;
  }
`;

const Dropdown = styled.select`
  margin: 7px 8px 20px 8px;
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  font-size: 14px;
  font-weight: 500;
  color: ${(props) => props.theme.Colors.HeaderText};
  background-color: ${(props) => props.theme.Colors.PlaceholderBg};
  width: 100%;
  border: 1px solid ${(props) => props.theme.Colors.HeaderText};
  border-radius: 10px;
  padding: 10px;
  cursor: pointer;

  @media ${(props) => props.theme.MediaQueries.l.query} {
    font-size: 16px;
  }

  &:focus {
    outline: none;
    border: 1px solid #4198ff; 
  }
`;

const Option = styled.select`
  background: ${(props) => props.theme.Colors.NavbarSideNavBg};
  text-align:center;
`

const SubmitButton = styled.a`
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

const PermissionForm = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);

    const user = useSelector((state) => state.user);

    const [requestData, setRequestData] = useState({
      eventName: '',
      resourceType: '',
      venue:'',
      purpose: '',
      dateRequestedFor: '',
      startTime: '',
      endTime: '',
      teamSlug: '',
      teamName: ''
    })

    // Time state with AM/PM
    const [startHour, setStartHour] = useState('');
    const [startMin, setStartMin] = useState('');
    const [startAmPm, setStartAmPm] = useState('AM');
    const [endHour, setEndHour] = useState('');
    const [endMin, setEndMin] = useState('');
    const [endAmPm, setEndAmPm] = useState('AM');

    // Validate hour input (1-12)
    const handleHourChange = (value, setter) => {
      const num = value.replace(/\D/g, '');
      if (num === '' || (parseInt(num) >= 1 && parseInt(num) <= 12)) {
        setter(num.slice(0, 2));
      }
    }

    // Validate minute input (0-59)
    const handleMinChange = (value, setter) => {
      const num = value.replace(/\D/g, '');
      if (num === '' || (parseInt(num) >= 0 && parseInt(num) <= 59)) {
        setter(num.slice(0, 2));
      }
    }

    // Format time for display/submission
    const formatTime = (hour, min, ampm) => {
      if (!hour || !min) return '';
      const h = hour.padStart(2, '0');
      const m = min.padStart(2, '0');
      return `${h}:${m} ${ampm}`;
    }

    const handleChange = (name) => (e) => {
      setRequestData({ ...requestData, [name]: e.target.value });
    };

    const handleDateChange = (date) => {
      setRequestData({
        ...requestData, dateRequestedFor: date
      })
    }

    const validate = () => {
      if(!requestData.eventName.trim()){
        toast.warn('Please enter the event name');
        return false;
      }
      if(!requestData.purpose.trim()){
        toast.warn('Please enter the purpose of the event');
        return false;
      }
      if(!requestData.resourceType){
        toast.warn('Please select a resource type');
        return false;
      }
      if(!requestData.dateRequestedFor){
        toast.warn('Please select a date');
        return false;
      }
      if(!startHour || !startMin || !endHour || !endMin) {
        toast.warn('Please enter valid start and end times');
        return false;
      }
      // Validate hour range
      if (parseInt(startHour) < 1 || parseInt(startHour) > 12 || parseInt(endHour) < 1 || parseInt(endHour) > 12) {
        toast.warn('Hour must be between 1 and 12');
        return false;
      }
      // Validate minute range
      if (parseInt(startMin) < 0 || parseInt(startMin) > 59 || parseInt(endMin) < 0 || parseInt(endMin) > 59) {
        toast.warn('Minutes must be between 0 and 59');
        return false;
      }
      return true;
    }

    const submitPermission = async () => {
      if (!validate()) return;
      try {
        setLoading(true);
        const form = new formData();
        
        // Format times with AM/PM
        const formattedStartTime = formatTime(startHour, startMin, startAmPm);
        const formattedEndTime = formatTime(endHour, endMin, endAmPm);
        
        form.set('eventName', requestData.eventName);
        form.set('resourceType', requestData.resourceType);
        form.set('venue', requestData.venue || '');
        form.set('purpose', requestData.purpose);
        form.set('dateRequestedFor', requestData.dateRequestedFor);
        form.set('startTime', formattedStartTime);
        form.set('endTime', formattedEndTime);
        
        const response = await createPermission(form);
        if (response.data.success){
          toast.success('Permission request submitted successfully');
          navigate(ROUTES.PERMISSIONREQUESTS);
        }
      } catch (error){
        console.error(error);
        toast.error(error.response?.data?.message || "Something went wrong")
      } finally {
        setLoading(false);
      }
    }
     

    return(
        <>
          {loading && <Loader />}
            <Container>
              <JumbotronContainer style={{
                          // for diwali theme
                          // backgroundImage: `url(${DiwaliImg})`,
                          backgroundImage: `url(${JumbotronImg})`
                        }}>
                <JumbotronContent>
                </JumbotronContent>
                <JumbotronBody>
                    <Title>Booking Form</Title>
                    <SubTitle>Team Name: {user.name}</SubTitle>
                </JumbotronBody>
              </JumbotronContainer>

              <MainWrapper>
                <LeftSection>
                  <Formlabel style={{fontSize: '22px', fontWeight: 700}}>Event Name</Formlabel>
                  <StyledFormData 
                    placeholder="Enter your answer"
                    value={requestData.eventName}
                    onChange={handleChange('eventName')} />

                  <Formlabel style={{fontSize: '22px', fontWeight: 700}}>Event Purpose</Formlabel>
                  <StyledFormData 
                    placeholder="Enter your answer"
                    value={requestData.purpose}
                    onChange={handleChange('purpose')} />

                  <DateTimeGrid>
                  {/* Date */}
                  <Datediv>
                    <Formlabel style={{ fontSize: "22px", fontWeight: 700 }}>
                      Date
                    </Formlabel>
                    <Datepicker
                      dateFormat="dd/MM/yyyy"
                      customInput={<StyledFormData date />}
                      placeholderText="dd/mm/yyyy"
                      selected={requestData.dateRequestedFor}
                      onChange={handleDateChange}
                    />
                  </Datediv>

                  {/* Time */}
                  <FlexDiv column style={{padding: '0 16px'}}>
                    <Formlabel style={{ fontSize: "22px", fontWeight: 700 }}>
                      Time
                    </Formlabel>

                    <FlexDiv style={{ gap: "32px" }}>
                      {/* Start Time */}
                      <FlexDiv column>
                        <Formlabel style={{ fontSize: "18px", fontWeight: 700 }}>
                          Start Time
                        </Formlabel>
                        <TimeRow>
                          <TimeInput 
                            placeholder="HH"
                            maxLength={2}
                            value={startHour}
                            onChange={(e) => handleHourChange(e.target.value, setStartHour)}
                          />
                          <Colon>:</Colon>
                          <TimeInput 
                            placeholder="MM"
                            maxLength={2}
                            value={startMin}
                            onChange={(e) => handleMinChange(e.target.value, setStartMin)}
                          />
                          <AmPmSelect 
                            value={startAmPm}
                            onChange={(e) => setStartAmPm(e.target.value)}
                          >
                            <option value="AM">AM</option>
                            <option value="PM">PM</option>
                          </AmPmSelect>
                        </TimeRow>
                      </FlexDiv>

                      {/* End Time */}
                      <FlexDiv column>
                        <Formlabel style={{ fontSize: "18px", fontWeight: 700 }}>
                          End Time
                        </Formlabel>
                        <TimeRow>
                          <TimeInput                             
                            placeholder="HH"
                            maxLength={2}
                            value={endHour}
                            onChange={(e) => handleHourChange(e.target.value, setEndHour)}
                          />
                          <Colon>:</Colon>
                          <TimeInput 
                            placeholder="MM"
                            maxLength={2}
                            value={endMin}
                            onChange={(e) => handleMinChange(e.target.value, setEndMin)}
                          />
                          <AmPmSelect 
                            value={endAmPm}
                            onChange={(e) => setEndAmPm(e.target.value)}
                          >
                            <option value="AM">AM</option>
                            <option value="PM">PM</option>
                          </AmPmSelect>
                        </TimeRow>
                      </FlexDiv>
                    </FlexDiv>
                  </FlexDiv>
                  </DateTimeGrid>
                  
                  <FlexDiv column>
                    <Formlabel style={{ fontSize: "22px", fontWeight: 700 }}>
                      Venue
                    </Formlabel>

                    <FlexDiv style={{ gap: "24px" }}>
                      <Dropdown
                        value={requestData.resourceType}
                        onChange={(e) => setRequestData({
                          ...requestData,
                          resourceType: e.target.value,
                          venue: ''
                        })}
                      >
                        <option value="">What do you want to book?</option>
                        <option value="auditorium">Auditorium</option>
                        <option value="classroom">Classroom</option>
                        <option value="lab">Lab</option>
                      </Dropdown>

                      {requestData.resourceType === "auditorium" && (
                        <Dropdown 
                          value={requestData.venue}
                          onChange={(e) => setRequestData({...requestData, venue: e.target.value})} >
                          <option value="">Select Auditorium</option>
                          <option value="MBA">MBA</option>
                          <option value="GST">GST</option>
                        </Dropdown>
                      )}

                      {requestData.resourceType === "classroom" && (
                        <StyledFormData 
                        placeholder="Enter Classroom No." 
                        value={requestData.venue}
                        onChange={(e) => setRequestData({...requestData, venue: e.target.value})}                        />
                      )}

                      {requestData.resourceType === "lab" && (
                        <StyledFormData 
                        placeholder="Enter Lab No." 
                        value={requestData.venue}
                        onChange={(e) => setRequestData({...requestData, venue: e.target.value})}                        />
                      )}
                    </FlexDiv>
                  </FlexDiv>
                </LeftSection>
                <FlexDiv style={{ width: '80%', justifyContent: 'flex-end', marginTop: '20px' }}>
                  <SubmitButton onClick={submitPermission}>SUBMIT</SubmitButton>
                </FlexDiv>
              </MainWrapper>
            </Container>
        </>
    )
}

export default PermissionForm;