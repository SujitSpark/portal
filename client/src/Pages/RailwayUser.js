import React, { useState, useEffect } from "react";
import styled from "styled-components";
import { toast } from "react-toastify";
import Jumbotron from "../Components/CommonComponents/Jumbotron";
import Loader from "../Components/CommonComponents/Loader";
import Pagination from "../Components/CommonComponents/Pagination";
import { Formlabel, FormInput, FormData } from "../Components/CommonComponents/Forms";
import RailwayUpdate from "../Components/RailwayUpdate.js";
import Popup from "../Components/Popup";
import Railway from "../Images/Railway.svg";
import Pending from "../Images/pending.svg";
import Delivered from "../Images/delivered.svg";
import empty from "../Images/CommonComponents/Empty.svg";
import Toggle from "../Components/CommonComponents/Toggle.js";
import { stationList } from "../Constants/constant";
import {
  createApplication,
  getMyApplication,
  deleteApplication,
} from "../Services/railway";
import * as constant from "../Constants/constant";

const Hero = styled.main`
  max-width: unset;
  padding-right: 0;
  padding-left: 0;
  padding-bottom: 0;
  @media ${(props) => props.theme.MediaQueries.l.query} {
    padding-left: 53px;
  }
`;

const MainWrapper = styled.main`
  display: flex;
  flex-wrap: wrap;
  flex-direction: row-reverse;
  justify-content: space-evenly;
  margin: 0 auto;
  padding: 0 !important;
  max-width: 310px;
  @media ${(props) => props.theme.MediaQueries.s.query} {
    max-width: 560px;
  }
  @media ${(props) => props.theme.MediaQueries.m.query} {
    flex-wrap: nowrap;
    max-width: 740px;
    margin-bottom: 32px;
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    flex-wrap: nowrap;
    max-width: 900px;
    padding-left: 52px;
  }
  @media ${(props) => props.theme.MediaQueries.xl.query} {
    max-width: 1100px;
  }
  @media ${(props) => props.theme.MediaQueries.xxl.query} {
    max-width: 1400px;
  }
`;

const RightSection = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  margin-top: 16px;
  padding: 16px;
  @media ${(props) => props.theme.MediaQueries.s.query} {
    margin-top: 60px;
  }
  @media ${(props) => props.theme.MediaQueries.m.query} {
    width: 800px;
    margin-top: unset;
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    padding: 30px 0px 30px 60px;
  }
`;

const LeftSection = styled.div`
  box-shadow: ${(props) => props.theme.Colors.Shadow};
  background: ${(props) => props.theme.Colors.NavbarSideNavBg};
  width: 100%;
  display: flex;
  flex-direction: column;
  padding: 25px;
  border-radius: 19.2px;

  max-width: 410px;

  max-height: calc(100vh - 140px);
  overflow-y: auto;
  overflow-x: hidden;

  box-sizing: border-box;

  /* hide scrollbar */
  scrollbar-width: none;
  -ms-overflow-style: none;

  &::-webkit-scrollbar {
    display: none;
  }
`;

const HeaderText = styled.h1`
  color: ${(props) => props.theme.Colors.HeaderText};
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  font-weight: bold;
  font-size: 24px;
  margin-bottom: 24px;
`;

const FlexDiv = styled.div`
  display: flex;
  justify-content: ${(props) => (props.center ? "center" : "space-between")};
  flex-direction: ${(props) => (props.column ? "column" : "row")};
`;

const ApplyButton = styled.a`
  display: block;
  background-color: ${(props) => props.theme.Colors.YellowBtn};
  color: ${(props) => props.theme.Colors.White};
  border: 1px solid ${(props) => props.theme.Colors.YellowBtn};
  border-radius: 40px;
  text-align: center;
  padding: 16px 32px;
  margin-top: 24px;
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  font-weight: 700;
  font-size: 14px;
  cursor: pointer;
  &:hover {
    background-color: ${(props) => props.theme.Colors.YellowBtnHover};
  }
`;

const Wrapper = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  flex-direction: column;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    flex-direction: row;
    flex-wrap: wrap;
  }
`;

const Card = styled.div`
  width: 310px;
  max-width: 310px;
  margin-bottom: 20px;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    margin: 0 40px 40px 0;
  }
`;

const RailwayCard = styled.div`
  border: 1px solid ${(props) => props.theme.Colors.BellIcon};
  border-bottom-style: ${(props) => (props.down ? "solid" : "dashed")};
  border-top-style: ${(props) => (props.down ? "none" : "solid")};
  box-sizing: border-box;
  border-radius: 19.2px;
  padding: 16px;
  max-width: 310px;
`;

export const Text = styled.p`
  color: ${(props) => props.theme.Colors.BlogAuthor};
  font-family: ${(props) => props.theme.Fonts.Poppins};
  font-weight: ${(props) => (props.large ? "600" : "400")};
  margin: ${(props) => (props.center ? "0" : "4.8px 0 24px 0")};
  font-size: ${(props) => (props.large ? "16.8px" : "12.8px")};
  text-align: ${(props) => (props.center ? "center" : "none")};
  text-overflow: ${(props) => (props.address ? "ellipsis" : "none")};
  overflow: hidden;
  height: ${(props) => (props.address ? "40px" : "auto")};
  @media ${(props) => props.theme.MediaQueries.l.query} {
    font-size: ${(props) => (props.large ? "20px" : "16px")};
    height: ${(props) => (props.address ? "45px" : "auto")};
    line-height: ${(props) => (props.address ? "22.5px" : "auto")};
    width: ${(props) => (props.from ? "200px" : "auto")};
  }
`;

export const SubText = styled.p`
  color: ${(props) => props.theme.Colors.LabelText};
  font-family: ${(props) => props.theme.Fonts.Poppins};
  font-weight: 600;
  margin: 0;
  font-size: 10.4px;
`;

const Note = styled.p`
  color: ${(props) => props.theme.Colors.HeaderText};
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  font-weight: 600;
  margin-top: 20px;
  font-size: 11.2px;
  @media ${(props) => props.theme.MediaQueries.l.query} {
    font-size: 12.8px;
  }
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
    border-bottom: 1px solid #4198ff; 
  }
`;

const RailwayImage = styled.img`
  margin: ${(props) => (props.right ? "0 10px 0 0" : "0 0 0 10px")};
`;

const Icons = styled.div`
  margin: -2px 10px 0 0;
  & box-icon {
    fill: ${(props) => (props.reject ? "#FE5D5D" : "#00c013")};
  }
`;

const WidthDiv = styled.div`
  width: 47%;
`;

const Empty = styled.div`
  /* @media ${(props) => props.theme.MediaQueries.l.query} {
    min-width: 590px;
  }
  @media ${(props) => props.theme.MediaQueries.xl.query} {
    min-width: 800px;
  } */
`;

const EmptyImg = styled.div`
  width: 200px;
  margin: 0 auto;
  display: flex;
  justify-content: center;
  @media ${(props) => props.theme.MediaQueries.l.query} {
    width: 300px;
  }
`;

const EmptyMsg = styled.p`
  text-align: center;
  font-family: ${(props) => props.theme.Fonts.Inter};
  font-size: 14px;
  color: ${(props) => props.theme.Colors.LabelText};
`;

const OptionListDiv = styled.ul`
  position: absolute;
  background-color: none;
  width: 220px;
  z-index: 0;
  display: none;
  text-align: left;
  margin-left: -180px;
  transition: all 0.1s;
`;

const Options = styled.div`
  &.disabled {
    display: none;
  }
  cursor: pointer;
  position: absolute;
  bottom: 55px;
  & box-icon {
    fill: ${(props) => props.theme.Colors.PlaceholderText};
    font-size: 12.8px;
  }
  @media ${(props) => props.theme.MediaQueries.m.query} {
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
  }

  &:hover ${OptionListDiv} {
    display: block;
  }
`;

const OptionList = styled.li`
  position: relative;
  color: ${(props) => props.theme.Colors.LabelText};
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
  & box-icon {
    height: 16px;
    width: auto;
    margin-right: 12px;
  }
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
  color: ${(props) => props.theme.Colors.HeaderText};
  &.delete {
    color: #ff5d61;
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

const RailwayUser = () => {
  const stations = (Line) => {
    if (stationList[Line]) return stationList[Line];
    else return [];
  };

  const [loading, setLoading] = useState(false);
  const [toggle, setToggle] = useState(true);
  const [page, setPage] = useState(1);
  const pageChange = (pageNo) => {
    setPage(pageNo);
  };
  const [railwayForm, setRailwayForm] = useState({
    previousConcessionId: "",
    line: "",
    from: "",
    journeyClass: "",
    address: "",
  });
  // const [railwayForm, setRailwayForm] = useState({
  //   line: "",
  //   to: "",
  //   journeyClass: "",
  //   address: "",
  // });

  const [application, setApplication] = useState([]);
  const [applicationPage, setApplicationPage] = useState();
  const [buttonPop, setButtonPop] = useState(false);
  const [showModel, setShowModel] = useState(false);
  const [renewal, setRenewal] = useState(false);
  const handleChange = (name) => (event) => {
    setRailwayForm({ ...railwayForm, [name]: event.target.value });
  };

  const create = () => {
    // if (railwayForm.previousConcessionId.trim() !== "") {
    //   setLoading(true);
    //   createApplication({
    //     previousConcessionId: railwayForm.previousConcessionId.trim()
    //   })
    //   .then((data) => {
    //     if(data.data.success){
    //       toast.success(data.data.message, {autoClose: 1000});
    //       setRailwayForm({
    //         previousConcessionId: "",
    //         line: "",
    //         from: "",
    //         journeyClass: "",
    //         address: ""
    //       });
    //       setToggle(true);
    //     }
    //     setLoading(false);
    //   })
    //   .catch((err) => {
    //     toast.warn(err.response?.data?.message || "Something went wrong");
    //     setLoading(false);
    //   });
    //   return;
    // }

    if(renewal && !railwayForm.previousConcessionId){
      toast.warn("Please enter Concession ID");
      return false;
    }

    if (!constant.line.includes(railwayForm.line)) {
      toast.warn("Please select the railway line");
      return false;
    } else if (!railwayForm.from) {
      toast.warn("Please select the from destination");
      return false;
      // else if (!railwayForm.to) {
      //   toast.warn("Please select the from destination");
      //   return false;
    } else if (!railwayForm.journeyClass) {
      toast.warn("Please select a class");
      return false;
    } else if (!railwayForm.address.trim()) {
      toast.warn("Please enter the address");
      return false;
    }
    setLoading(true);
    createApplication(railwayForm)
      .then((data) => {
        if (data.data.success) {
          toast.success(data.data.message, { autoclose: 1000 });
          setRailwayForm({
            previousConcessionId: "",
            line: "",
            from: "",
            journeyClass: "",
            address: "",
          });
          // setRailwayForm({
          //   line: "",
          //   to: "",
          //   journeyClass: "",
          //   address: "",
          // });
          setToggle(true);
        }
        setLoading(false);
      })
      .catch((err) => {
        toast.warn(err.response.data.message);
        setLoading(false);
      });
  };

  const statusImage = (data) => {
    if (data.status === "Pending")
      return <RailwayImage src={Pending} alt="Pending" right />;
    else if (data.status === "Accepted")
      return <RailwayImage src={Delivered} right alt="Delivered" />;
    else if (data.status === "Rejected")
      return (
        <Icons reject>
          <box-icon name="x"></box-icon>
        </Icons>
      );
    else
      return (
        <Icons>
          <box-icon name="package"></box-icon>
        </Icons>
      );
  };

  const handleDelete = () => {
    setLoading(true);
    deleteApplication()
      .then((result) => {
        setLoading(false);
        setButtonPop(false);
        setToggle(true);
        toast.success(result.data.message);
      })
      .catch((err) => {
        toast.warn(err.response.data.message);
      });
  };

  // const handleRenew = (checked) => {
  //   setRenew(checked);
  //   if (checked && application && application.length > 0) {
  //     const latestApplication = application.reduce((latest, current) => {
  //       return new Date(current.createdAt) > new Date(latest.createdAt) ? current : latest;
  //     }, application[0]);
  //     setRailwayForm({
  //       line: latestApplication.line || "",
  //       from: latestApplication.from || "",
  //       journeyClass: latestApplication.journeyClass || "",
  //       address: latestApplication.address || "",
  //     });
  //   }

  //   if(!checked) {
  //     setRailwayForm({
  //       line: "",
  //       from: "",
  //       journeyClass: "",
  //       address: ""
  //     })
  //   }
  // }

  useEffect(() => {
    document.title = `Railway`;
    setLoading(true);
    setToggle(false);
    getMyApplication(page, 4)
      .then((result) => {
        const railway = result.data.data;
        if (railway.applications && railway.applications) {
          setApplication(railway.applications);
          setApplicationPage(railway.totalPage);
        } else {
          setApplication(null);
        }
        setLoading(false);
      })
      .catch(() => {
        setApplication(null);
        setLoading(false);
      });
  }, [toggle, page]);

  return (
    <>
      {loading && <Loader />}
      <RailwayUpdate
        showModel={showModel}
        setShowModel={setShowModel}
        setToggle={setToggle}
      />
      <Hero>
        <Jumbotron disabled label={"Railway Concession"} railway />
      </Hero>
      <MainWrapper>
        <LeftSection>
          <HeaderText>Apply Here</HeaderText>
          <Toggle
            Tag="Renew Concession"
            checked={renewal}
            onChange={() => setRenewal(!renewal)}
          />
          {
            renewal && (
              <>
                <Formlabel>Previous Concession ID</Formlabel>
                <StyledFormData 
                placeholder="Enter Concession ID"
                value={railwayForm.previousConcessionId}
                onChange={handleChange("previousConcessionId")}
                required/>
              </>
            )
          }
          <Formlabel>Railway line</Formlabel>
          <Dropdown onChange={handleChange("line")} value={railwayForm.line}>
            <option value="" disabled>
              Select the Railway Line
            </option>
            <option value="Western">Western</option>
            <option value="Central">Central</option>
            <option value="Harbour">Harbour</option>
            <option value="TransHarbour">TransHarbour</option>
            <option value="Uran">Uran</option>
            <option value="VasaiRoha">Vasai-Roha</option>
          </Dropdown>
          <Formlabel>From</Formlabel>
          <Dropdown onChange={handleChange("from")} value={railwayForm.from}>
            <option value="" disabled>
              From
            </option>
            {stations(railwayForm.line).map((item) => {
              return (
                <option value={item} key={item}>
                  {item}
                </option>
              );
            })}
          </Dropdown>
          {/* <Formlabel>from</Formlabel>
          <Dropdown disabled value="Nerul">
            <option value="Nerul" disabled>
              Nerul
            </option>
          </Dropdown> */}
          <Formlabel>To</Formlabel>
          <Dropdown disabled value="Nerul">
            <option value="Nerul" disabled>
              Nerul
            </option>
          </Dropdown>
          {/* <Formlabel>to</Formlabel>
          <Dropdown onChange={handleChange("to")} value={railwayForm.to}>
            <option value="" disabled>
              to
            </option>
            {stations(railwayForm.line).map((item) => {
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
              <Dropdown disabled value="Quarterly">
                <option value="Quarterly" disabled>
                  Quarterly
                </option>
              </Dropdown>
            </WidthDiv>
            <WidthDiv>
              <Formlabel>Class</Formlabel>
              <Dropdown
                onChange={handleChange("journeyClass")}
                value={railwayForm.journeyClass}
              >
                <option value="" disabled>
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
            value={railwayForm.address}
          />
          <Note>
            Note: Name, PRN, Branch, Year and DOB will be collected from your
            profile
          </Note>
          <ApplyButton onClick={create}>Apply</ApplyButton>
        </LeftSection>
        <RightSection>
          <HeaderText>Your Application</HeaderText>
          {application && application.length !== 0 ? (
            <>
              <Wrapper>
                {application.map((data, index) => {
                  return (
                    <Card key={index}>
                      <RailwayCard>
                        <FlexDiv>
                          <FlexDiv>
                            <SubText>FROM -----------</SubText>
                            <RailwayImage src={Railway} alt="Railway" />
                          </FlexDiv>
                          <FlexDiv>
                            <SubText>TO</SubText>
                            <Options
                              className={
                                data.status !== "Pending"
                                  ? "disabled"
                                  : "enabled"
                              }
                            >
                              <box-icon name="dots-vertical-rounded"></box-icon>
                              <OptionListDiv>
                                <OptionList onClick={() => setShowModel(true)}>
                                  <box-icon
                                    type="solid"
                                    name="pencil"
                                  ></box-icon>
                                  <OptionContent>
                                    Edit Application
                                  </OptionContent>
                                </OptionList>
                                <OptionList
                                  type="submit"
                                  onClick={() => setButtonPop(true)}
                                  className="delete"
                                >
                                  <box-icon
                                    type="solid"
                                    name="trash-alt"
                                  ></box-icon>
                                  <OptionContent className="delete">
                                    Delete Application
                                  </OptionContent>
                                </OptionList>
                              </OptionListDiv>
                            </Options>
                          </FlexDiv>
                        </FlexDiv>

                        <FlexDiv>
                          <Text large address from>
                            {data.from}
                          </Text>
                          <Text large address>
                            {data.to}
                          </Text>
                        </FlexDiv>
                        <FlexDiv>
                          <SubText>PERIOD</SubText>
                          <SubText>CLASS</SubText>
                        </FlexDiv>
                        <FlexDiv>
                          <Text>{data.period}</Text>
                          <Text>{data.journeyClass}</Text>
                        </FlexDiv>
                        <SubText>ADDRESS</SubText>
                        <Text address>{data.address}</Text>
                        <SubText>DATE</SubText>
                        <Text>{new Date(data.createdAt).toDateString()}</Text>
                      </RailwayCard>
                      <RailwayCard down>
                        <FlexDiv center>
                          {statusImage(data)}
                          <Text center>{data.status}</Text>
                        </FlexDiv>
                      </RailwayCard>
                    </Card>
                  );
                })}
                {buttonPop && (
                  <Popup
                    trigger={buttonPop}
                    setTrigger={setButtonPop}
                    type="Application"
                    deletes={() => handleDelete()}
                  />
                )}
              </Wrapper>

              <Pagination
                pageChange={pageChange}
                totalPages={applicationPage}
                page={page}
              />
            </>
          ) : (
            <Empty>
              <EmptyImg>
                <img src={empty} alt="Empty"></img>
              </EmptyImg>
              <EmptyMsg>No Application</EmptyMsg>
            </Empty>
          )}
        </RightSection>
      </MainWrapper>
    </>
  );
};

export default RailwayUser;
