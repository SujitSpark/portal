import React, { useState, useEffect } from "react";
import styled from "styled-components";
import ExcelLogo from "../Images/Excellogo.png";
import Paletlogo from "../Images/pallete.png";
import Eyelogo from "../Images/Eye.svg";
import theme1 from "../Images/theme1.png"
import theme2 from "../Images/theme2.png"
import theme3 from "../Images/theme3.png"
import theme4 from "../Images/theme4.png"
import theme5 from "../Images/theme5.png"
import QuestionForm from "../Components/Registrationforms/QuestionForm";
import { useNavigate } from "react-router-dom";
import * as ROUTES from "../Constants/routes";
import { createForm } from "../Services/forms";
import Open from "../Images/Open.svg";
import { toast } from "react-toastify";
// import Pen from "../Images/Pen.svg";
import Copy from "../Images/Copy.svg";
import Delete from "../Images/Delete.svg";
import Pin from "../Images/Push Pin.svg";
const formData = require("form-data");

const MainContainer = styled.main`
  padding: 0 15px 80px 15px;
`;

const HeaderNav = styled.div`
  padding: 72px 0 8px 0;
  text-align: center;
  background-color: #001825;
  border-radius: 0 0 15px 15px;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    padding: 64px 15px 0 5px;
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    padding: 64px 15px 0 52px;
  }
`;

const Background = styled.section`
  width: 100%;
  background-size: cover;
  background-position: center;
  background-attachment: fixed;
`;

const FormName = styled.h1`
  color: #bde7ff;
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  font-size: 19.2px;
  margin: 10px 0 0 0;
  font-weight: 600;
  @media ${(props) => props.theme.MediaQueries.s.query} {
    margin: 16px;
  }
  @media ${(props) => props.theme.MediaQueries.m.query} {
    font-size: 22.4px;
  }
`;

const FlexDiv = styled.div`
  display: flex;
  justify-content: ${(props) => (props.space ? "space-between" : "center")};
  align-items: center;
  flex-direction: ${(props) => (props.column ? "column" : "row")};
  flex-wrap: wrap;
  flex-direction: ${(props) => (props.reverse ? "column-reverse" : "null")};
  @media ${(props) => props.theme.MediaQueries.s.query} {
    flex-direction: row;
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    max-width: ${(props) => (props.maxw ? "1400px" : "100%")};
    margin: ${(props) => (props.maxw ? "0 auto" : "0 0")};
  }
`;

const IconDiv = styled.div`
  display: flex;
  width: 95%;
  align-items: center;
  justify-content: space-between;
  margin-top: 8px;
  @media ${(props) => props.theme.MediaQueries.s.query} {
    max-width: 245px;
  }
  @media ${(props) => props.theme.MediaQueries.m.query} {
    max-width: 275px;
  }
`;

const SubiconDiv = styled.div`
  display: flex;
  justify-content: flex-end;
  align-items: center;
`;

const CreateButton = styled.a`
  margin-right:3rem;
  margin-bottom:7rem;
  background-color: ${(props) => props.theme.Colors.YellowBtn};
  color: ${(props) => props.theme.Colors.White};
  border: 1px solid ${(props) => props.theme.Colors.YellowBtn};
  border-radius: 20px;
  padding: 16px 38.4px;
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  font-weight: 700;
  font-size: 8px;
  cursor: pointer;
  &:hover {
    background-color: ${(props) => props.theme.Colors.YellowBtnHover};
  }
  @media ${(props) => props.theme.MediaQueries.s.query} {
    font-size: 9.6px;
  }
  @media ${(props) => props.theme.MediaQueries.m.query} {
    font-size: 12.8px;
  }
`;

const ThemeDiv = styled.div`
  background-color: ${(props) => props.theme.Colors.NavbarSideNavBg};
  margin-top: 8px;
  padding: 0 24px 16px 24px;
  position: absolute;
  width: 300px;
  left: -90px;
  text-align: left;
  visibility: hidden;
  transition: all 0.1s;
  z-index: 10;
  border-radius: 5px;
  @media ${(props) => props.theme.MediaQueries.s.query} {
    left: -280px;
  }
`;

const DesignButton = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  position: relative;
  &:hover ${ThemeDiv} {
    visibility: visible;
  }
`;
const Imagediv = styled.div`
  display: flex;
  flex-wrap: wrap;
`;

const Formimage = styled.img`
  width: 45%;
  height: 100px;
  margin-right: 10px;
  margin-bottom: 10px;
  border-radius: 4px;
`;

const Excel = styled.img`
  width: 18px;
  height: auto;
  margin-right: 20px;
  @media ${(props) => props.theme.MediaQueries.s.query} {
    width: 25px;
  }
`;

const ThemeHeader = styled.p`
  color: ${(props) => props.theme.Colors.HeaderText};
  font-family: ${(props) => props.theme.Fonts.Poppoins};
  font-size: 24px;
`;

const OptionListDiv = styled.ul`
  position: absolute;
  background-color: none;
  width: 177px;
  z-index: 1;
  visibility: hidden;
  text-align: left;
  margin-left: -160px;
  transition: all 0.1s;
`;

const Options = styled.div`
  cursor: pointer;
  & box-icon {
    fill: ${(props) => props.theme.Colors.HeaderText};
    font-size: 12.8px;
  }

  &:hover ${OptionListDiv} {
    visibility: visible;
  }
`;

const OptionList = styled.li`
  position: relative;
  color: ${(props) => props.theme.Colors.HeaderText};
  background-color: ${(props) => props.theme.Colors.NavbarSideNavBg};
  font-family: ${(props) => props.theme.Fonts.Inter};
  font-size: 18px;
  padding: 12.5px 15px;
  display: flex;
  justify-content: flex-start;
  align-items: center;
  cursor: pointer;

  &:hover {
    background-color: ${(props) => props.theme.Colors.PlaceholderBorder};
  }
`;

const OptionIcon = styled.img`
  height: 16px;
  width: auto;
  margin-right: 12px;
`;

const OptionContent = styled.a`
  font-size: 12.8px;
`;

const BackgroundImages = [
  {
    id: 1,
    bgI: theme1,
    bgC:"#6A6AFF"
  },
  {
    id: 2,
    bgI: theme2,
    bgC:"#A9613B"
  },
  {
    id: 3,
    bgI: theme3,
    bgC:"#FE5D5D"
  },
  {
    id: 4,
    bgI: theme4,
    bgC:"#E69D35"
  },
  {
    id: 5,
    bgI: theme5,
    bgC:"#022A40"
  },
];

const Registration = () => {
  const navigate=useNavigate()
  const [BackgroundImage, setBackgroundImage] = useState(
    BackgroundImages[0]
  );
  const [FormTitle, setFormTitle] = useState("Untitled Form");


  const [Formdata, setFormdata] = useState({
    title: "",
    description: "",
    image: "",
    fields: [
      {
        label: "",
        type: "",
        options:[],
        isRequired: false,
      }
    ],
    isActive: false,
  });


  const [fields, setFields] = useState([
    {
      label: "",
      type: "text",
      options:[],
      isRequired: false,
    }
  ]);

  const handleWarn=()=>{
    toast.warn("No Responses Recorded")
  }

  const create=()=>{
    let form = new formData();
    const updatedFormdata = {
      ...Formdata,  
      fields: fields,  
    };
    if (!updatedFormdata.title.trim()) {
      toast.warn("Please Provide a Form title");
     return false
    }else if(!updatedFormdata.description.trim()){
      toast.warn("Please Provide the Description")
      return false
    }else if (!updatedFormdata.image) {
      toast.warn("Please upload the image");
      return false;
    }
     for (let i = 0; i < updatedFormdata.fields.length; i++) {
          if (!updatedFormdata.fields[i].label.trim()) {
            toast.warn("Please Add a Question");
            return false;
          } else if (!updatedFormdata.fields[i].type) {
            toast.warn("Please provide the type of field");
            return false;
          } else if(updatedFormdata.fields[i].options.length ==0 )
          {
            toast.warn("Please Provide the option for the field selected")
          }
          else {
            for (const options of updatedFormdata.fields[i].options){
              if(options==''){
            toast.warn("Please Provide the option for the field selected")
              }
            }
          }
        }
    form.append("title", updatedFormdata.title)
    form.append("description",updatedFormdata.description)
    form.append("image", updatedFormdata.image)
    form.append("fields", JSON.stringify(updatedFormdata.fields))
    form.append("isActive",updatedFormdata.isActive)
   console.log(updatedFormdata)
    createForm(form)
    .then((response) => {
      if (response.data.success) {
        toast.success(response.data.message, { autoclose: 1000 });
        navigate(ROUTES.FORMS)
      }
    })
    .catch((err) => {
      console.log(err);
    });
  };


  
  useEffect(() => {
    document.title = `Register`;
  }, []);

  return (
    <>
      <Background style={{ backgroundImage: `url(${BackgroundImage.bgI})` }}>
        <HeaderNav>
          <FlexDiv column space maxw reverse>
            <FormName>{FormTitle}</FormName>
            <IconDiv>
              <SubiconDiv>
                  <Excel src={ExcelLogo} onClick={handleWarn} />
                <DesignButton>
                  <Excel src={Paletlogo} />
                  <ThemeDiv>
                    <ThemeHeader>Change Theme</ThemeHeader>
                    <Imagediv>
                      {BackgroundImages.map((Images, index) => (
                        <Formimage
                          src={Images.bgI}
                          onClick={() => setBackgroundImage(Images)}
                          key={index}
                        />
                      ))}
                    </Imagediv>
                  </ThemeDiv>
                </DesignButton>
              </SubiconDiv>
              <SubiconDiv end>
                <Options>
                  <box-icon name="dots-vertical-rounded"></box-icon>
                  <OptionListDiv>
                    <OptionList>
                      <OptionIcon src={Delete} />
                      <OptionContent>Delete</OptionContent>
                    </OptionList>
                  </OptionListDiv>
                </Options>
              </SubiconDiv>
            </IconDiv>
          </FlexDiv>
        </HeaderNav>
        <MainContainer>
          <QuestionForm
            Formdata={Formdata}
            setFormdata={setFormdata}
            fields={fields}
            setFields={setFields}
            changeFormTitle={setFormTitle}
            BackgroundImage={BackgroundImage}
          />
        </MainContainer>
        <SubiconDiv>
        <CreateButton
                onClick={create}
        >CREATE</CreateButton>
        </SubiconDiv>
      </Background>
    </>
  );
};

export default Registration;
