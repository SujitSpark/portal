import React from "react";
import styled from "styled-components";
import formcover from "../Images/formcover.jpeg";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import * as ROUTES from "../Constants/routes";
import { toast } from "react-toastify";
// import Open from "../Images/Open.svg";
// import Pen from "../Images/Pen.svg";
// import Copy from "../Images/Copy.svg";
import Jumbotron from "../Components/CommonComponents/Jumbotron";
import Loader from "../Components/CommonComponents/Loader";
import { getForms, deleteForm, updateForm } from "../Services/forms";
// import Delete from "../Images/Delete.svg";

const Header = styled.div`
  padding-top: 64px;
  @media ${(props) => props.theme.MediaQueries.l.query} {
    padding-left: 53px;
  }
`;

const MainWrapper = styled.main`
  padding-top: 0;
  @media ${(props) => props.theme.MediaQueries.l.query} {
    padding: 20px 0 100px 52px;
  }
`;

// const Title = styled.h1`
//   color: ${(props) => props.theme.Colors.HeaderText};
//   font-family: ${(props) => props.theme.Fonts.Quicksand};
//   font-size: 32px;
//   font-weight: 600;
//   margin: 16px 0;
//   text-align: center;
// `;

// const FlexRight = styled.div`
//   display: flex;
//   justify-content: flex-end;
// `;

// const AddFormBtn = styled.a`
//   background-color: ${(props) => props.theme.Colors.YellowBtn};
//   padding: 12px 13px;
//   display: flex;
//   border-radius: 32px;
//   width: 172px;
//   & box-icon {
//     fill: ${(props) => props.theme.Colors.White};
//     margin-right: 5px;
//   }
// `;

// const AddNewForm = styled.a`
//   color: ${(props) => props.theme.Colors.White};
//   font-family: ${(props) => props.theme.Fonts.Poppins};
// `;

const AllForms = styled.h2`
  color: ${(props) => props.theme.Colors.HeaderText};
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  font-weight: 700;
  font-size: 20px;
  margin: 16px 0 16px 0;
  text-align: center;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    text-align: left;
    padding-left: 30px;
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    padding-left: 15px;
    font-size: 26px;
  }
`;

const GridDiv = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  grid-gap: 30px;
  margin: 0 auto;
  justify-items: center;
  align-items: center;
`;

const FormCard = styled.div`
  height: 230px;
  width: 270px;
  border-radius: 15px;
  background-color: ${(props) => props.theme.Colors.NavbarSideNavBg};
  object-fit: cover;
  object-position: center;
  margin: 0 auto;
  box-shadow: 0px 0px 20px 3px rgba(0, 0, 0, 0.13);
  -webkit-box-shadow: 0px 0px 20px 3px rgba(0, 0, 0, 0.13);
  -moz-box-shadow: 0px 0px 20px 3px rgba(0, 0, 0, 0.13);
  margin-bottom: 30px;
`;

const FormImg = styled.img`
  height: 130px;
  width: 100%;
  border-radius: 15px 15px 0 0;
  margin-bottom: 7px;
`;

const PadDiv = styled.div`
  padding: 0 10px;
`;

const FlexDiv = styled.div`
  display: flex;
  justify-content: space-between;
`;

const FlexDivBase = styled.div`
  margin-top: 10px;
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
`;

const FormTitle = styled.a`
  color: ${(props) => props.theme.Colors.HeaderText};
  font-family: ${(props) => props.theme.Fonts.Poppins};
  font-weight: 700;
  font-size: 16px;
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
  box-shadow: ${(props) => props.theme.Colors.Shadow};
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
  padding: 10px;
  display: flex;
  justify-content: flex-start;
  align-items: center;
  cursor: pointer;
  &:hover {
    background-color: ${(props) => props.theme.Colors.PlaceholderBorder};
    color: ${(props) => props.theme.Colors.HeaderText};
  }
  & box-icon {
    height: 18px;
    fill: ${(props) => props.theme.Colors.LabelText};
  }
  &:hover box-icon {
    fill: ${(props) => props.theme.Colors.HeaderText};
  }
  &:active {
    color: ${(props) => props.theme.Colors.HeaderText};
  }
  &:active box-icon {
    fill: ${(props) => props.theme.Colors.HeaderText};
  }
  &.delete box-icon {
    fill: #ff5d61;
  }
`;

const OptionContent = styled.a`
  font-size: 12.8px;
  padding-left: 10px;
  &.delete {
    color: #ff5d61;
  }
`;

const Status = styled.p`
  color: ${(props) => (props.children === "Active" ? " #00c013" : "#FE5D5D")};

  font-family: ${(props) => props.theme.Fonts.Inter};
  font-size: 12px;
  margin: 0 0 3px 0;
`;

const Responses = styled.p`
  color: ${(props) => props.theme.Colors.LabelText};
  font-family: ${(props) => props.theme.Fonts.Inter};
  font-weight: 500;
  font-size: 12px;
  margin: 0;
`;

const FormsDashboard = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState([]);
  const [allFormData, setAllFormData] = useState([]); // Store all forms
  const [loading, setLoading] = useState(false);
  
  useEffect(() => {
    setLoading(true);
    getForms()
      .then((result) => {
        setFormData(result.data.data);
        setAllFormData(result.data.data); // Save a copy of all forms
        setLoading(false);
      })
      .catch((err) => {
        toast.warn("Something went wrong");
        setLoading(false);
      });
  }, []);

  // Function to handle search
  const handleSearch = (term) => {
    if (!term || term.trim() === "") {
      // If search is empty, show all forms
      setFormData(allFormData);
    } else {
      // Filter forms based on title
      const filteredForms = allFormData.filter(form => 
        form.title.toLowerCase().includes(term.toLowerCase())
      );
      setFormData(filteredForms);
    }
  };

  const copyToClipboard = (url) => {
    const urlForm = `${window.location.origin}${url}`;
    navigator.clipboard.writeText(urlForm);
    toast.success("URL Copied Successfully");
  };

  const handleDelete = (id) => {
    deleteForm(id)
      .then((response) => {
        toast.success(response.data.message);
        // Refresh the forms list after deletion
        getForms()
          .then((result) => {
            setFormData(result.data.data);
            setAllFormData(result.data.data);
          })
          .catch((err) => {
            toast.warn("Something went wrong");
          });
      }).catch((err) => {
        toast.warn("Something went wrong");
      });
  };

  return (
    <>
      <Header>
        <Jumbotron
          label="GST Forms"
          body="Here you can manage and track all the forms you've created"
          placeholder="Search for forms"
          BtnForm={true}
          ButtonTxt="Add new Form"
          forms
          setSearch={handleSearch}
          searchField="formSearch"
          disabled={false}
        />
      </Header>
      <MainWrapper>
        {loading && <Loader />}
        <AllForms>All Forms</AllForms>
        <GridDiv>
          {formData.length > 0 ? (
            <>
              {formData.map((form, index) => (
                <FormCard key={index}>
                  {/* Rest of your form card code remains the same */}
                  <Link
                    to={`/update/${form._id}`}
                    state={{ ToggleTab: 2 }}
                  ><FormImg src={form.image} /></Link>

                  <PadDiv>
                    <FlexDiv>
                      <FormTitle>{form.title}</FormTitle>
                      <Options>
                        <box-icon name="dots-vertical-rounded"></box-icon>
                        <OptionListDiv>
                          <OptionList>
                            <box-icon name="copy"></box-icon>
                            <OptionContent onClick={() => copyToClipboard(`/userform/${form._id}`)}>Copy URL</OptionContent>
                          </OptionList>
                          <Link to={`/update/${form._id}`}>
                            <OptionList>
                              <box-icon type="solid" name="pen"></box-icon>
                              <OptionContent>Edit Form</OptionContent>
                            </OptionList>
                          </Link>
                          <OptionList className="delete" onClick={() => handleDelete(form._id)}>
                            <box-icon type="solid" name="trash-alt"></box-icon>
                            <OptionContent className="delete">Delete</OptionContent>
                          </OptionList>
                        </OptionListDiv>
                      </Options>
                    </FlexDiv>
                    <FlexDivBase>
                      <div>
                        <Status>{
                          form.isActive ? "Active" : "Inactive"
                        }</Status>
                        <Responses>
                          {new Date(form.createdAt).toLocaleDateString("en-US", {
                            year: "numeric",
                            month: "long",
                            day: "numeric"
                          })}
                        </Responses>
                      </div>
                    </FlexDivBase>
                  </PadDiv>
                </FormCard>
              ))}
            </>
          ) : (
            <AllForms>No forms found</AllForms>
          )}
        </GridDiv>
      </MainWrapper>
    </>
  );
};

export default FormsDashboard;