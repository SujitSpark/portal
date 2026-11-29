import React, { useState, useEffect, useRef } from "react";
import { jsPDF } from "jspdf";
import styled from "styled-components";
import Loader from "../Components/CommonComponents/Loader";
import Jumbotron from "../Components/CommonComponents/Jumbotron";
import Pagination from "../Components/CommonComponents/Pagination";
import Printer from "../Images/printer.svg";
import empty from "../Images/CommonComponents/Empty.svg";
import {
  getAllApplication,
  acceptApplication,
  rejectApplication,
  deliveredApplication,
  getDeliveredApplication,
  createNotificationAccepted,
  createNotification
} from "../Services/railway";
import { toast } from "react-toastify";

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
  margin: 0 auto;
  padding: 0 15px;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    max-width: 740px;
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    max-width: 900px;
    padding-left: 58px;
  }
  @media ${(props) => props.theme.MediaQueries.xl.query} {
    max-width: 1100px;
  }
  @media ${(props) => props.theme.MediaQueries.xxl.query} {
    max-width: 1400px;
  }
`;

const Tabs = styled.div`
  display: flex;
  justify-content: center;
  padding-bottom: 10px;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    justify-content: start;
  }
`;

const Tab = styled.div`
  font-size: 14px;
  margin: 0 10px;
  border: none;
  background: ${(props) => props.theme.Colors.PageBg};
  color: ${(props) => props.theme.Colors.BlogAuthor};
  font-family: ${(props) => props.theme.Fonts.Poppins};
  &:hover {
    color: ${(props) => props.theme.Colors.GithubBg};
  }
  &.active-tabs {
    color: ${(props) => props.theme.Colors.GithubBg};
  }
  @media ${(props) => props.theme.MediaQueries.m.query} {
    padding: 10px 20px 10px 0;
    width: fit-content;
    font-size: 20px;
    font-weight: 600;
    &.tabs {
      padding: 15px;
    }
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    padding: 0 40px 10px 0;
    &.tabs {
      padding: 15px 15px 15px 0;
    }
  }
  &.active-tabs {
    border-bottom: 0 solid transparent;
  }
  &.tabs {
    padding: 0 0 15px;
    cursor: pointer;
    box-sizing: content-box;
    position: relative;
    outline: none;
  }
  &.active-tabs::after {
    content: "";
    position: absolute;
    top: 25px;
    left: 50%;
    transform: translateX(-50%);
    width: 45px;
    height: 2px;
    //normal
    background: #83ccff;
    border: 1px solid #83ccff;
    border-radius: 18px;
    @media ${(props) => props.theme.MediaQueries.m.query} {
      top: 35px;
    }
  }
`;

const Wrapper = styled.div`
  width: 100%;
  padding-bottom: 30px;
  padding-top: 20px;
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

const ApplicationDiv = styled.div`
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    justify-content: start;
  }
`;

const RailwayCard = styled.div`
  border: 1px solid ${(props) => props.theme.Colors.BellIcon};
  border-radius: 20px;
  min-width: 280px;
  max-width: 310px;
  margin: 0 10px 30px;
  height: fit-content;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    margin-right: 30px;
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    margin-right: 60px;
    min-width: 330px;
  }
  @media ${(props) => props.theme.MediaQueries.xl.query} {
    margin-right: 100px;
  }
`;

const SubCard = styled.div`
  border-radius: 20px;
  max-width: 310px;
  padding: 16px;
`;

export const Text = styled.p`
  color: ${(props) => props.theme.Colors.BlogAuthor};
  font-family: ${(props) =>
    props.empty
      ? `${props.theme.Fonts.Inter}`
      : `${props.theme.Fonts.Poppins}`};
  font-weight: 600;
  margin: ${(props) => (props.center ? "0" : "4.8px 0 24px 0")};
  font-size: 12.8px;
  text-align: ${(props) => (props.center ? "center" : "none")};
  height: ${(props) => (props.fixed ? "20px" : "auto")};
  width: ${(props) => (props.width ? "165px" : "auto")};
  text-overflow: ${(props) => (props.address ? "ellipsis" : "none")};
  overflow: hidden; 
  @media ${(props) => props.theme.MediaQueries.l.query} {
    font-size: 16px;
    line-height: 20px;
    height: ${(props) => (props.fixed ? "40px" : "auto")};
    width: ${(props) => (props.width ? "200px" : "auto")};
  }
`;

export const Header = styled.p`
  color: ${(props) => props.theme.Colors.BlogAuthor};
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  font-weight: 600;
  font-size: 19.2px;
  margin: ${(props) => (props.mb ? "0 0 20px 0" : "0")};
`;

export const SubText = styled.p`
  color: ${(props) => props.theme.Colors.LabelText};
  font-family: ${(props) => props.theme.Fonts.Poppins};
  font-weight: 600;
  margin: 0;
  font-size: 10.4px;
`;

const FlexDiv = styled.div`
  display: flex;
  flex-direction: ${(props) => (props.column ? "column" : "row")};
  justify-content: ${(props) => (props.start ? "space-between" : "center")};
  align-items: center;
`;

const BtnCheck = styled.a`
  display: flex;
  align-items: center;
  cursor: pointer;
  color: ${(props) => (props.reject ? "#FE5D5D" : "#00c013")};
  border: 0.8px solid ${(props) => (props.reject ? "#FE5D5D" : "#00c013")};
  background: ${(props) => props.theme.Colors.PageBg};
  border-radius: 25px;
  padding: 5px 15px;
  font-size: 14px;
  font-weight: 600;
  margin-right: 10px;
  font-family: ${(props) => props.theme.Fonts.Inter};
  & box-icon {
    fill: ${(props) => (props.reject ? "#FE5D5D" : "#00c013")};
  }
`;

const DownloadDiv = styled.div`
  background: ${(props) => props.theme.Colors.PlaceholderBg};
  cursor: ${(props) => (props.pointer ? "pointer" : "default")};
  padding: 20px 30px;
  border-radius: 0 0 20px 20px;
  display: flex;
  justify-content: center;
  align-items: center;
`;

const RailwayImage = styled.img`
  cursor: pointer;
  height: 25px;
  width: auto;
  margin-right: 10px;
`;

const Download = styled.p`
  cursor: pointer;
  color: #4198ff;
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  font-weight: 600;
  font-size: 12.8px;
`;

const Line = styled.hr`
  margin: 0;
  border: 0.8px solid ${(props) => props.theme.Colors.LabelText};
`;

const SubDiv = styled.div`
  width: 120px;
`;

export const FormData = styled.input`
  width: 100%;
  height: 30px;
  border: 0.7px solid ${(props) => props.theme.Colors.PlaceholderBorder};
  font-family: ${(props) => props.theme.Fonts.Inter};
  box-sizing: border-box;
  border-radius: 10px;
  font-size: 0.8em;
  margin-right: 10px;
  padding-left: 10px;
  color: ${(props) => props.theme.Colors.PlaceholderText};
  background-color: ${(props) => props.theme.Colors.PlaceholderBg};
  &:focus {
    outline: none;
    color: ${(props) => props.theme.Colors.PlaceholderText};
    border: 1px solid ${(props) => props.theme.Colors.PlaceholderBorder};
  }
  @media ${(props) => props.theme.MediaQueries.s.query} {
    width: ${(props) => (props.date ? "95%" : "100%")};
  }
`;

const Empty = styled.div`
  @media ${(props) => props.theme.MediaQueries.l.query} {
    min-width: 590px;
  }
  @media ${(props) => props.theme.MediaQueries.xl.query} {
    min-width: 800px;
  }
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

const RailwayAdmin = () => {
  const [loading, setLoading] = useState(false);
  const [formNo, setFormNo] = useState("");
  const [toggleState, setToggleState] = useState(1);
  const [status, setStatus] = useState("Pending");
  const [searchData, setSearchData] = useState("");
  const [concession, setConcession] = useState([]);
  const [totalPages, setTotalPages] = useState(0);
  const [bool, setBool] = useState(false);
  const [printId, setId] = useState(0);
  const [page, setPage] = useState(1);
  const [value, setValue] = useState(false);

  const doc = new jsPDF({
    orientation: "l",
    unit: "px",
    format: "a4",
  });
  const printFun = (printData) => {
    let dob = new Date(printData.applicant.dob);
    let todayDate = new Date();
    let diff = Math.round(todayDate.getTime() - dob.getTime());
    let day = 1000 * 60 * 60 * 24;
    let days = Math.round(diff / day);
    let months = Math.floor(days / 30.416);
    let years = Math.floor(days / 365);
    months = Math.round(months % 12);
    doc.setFontSize(12);
    doc.setFont("Times New Roman");
    doc.text(
      `${new Date(printData.applicant.dob).getDate()}/${
        new Date(printData.applicant.dob).getMonth() + 1
      }/${new Date(printData.applicant.dob).getFullYear()}`,
      482,
      125
    );
    doc.text(
      `${new Date(printData.applicant.dob).getDate()}/${
        new Date(printData.applicant.dob).getMonth() + 1
      }/${new Date(printData.applicant.dob).getFullYear()}`,
      50,
      58
    );
    doc.text(
      `${printData.applicant.year}/${printData.applicant.branch}`,
      50,
      48
    );
    doc.text(
      `${new Date(printData.applicant.dob).getDate()}/${
        new Date(printData.applicant.dob).getMonth() + 1
      }/${new Date(printData.applicant.dob).getFullYear()}`,
      275,
      58
    );
    doc.text(
      `${printData.applicant.year}/${printData.applicant.branch}`,
      275,
      48
    );
    doc.text(printData.applicant.name, 135, 115);
    // doc.text(printData.formNumber, 160, 248);
    // doc.text(printData.journeyClass, 85, 180).setFontSize(11);
    // doc.text(printData.period, 104, 180).setFontSize(8);
    // doc.text(printData.address, 141, 170, { maxWidth: 36 }).setFontSize(12);
    doc.text(printData.journeyClass, 85, 180).setFontSize(11);
    doc.text(printData.period, 104, 180).setFontSize(13);
    doc.text(printData.from, 145, 180).setFontSize(10);
    doc.text(printData.address, 145, 200, { maxWidth: 50 }).setFontSize(13);
    
    // doc.text("Nerul", 185, 180);
    doc.text("SIES GST, Nerul", 130, 345);
    doc.text(
      `${new Date().getDate()}/${
        new Date().getMonth() + 1
      }/${new Date().getFullYear()}`,
      140,
      370
    );
    doc.text(printData.applicant.name, 273, 111);
    doc.text(JSON.stringify(years), 237, 125);
    doc.text(JSON.stringify(months), 271, 125);
    doc.text(printData.journeyClass, 215, 180).setFontSize(11);
    // doc.text(printData.to, 225, 175).setFontSize(11);
    doc.text(printData.period, 255, 175);
    doc.text(printData.from, 315, 175, { maxWidth: 50 }).setFontSize(11);
    doc.text("Nerul", 385, 175);
    doc.text(printData.previousConcessionId, 510,200);
    // doc.text("Nerul", 105, 195);
    // doc.text(printData.address, 155, 195, { maxWidth: 35});
    // doc.text(printData.formNumber, 450, 180);
    // doc.text(branch(printData.applicant.branch), 370, 165);
    // doc.text("4 Years", 400, 178);
    // doc.text("8 hours", 415, 185);
    doc.text(
      `${new Date().getDate()}/${
        new Date().getMonth() + 1
      }/${new Date().getFullYear()}`,
      246,
      243
    );
    doc.autoPrint({ variant: "non-conform" });
    window.open(doc.output("bloburl"), "_blank");
  };

  useEffect(() => {
    if (bool) {
      getDeliveredApplication(printId)
        .then((res) => {
          printFun(res.data.data);
        })
        .catch((err) => {
          toast.warn("Something went wrong, Please try again later");
        });
      setBool(false);
    }
  }, [bool]);

  const branch = (br) => {
    if (br === "IT") return "Information Technology Engineering";
    if (br === "CE") return "Computer Engineering";
    if (br === "ME") return "Mechanical Engineering";
    if (br === "EXTC") return "Electronics And Telecommunication Engineering";
    if (br === "ECS") return "Electronics and Computer Science Engineering";
    if (br === "PPT") return "Printing And Packaging Engineering";
    if (br === "AIDS")
      return "Artificial Intelligence and Data Science Engineering";
    if (br === "AIML")
      return "Artificial Intelligence and Machine Learning Engineering";
    if (br === "CSE") return "Computer Science Engineering";
  };

  const pageChange = (pageNo) => {
    setPage(pageNo);
  };

  const acceptConcession = (id) => {
    acceptApplication(id).then((data) => {
      toast.success(data.data.message);
      if (data){
        createNotificationAccepted(data).then((result) => {
          if (result.data.success) {
          // console.log("succesful");
          }
        });
    }
    });
  };

  const rejectConcession = (id) => {
    rejectApplication(id).then((data) => {
      toast.success(data.data.message);
    });
  };

  const deliveredConcession = (id, form) => {
    if (!form.trim()) {
      toast.warn("Please provide form number to the application");
      return false;
    }

    deliveredApplication(id, form).then((data) => {
      printFun(data.data.data);
      toast.success(data.data.message);
      if (data){
        createNotification(data).then((result) => {
          if (result.data.success) {
          // console.log("succesful");
          }
        });
    }
    });
  };

  const HandleFormNo = (id) => {
    if (id !== "") return <Header>{id}</Header>;
    else return <Header> - </Header>;
  };

  useEffect(() => {
    document.title = `Railway | Admin`;
    setLoading(true);
    setValue(false);
    getAllApplication(searchData, status, page)
      .then((result) => {
        if (result.data.success === true) {
          const railway = result.data.data;
          setConcession(railway.searchData);
          setTotalPages(railway.totalPage);
        } else if (searchData) {
          setConcession([]);
          toast.warn("No results found");
        } else {
          setConcession([]);
        }
        setLoading(false);
      })
      .catch((err) => {
        setLoading(false);
        toast.warn("Something went wrong, Please try again later");
      });
  }, [status, searchData, page, value]);
  return (
    <>
      {loading && <Loader />}
      <Hero>
        <Jumbotron
          label={"Railway Concession"}
          placeholder={"Enter student's name"}
          setSearch={setSearchData}
          downYellow={true}
          ButtonTxt="Download"
          railway
        />
      </Hero>
      <MainWrapper>
        <Tabs>
          <Tab
            className={toggleState === 1 ? "tabs active-tabs" : "tabs"}
            onClick={() => {
              setToggleState(1);
              setStatus("Pending");
            }}
          >
            Pending
          </Tab>
          <Tab
            className={toggleState === 2 ? "tabs active-tabs" : "tabs"}
            onClick={() => {
              setToggleState(2);
              setStatus("Accepted");
            }}
          >
            Accepted
          </Tab>
          <Tab
            className={toggleState === 3 ? "tabs active-tabs" : "tabs"}
            onClick={() => {
              setToggleState(3);
              setStatus("Delivered");
            }}
          >
            Delivered
          </Tab>
          <Tab
            className={toggleState === 4 ? "tabs active-tabs" : "tabs"}
            onClick={() => {
              setToggleState(4);
              setStatus("Rejected");
            }}
          >
            Rejected
          </Tab>
        </Tabs>

        <Wrapper className={toggleState === 1 ? "active-content" : "content"}>
          {concession.length !== 0 ? (
            <>
              <ApplicationDiv>
                {concession.map((data, index) => (
                  <RailwayCard key={index}>
                    <SubCard>
                      <SubText>NAME</SubText>
                      <Text>{data.applicant.name}</Text>
                      <SubText>ADDRESS</SubText>
                      <Text address fixed>{data.address}</Text>
                      <FlexDiv start>
                        <div>
                          <SubText>PRN</SubText>
                          <Text>{data.applicant.prn}</Text>
                        </div>
                        <div>
                          <SubText>YEAR</SubText>
                          <Text>{data.applicant.year}</Text>
                        </div>
                        <div>
                          <SubText>BRANCH</SubText>
                          <Text>{data.applicant.branch}</Text>
                        </div>
                      </FlexDiv>
                    </SubCard>
                    <Line />
                    <SubCard>
                      <Header mb>Ticket Detail</Header>
                      <FlexDiv start>
                        <div>
                          <SubText>FROM/TO</SubText>
                          <Text fixed width>
                            {data.from} - {data.to}
                          </Text>
                        </div>
                        <SubDiv>
                          <SubText>DATE</SubText>
                          <Text fixed unset>{`${new Date(
                            data.createdAt
                          ).getDate()}/${
                            new Date(data.createdAt).getMonth() + 1
                          }/${new Date(data.createdAt).getFullYear()}`}</Text>
                        </SubDiv>
                      </FlexDiv>
                      <FlexDiv start>
                        <div>
                          <SubText width>PERIOD</SubText>
                          <Text width>{data.period}</Text>
                        </div>
                        <SubDiv>
                          <SubText>CLASS</SubText>
                          <Text>{data.journeyClass}</Text>
                        </SubDiv>
                      </FlexDiv>
                    </SubCard>
                    <Line />
                    <DownloadDiv>
                      <FlexDiv>
                        <BtnCheck
                          onClick={() => {
                            acceptConcession(data._id);
                            setValue(true);
                          }}
                        >
                          Accept
                          <box-icon name="check"></box-icon>
                        </BtnCheck>
                        <BtnCheck
                          onClick={() => {
                            rejectConcession(data._id);
                            setValue(true);
                          }}
                          reject
                        >
                          Reject
                          <box-icon name="x"></box-icon>
                        </BtnCheck>
                      </FlexDiv>
                    </DownloadDiv>
                  </RailwayCard>
                ))}
              </ApplicationDiv>
              <Pagination
                pageChange={pageChange}
                totalPages={totalPages}
                page={page}
              />
            </>
          ) : (
            <Empty>
              <EmptyImg>
                <img src={empty} alt="Empty"></img>
              </EmptyImg>
              <EmptyMsg>No Pending Application</EmptyMsg>
            </Empty>
          )}
        </Wrapper>

        <Wrapper className={toggleState === 2 ? "active-content" : "content"}>
          {concession.length !== 0 ? (
            <>
              <ApplicationDiv>
                {concession.map((data, index) => (
                  <RailwayCard key={index}>
                    <SubCard>
                      <SubText>NAME</SubText>
                      <Text>{data.applicant.name}</Text>
                      <SubText>ADDRESS</SubText>
                      <Text address fixed>
                        {data.address}
                      </Text>
                      <FlexDiv start>
                        <div>
                          <SubText>PRN</SubText>
                          <Text>{data.applicant.prn}</Text>
                        </div>
                        <div>
                          <SubText>YEAR</SubText>
                          <Text>{data.applicant.year}</Text>
                        </div>
                        <div>
                          <SubText>BRANCH</SubText>
                          <Text>{data.applicant.branch}</Text>
                        </div>
                      </FlexDiv>
                    </SubCard>
                    <Line />
                    <SubCard>
                      <Header mb>Ticket Detail</Header>
                      <FlexDiv start>
                        <div>
                          <SubText>FROM/TO</SubText>
                          <Text fixed width>
                            {data.from} - {data.to}
                          </Text>
                        </div>
                        <SubDiv>
                          <SubText>DATE</SubText>
                          <Text fixed>{`${new Date(data.createdAt).getDate()}/${
                            new Date(data.createdAt).getMonth() + 1
                          }/${new Date(data.createdAt).getFullYear()}`}</Text>
                        </SubDiv>
                      </FlexDiv>
                      <FlexDiv start>
                        <div>
                          <SubText>PERIOD</SubText>
                          <Text width>{data.period}</Text>
                        </div>
                        <SubDiv>
                          <SubText>CLASS</SubText>
                          <Text>{data.journeyClass}</Text>
                        </SubDiv>
                      </FlexDiv>
                    </SubCard>
                    <Line />
                    <DownloadDiv>
                      <FormData
                        placeholder="Enter Form No."
                        onChange={(e) => {
                          setFormNo(e.target.value);
                        }}
                      />
                      <RailwayImage
                        src={Printer}
                        alt="Printer icon"
                        onClick={() => {
                          deliveredConcession(data._id, formNo);
                          setSearchData("");
                          setValue(true);
                        }}
                      />
                    </DownloadDiv>
                  </RailwayCard>
                ))}
              </ApplicationDiv>
              <Pagination
                pageChange={pageChange}
                totalPages={totalPages}
                page={page}
              />
            </>
          ) : (
            <Empty>
              <EmptyImg>
                <img src={empty} alt="Empty"></img>
              </EmptyImg>
              <EmptyMsg>No Accepted Application</EmptyMsg>
            </Empty>
          )}
        </Wrapper>

        <Wrapper className={toggleState === 3 ? "active-content" : "content"}>
          {concession.length !== 0 ? (
            <>
              <ApplicationDiv>
                {concession.map((data, index) => (
                  <RailwayCard key={index}>
                    <SubCard>
                      <FlexDiv column>
                        {HandleFormNo(data.formNumber)}
                        <SubText>Form no.</SubText>
                      </FlexDiv>
                    </SubCard>
                    <Line />
                    <SubCard>
                      <SubText>NAME</SubText>
                      <Text>{data.applicant.name}</Text>
                      <SubText>ADDRESS</SubText>
                      <Text address fixed>{data.address}</Text>
                      <FlexDiv start>
                        <div>
                          <SubText>PRN</SubText>
                          <Text>{data.applicant.prn}</Text>
                        </div>
                        <div>
                          <SubText>YEAR</SubText>
                          <Text>{data.applicant.year}</Text>
                        </div>
                        <div>
                          <SubText>BRANCH</SubText>
                          <Text>{data.applicant.branch}</Text>
                        </div>
                      </FlexDiv>
                    </SubCard>
                    <Line />
                    <SubCard>
                      <Header mb>Ticket Detail</Header>
                      <FlexDiv start>
                        <div>
                          <SubText>FROM/TO</SubText>
                          <Text fixed width>
                            {data.from} - {data.to}
                          </Text>
                        </div>
                        <SubDiv>
                          <SubText>DATE</SubText>
                          <Text fixed>{`${new Date(data.createdAt).getDate()}/${
                            new Date(data.createdAt).getMonth() + 1
                          }/${new Date(data.createdAt).getFullYear()}`}</Text>
                        </SubDiv>
                      </FlexDiv>
                      <FlexDiv start>
                        <div>
                          <SubText>PERIOD</SubText>
                          <Text width>{data.period}</Text>
                        </div>
                        <SubDiv>
                          <SubText>CLASS</SubText>
                          <Text>{data.journeyClass}</Text>
                        </SubDiv>
                      </FlexDiv>
                    </SubCard>
                    <Line />
                    <DownloadDiv
                      pointer
                      onClick={() => {
                        setId(data._id);
                        setBool(true);
                      }}
                    >
                      <RailwayImage src={Printer} alt="Printer Icon" />
                      <Download>Print</Download>
                    </DownloadDiv>
                  </RailwayCard>
                ))}
              </ApplicationDiv>
              <Pagination
                pageChange={pageChange}
                totalPages={totalPages}
                page={page}
              />
            </>
          ) : (
            <Empty>
              <EmptyImg>
                <img src={empty} alt="Empty"></img>
              </EmptyImg>
              <EmptyMsg>No Delivered Application</EmptyMsg>
            </Empty>
          )}
        </Wrapper>
        <Wrapper className={toggleState === 4 ? "active-content" : "content"}>
          {concession.length !== 0 ? (
            <>
              <ApplicationDiv>
                {concession.map((data, index) => (
                  <RailwayCard key={index}>
                    <SubCard>
                      <SubText>NAME</SubText>
                      <Text>{data.applicant.name}</Text>
                      <SubText>ADDRESS</SubText>
                      <Text>{data.address}</Text>
                      <SubText>PRN</SubText>
                      <Text>{data.applicant.prn}</Text>
                      <SubText>FROM/TO</SubText>
                      <Text>
                        {data.from} - {data.to}
                      </Text>
                      <SubText>PERIOD</SubText>
                      <Text>{data.period}</Text>
                      <SubText>CLASS</SubText>
                      <Text>{data.journeyClass}</Text>
                      <SubText>DATE</SubText>
                      <Text>{`${new Date(data.createdAt).getDate()}/${
                        new Date(data.createdAt).getMonth() + 1
                      }/${new Date(data.createdAt).getFullYear()}`}</Text>
                    </SubCard>
                  </RailwayCard>
                ))}
              </ApplicationDiv>
              <Pagination
                pageChange={pageChange}
                totalPages={totalPages}
                page={page}
              />
            </>
          ) : (
            <Empty>
              <EmptyImg>
                <img src={empty} alt="Empty"></img>
              </EmptyImg>
              <EmptyMsg>No Rejected Application</EmptyMsg>
            </Empty>
          )}
        </Wrapper>
      </MainWrapper>
    </>
  );
};

export default RailwayAdmin;
