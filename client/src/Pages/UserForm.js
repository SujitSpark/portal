// import React, { useState } from "react";
import styled from "styled-components";
import theme1 from "../Images/theme1.png";
import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import Loader from "../Components/CommonComponents/Loader";
// import Formbackground1 from "../Images/Formbackground1.jpg";
// import Formbackground2 from "../Images/Formbackground2.jpg";
import { getResponse } from "../Services/forms";
import { getForm, handleFillForm} from "../Services/forms";
import { useNavigate } from "react-router-dom";
import * as ROUTES from "../Constants/routes";
import Coverimage from "../Images/CommonComponents/teamphoto.jpeg";
import Datepicker from "react-datepicker"; // Ensure you have imported this
import "react-datepicker/dist/react-datepicker.css";


const Maincontainer = styled.main``;

const Maindiv = styled.div`
  background-color: ${(props) => (props.themecolor ? "#6A6AFF" : "#ffffff")};
  margin: 12px auto 12px auto;
  word-wrap: break-word;
  padding: ${(props) => (props.themecolor ? "0 0 " : "12px 32px 32px 16px")};
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  border-radius: 10px;
  max-width: 310px;
  @media ${(props) => props.theme.MediaQueries.s.query} {
    max-width: 560px;
  }
  @media ${(props) => props.theme.MediaQueries.m.query} {
    max-width: 760px;
  }
`;

const SubmitDiv = styled(Maindiv)`
  background: none;
  flex-direction: row;
  justify-content: flex-end;
  padding: 0 0;
`;

const FormHeader = styled.h1`
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  color: #ffffff;
  font-size: 19.2px;
  margin: 16px 0 12.8px 12.8px;
  @media ${(props) => props.theme.MediaQueries.s.query} {
    margin-top: 24px;
  }
  @media ${(props) => props.theme.MediaQueries.m.query} {
    font-size: 32px;
  }
`;

const Formimage = styled.img`
  background-size: cover;
  height: 100px;
  border-radius: 10px 10px 0 0;
  @media ${(props) => props.theme.MediaQueries.s.query} {
    height: 180px;
  }
  @media ${(props) => props.theme.MediaQueries.m.query} {
    height: 240px;
  }
`;

const FormDescription = styled.p`
  font-family: ${(props) => props.theme.Fonts.Quicksand};
 
  color: #ffffff;
  font-size: 12.8px;
  margin: 0 0 24px 15.36px;
  @media ${(props) => props.theme.MediaQueries.s.query} {
    margin-bottom: 32px;
  }
  @media ${(props) => props.theme.MediaQueries.m.query} {
    font-size: 12.8px;
    margin-left: 25.6px;
    margin-bottom: 48px;
  }
`;

const FormQuestion = styled.p`
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  color: #4d565b;
  font-size: 12.8px;
  margin: 0 0;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    font-size: 16px;
  }
`;

const Questionid = styled.p`
  color: #4d565b;
  font-size: 19.2px;
  margin: 0 10px 0 0;
`;

const Background = styled.section`
  width: 100%;
  background-image: url(${theme1});
  background-size: cover;
  background-position: center;
  background-attachment: fixed;
`;

const FlexDiv = styled.div`
  width: 100%;
  display: flex;
  align-items: center;
  margin: 16px 0;
`;

const FormInput = styled.input`
  padding: 10px 10px;
  border: 1px solid ${(props) => props.theme.Colors.CardBorder};
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  color: #4d565b;
  font-size: 12.8px;
  border-radius: 8px;
  width: 100%;
  &:focus {
    color: #4d565b;
    border: 1px solid ${(props) => props.theme.Colors.CardBorder};
    outline: none;
  }
  ${(props) =>
    props.type === "checkbox" ||
      props.type === "radio" ? `
      width: auto;  
      margin:20px ;  
    ` : ""}
  ${(props) =>
    props.type === "textarea" ?
      `padding:3rem 1rem;
        text-align:left`: ""

  }
  &:valid {
    color: #4d565b;
  }
  @media ${(props) => props.theme.MediaQueries.m.query} {
    font-size: 16px;
  }
`;

export const FormTextArea = styled.textarea`
  padding: 10px 10px;
  border: 1px solid ${(props) => props.theme.Colors.CardBorder};
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  margin: 3.2px 0 16px 0;
  color: #4d565b;
  font-size: 12.8px;
  border-radius: 8px;
  width: 100%;
  height: 160px;
  resize: none;
  &:focus {
    color: #4d565b;
    border: 1px solid ${(props) => props.theme.Colors.CardBorder};
    outline: none;
  }
  &:valid {
    color: #4d565b;
  }
  @media ${(props) => props.theme.MediaQueries.m.query} {
    font-size: 16px;
  }
`;

const Answerlabel = styled.label`
  color: #4d565b;
  font-size: 12.8px;
  margin-bottom: 16px;
  @media ${(props) => props.theme.MediaQueries.s.query} {
    font-size: 16px;
  }
`;



const DisplayOption = (field, i, handleChange, handleDate, selectedDate) => {
  if (field.type === "text" || field.type === "email" || field.type === "textarea") {
    return (
      <FormInput
        placeholder="Enter your Response"
        name={field.type}
        type={field.type}
        required={field.isRequired}
        onChange={(e) => handleChange(field, e.target.value, i)}
      />
    );
  } else if (field.type === "checkbox") {
    return field.options.map((ques, index) => {
      return (
        <div key={index}>
          <Answerlabel>
            <FormInput
              name="checkbox"
              type={field.type}
              value={ques}
              required={field.isRequired}
              onChange={(e) => handleChange(field, e.target.value, i)}
            />
            {ques}
          </Answerlabel>
        </div>
      );
    });
  } else if (field.type === "email") {
    return (
      <FormInput
        placeholder="Enter Your Email"
        name="email"
        type={field.type}
        required={field.isRequired}
        onChange={(e) => handleChange(field, e.target.value, i)}
        pattern="[a-zA-Z0-9._%+-]+@gst\.sies\.edu\.in"
        title="Enter a valid GST email ID (e.g., example@gst.sies.edu.in)"
      />
    );
  } else if (field.type === "date") {
    return (
      <Datepicker
        selected={selectedDate}
        dateFormat="dd/MM/yyyy"
        placeholderText="Enter the Date"
        customInput={<FormInput />}
        onChange={(date) => {
          handleChange(field, date, i)
          handleDate(date)
        }
        }
      />
    );
  } else if (field.type === "url") {
    return (
      <FormInput
        placeholder="Enter Required URL"
        fixwidth
        margin
        name="url"
        type={field.type}
        required={field.isRequired}
        onChange={(e) => handleChange(field, e.target.value, i)}
        pattern="https?://[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}.*"
        title="Please enter a valid URL"

      />
    );
  }
  else if (field.type === "time") {
    return (
      <FormInput
        placeholder="Enter the Time"
        name="time"
        type={field.type}
        required={field.isRequired}
        onChange={(e) => handleChange(field, e.target.value, i)}
      />
    );
  }
  else if (field.type === "number") {
    return (
      <FormInput
        placeholder="Enter Your Response"
        name="number"
        min="0"
        type={field.type}
        required={field.isRequired}
        onChange={(e) => handleChange(field, e.target.value, i)}

      />
    );
  }
  else if (field.type === "dropdown") {
    return (
      <Answerlabel>
        <select required={field.isRequired} onChange={(e) => handleChange(field, e.target.value, i)} style={{ width: '98%', margin: '10px', padding: '1rem', borderRadius: '5px', border: `1px solid #C8CBD7`, color: ' #4d565b', fontFamily: 'Quicksand, sans-serif' }}>
          {field.options.map((ques, index) => (
            <option key={index} value={ques}>
              {ques}
            </option>
          ))}
        </select>
      </Answerlabel>
    )
  }
  else if (field.type === "radio") {
    return field.options.map((ques, index) => {
      return (
        <div key={index}>
          <Answerlabel>
            <FormInput
              type={field.type}
              value={ques}
              required={field.isRequired}
              className="not-select"
              onChange={(e) => handleChange(field, e.target.value, i)}
            />
            {ques}
          </Answerlabel>
        </div>
      );
    });
  }
};

const CreateButton = styled.a`
  background-color:#6A6AFF;
  color: ${(props) => props.theme.Colors.White};
  border-radius: 20px;
  padding: 16px 38.4px;
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  font-weight: 700;
  font-size: 12.8px;
  cursor: pointer;
  width: fit-content;
  &:hover {
    background-color: ${(props) => props.theme.Colors.YellowBtnHover};
  }
`;

const ToggleDiv = styled.div`
  @media ${(props) => props.theme.MediaQueries.s.query} {
    display: flex;
    align-items: center;
  }
`;

const UserForm = () => {
  const { id } = useParams()
  
  const [loading, setLoading] = useState(false);
  const [questions, setquestion] = useState({ title: "", description: "", fields: [] });
  const navigate = useNavigate()
  const [selectedDate, setSelectedDate] = useState('')
  useEffect(() => {
    setLoading(true);
    getForm(id)
      .then((result) => {
        setquestion(result.data.data || { title: "", description: "", fields: [] });
        setLoading(false);
      })
      .catch((err) => {
        toast.warn("Something went wrong");
      });

    getResponse(id)
    .then((result)=>{
      if(result.data.data){
      navigate(ROUTES.FORMTHANKYOU, { state: { message: "Your Response has been Recorded", title:"GST Forms" } })
   } })
    .catch((err)=>{
      console.log(err)
    })


    
  }, []);

  const [responses, setresponses] = useState([{ key: "", value: "" }])
  const handleChange = (field, answer, i) => {
    const updatedPairs = [...responses];
    let values = updatedPairs[i]?.value || [];
    if (field.type === "checkbox") {
      if (values.includes(answer)) {
        values = values.filter((value) => value !== answer);
      } else {
        values.push(answer);
      }
    } else if (field.type === "radio") {
      values.push(answer);
    } else {
      values = [answer];
    }
    updatedPairs[i] = { key: field.label, value: values };
    setresponses(updatedPairs);
  };

  const handleDate = (date) => {
    setSelectedDate(date)
  }
  const handleSubmit = () => {
    if (!responses || responses.length === 0) {
      toast.warn("No responsess provided.");
      return;
    }

    // Validate and append responsess to FormData
    for (let i = 0; i < responses.length; i++) {
      const field = responses[i];
      if (questions.fields[i].isRequired) {
        if(field==undefined){
          toast.warn(`Please provide a value for the field`);
          return;
        }
        if (!field.value || field.value.length==0){
          toast.warn(`Please provide a value for the field`);
          return; // Stop execution on invalid input
        }
      }
    }


    // Make API call
    handleFillForm({ responses }, id)
      .then((result) => {
        console.log("API responses:", result);
        if (result.data.success) {
          toast.success(result.data.message, { autoClose: 1000 });
          setTimeout(() => {
            navigate(ROUTES.FORMTHANKYOU, { state: { message: "Your Response has been Recorded", title: questions.title } });
          }, 1000);
        }
      })
      .catch((err) => {
        console.error("API Error:", err);
        toast.warn("Please Ensure you have Filled Every Required field");
       

      });
  };

  return (
    <Background>
      {loading && <Loader />}
      {questions.isActive && (
        <Maincontainer>
          <Maindiv themecolor>
            <Formimage src={questions.image} />
            <FormHeader>{questions.title}</FormHeader>
            <FormDescription>
              {questions.description}
            </FormDescription>
          </Maindiv>
          {questions.fields.map((question, i) => {
            return (
              <div key={i}>
                <Maindiv>
                  <ToggleDiv>
                    <FlexDiv>
                      <Questionid>{i + 1}.</Questionid>
                      <FormQuestion>{question.isRequired ? (<p>{question.label}<span style={{color:"red"}}>*</span></p>):(<p>{question.label}</p>)}</FormQuestion>
                    </FlexDiv>
                  </ToggleDiv>
                  <div>{DisplayOption(question, i, handleChange, handleDate, selectedDate)}</div>
                </Maindiv>
              </div>
            );
          })}
          <SubmitDiv>
            <CreateButton onClick={handleSubmit}>Submit</CreateButton>
          </SubmitDiv>
        </Maincontainer>
      ) }
      {questions.isActive===false &&(
        navigate(ROUTES.FORMTHANKYOU, { state: { message: "This form is no longer accepting responses. Try contacting the owner of the form if you think this is a mistake.", title:questions.title } })
      )}

    </Background>
  );
};

export default UserForm;
