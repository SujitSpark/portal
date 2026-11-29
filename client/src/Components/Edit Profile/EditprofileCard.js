import React, { useState } from "react";
import styled from "styled-components";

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

const Container = styled.div`
  width: 800px;
  padding: 15px;
  border-radius: 20px;
  background: ${(props) => props.theme.Colors.PageBg};
  border: 0.7px solid ${(props) => props.theme.Colors.PlaceholderBorder};
  display: flex;
  flex-direction: column;
  max-width: 300px;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    max-width: 740px;
    padding: 30px;
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    max-width: 1400px;
  }
`;
const Heading = styled.h1`
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  font-size: 18px;
  color: ${(props) => props.theme.Colors.HeaderText};
  font-size: ${(props) => (props.primary ? "18px" : "20px")};
  margin-top: ${(props) => (props.primary ? "32px" : "0")};
  margin-bottom: 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    font-size: 24px;
    font-size: ${(props) => (props.primary ? "18px" : "24px")};
  }
`;

const Label = styled.label`
  color: ${(props) => props.theme.Colors.LabelText};
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  font-weight: 600;
  padding: 10px 0 7px 0;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    padding: 20px 0 7px 0;
  }
`;

const Input = styled.input`
  width: 96.5%;
  height: 50px;
  border: 0.7px solid ${(props) => props.theme.Colors.PlaceholderBorder};
  font-family: ${(props) => props.theme.Fonts.Inter};
  box-sizing: border-box;
  border-radius: 10px;
  font-size: 16px;
  padding-left: 10px;
  margin-bottom: 20px;
  color: ${(props) => props.theme.Colors.PlaceholderText};
  background-color: ${(props) => props.theme.Colors.PlaceholderBg};
  @media ${(props) => props.theme.MediaQueries.m.query} {
    margin-right: 22px;
  }
  &.skills {
    @media ${(props) => props.theme.MediaQueries.m.query} {
      width: 530px;
    }
    @media ${(props) => props.theme.MediaQueries.l.query} {
      width: 590px;
    }
  }
  :: placeholder {
    color : ${(props) => props.theme.Colors.PlaceholderText};
  }
`;

const TextArea = styled.textarea`
  height: 100px;
  border: 0.7px solid ${(props) => props.theme.Colors.PlaceholderBorder};
  font-family: ${(props) => props.theme.Fonts.Inter};
  box-sizing: border-box;
  border-radius: 10px;
  font-size: 16px;
  padding: 10px;
  margin-bottom: 20px;
  color: ${(props) => props.theme.Colors.PlaceholderText};
  background-color: ${(props) => props.theme.Colors.PlaceholderBg};
  @media ${(props) => props.theme.MediaQueries.m.query} {
    margin-right: 22px;
  }
`;

const BtnGroup = styled.div`
  @media ${(props) => props.theme.MediaQueries.m.query} {
    margin-top: ${(props) => (props.add ? null : "20px")};
  }
`;

const Icon = styled.button`
  cursor: pointer;
  border: 0.7px solid ${(props) => props.theme.Colors.PlaceholderBorder};
  /* width: max-content; */
  border-radius: 40px;
  padding: 0;
  background-color: transparent;
  display: flex;
  align-items: center;
  &.skill {
    border: none;
    border-radius: 0px;
    padding: 0;
    & box-icon {
      margin: 0;
    }
  }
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

const Button = styled.button`
  cursor: pointer;
  float: right;
  border-radius: 10px;
  border: none;
  width: 100%;
  height: 40px;
  font-size: 18px;
  font-weight: 500;
  margin-bottom: ${(props) => (props.add ? null : "20px")};
  background-color: ${(props) => props.theme.Colors.YellowBtn};
  color: ${(props) => props.theme.Colors.White};
  @media ${(props) => props.theme.MediaQueries.m.query} {
    width: 100px;
    height: 45px;
    margin-right: 20px;
  }
`;

const Skilltags = styled.div`
  border: 1px solid ${(props) => props.theme.Colors.PlaceholderBorder};
  box-sizing: border-box;
  height: 35px;
  border-radius: 40px;
  width: auto;
  margin: 0 16px 8px 0;
  line-height: 0;
  padding: 16px;
  display: flex;
  align-items: center;
`;

const Skill = styled.p`
  cursor: pointer;
  font-family: ${(props) => props.theme.Fonts.Inter};
  color: ${(props) => props.theme.Colors.HeaderText};
  font-size: 16px;
  text-align: center;
  margin-right: 5px !important;
`;

const SkillDiv = styled.div`
  display: flex;
  justify-content: flex-start;
  flex-wrap: wrap;
  border: 0.7px solid ${(props) => props.theme.Colors.PlaceholderBorder};
  font-family: ${(props) => props.theme.Fonts.Inter};
  box-sizing: border-box;
  border-radius: 10px;
  font-size: 16px;
  /* height: 100px; */
  padding: 10px;
  margin-bottom: 20px;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    margin-right: 22px;
  }
`;

const ButtonLight = styled.button`
  cursor: pointer;
  border-radius: 10px;
  border: 0.7px solid ${(props) => props.theme.Colors.PlaceholderBorder};
  width: 100%;
  height: 45px;
  font-size: 18px;
  font-weight: 500;
  padding: 0 20px;
  margin-bottom: 20px;
  background: #ff5d61;
  color: #fff;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    width: max-content;
    height: 45px;
  }
`;

const AboutText = styled.p`
  font-family: ${(props) => props.theme.Fonts.Inter};
  font-size: 14px;
  line-height: 20px;
  color: ${(props) => props.theme.Colors.BodyText};
  @media ${(props) => props.theme.MediaQueries.m.query} {
    font-size: 16px;
    line-height: 26px;
  }
  margin: 0;
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
`;

const Cross = styled.button`
  cursor: pointer;
  border: none;
  padding: 0;
  background-color: transparent;
  display: flex;
  align-items: center;
  & box-icon {
    width: 20px;
    height: 20px;
    fill: ${(props) => props.theme.Colors.BodyText} !important;
    background-color: ${(props) => (props.primary ? "#5DADEC" : "transparent")};
    @media ${(props) => props.theme.MediaQueries.m.query} {
      width: 24px !important;
      height: 24px !important;
    }
  }
  &.profilepic {
    & box-icon {
      position: absolute;
      top: 110px;
      left: 100px;
      fill: white !important;
      padding: 10px;
      border-radius: 40px;
      width: 35px !important;
      height: 35px !important;
      @media ${(props) => props.theme.MediaQueries.m.query} {
        top: 150px;
        left: 150px;
        width: 45px !important;
        height: 45px !important;
      }
    }
  }
`;

const Div = styled.div`
  &.skills {
    @media ${(props) => props.theme.MediaQueries.m.query} {
      display: flex;
    }
  }
`;

const skills = ["HTML", "ReactJs", "WebDevelopment"];

const EditprofileCard = ({
  heading,
  label,
  label2,
  placeholder,
  placeholder2,
  ButtonTxt,
  showModal,
  setShowModal,
  showSkill,
  handleClick,
  handleChange,
  handleChange2,
  skill,
  setSkill,
  heading1,
  detail,
  remove,
  setNewSkill,
  newSkill,
}) => {
  const [value, setValue] = useState(false);

  return (
    <>
      {showModal ? (
        <Modal>
          <Container showModal={showModal}>
            <Heading>
              {heading}
              <Icon
                onClick={() => {
                  setShowModal(false);
                  showSkill && setSkill([]);
                }}
              >
                <box-icon name="x"></box-icon>
              </Icon>
            </Heading>
            <Form>
              <Label>{label}</Label>
              <Div  className={showSkill ? "skills" : null}>
                <div>
                  <Input
                    className={showSkill ? "skills" : null}
                    id="input"
                    onChange={handleChange}
                    value={value ? newSkill : heading1}
                    type="text"
                    placeholder={placeholder}
                  />
                </div>
                <div>
                  {showSkill && (
                    <BtnGroup add>
                      <Button
                        add
                        type="button"
                        onClick={() => {
                          handleChange2("skills");
                          document.getElementById("input").value = "";
                          setValue(false);
                        }}
                      >
                        Add
                      </Button>
                    </BtnGroup>
                  )}
                </div>
              </Div>
              {showSkill && (
                <>
                  <Label>New added skills</Label>
                  <SkillDiv>
                    {skill && skill[0] ? (
                      skill.map((el) => (
                        <Skilltags>
                          <Skill>{el}</Skill>
                          <Cross
                            onClick={() =>
                              setSkill(skill.filter((item) => item !== el))
                            }
                          >
                            <box-icon name="x"></box-icon>
                          </Cross>
                        </Skilltags>
                      ))
                    ) : (
                      <AboutText>Add More Skills to your list </AboutText>
                    )}
                  </SkillDiv>
                </>
              )}

              <Label>{label2}</Label>
              {showSkill ? (
                <SkillDiv>
                  {skills.map((skill) => (
                    <Skilltags>
                      <Skill
                        onClick={() => {
                          setNewSkill(skill);
                          setValue(true);
                        }}
                      >
                        {skill}
                      </Skill>
                    </Skilltags>
                  ))}
                </SkillDiv>
              ) : (
                <TextArea
                  contenteditable="true"
                  type="text"
                  placeholder={placeholder2}
                  onChange={handleChange2}
                  height="100px"
                  value={detail}
                />
              )}
              <BtnGroup>
                {ButtonTxt === "Delete" && (
                  <ButtonLight
                    onClick={() => {
                      remove();
                      setShowModal(false);
                    }}
                  >
                    {ButtonTxt}
                  </ButtonLight>
                )}
                <Button
                  onClick={() => {
                    handleClick();
                    setShowModal(false);
                    showSkill && setSkill([]);
                  }}
                >
                  Save
                </Button>
              </BtnGroup>
            </Form>
          </Container>
        </Modal>
      ) : null}
    </>
  );
};

export default EditprofileCard;
