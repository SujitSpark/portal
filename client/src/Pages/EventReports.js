import React, { useState, useEffect } from "react";
import styled from "styled-components";
import ReportsImg from "../Images/ReportsImg.jpg";
import empty from "../Images/CommonComponents/Empty.svg";
import Pagination from "../Components/CommonComponents/Pagination";
import SearchBar from "../Components/CommonComponents/BlogsSearchBar";
import Loader from "../Components/CommonComponents/Loader";
import Datepicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { approveReport, getReports, rejectReport } from "../Services/reports";
import { toast } from "react-toastify";
import ReportPopup from "../Components/ReportPopup";
import { useSelector } from "react-redux";

const Container = styled.main`
  max-width: unset;
  padding-right: 0;
  padding-bottom: 0 !important;
  @media ${(props) => props.theme.MediaQueries.l.query} {
    padding-left: 53px;
  }
`;

const JumbotronContainer = styled.div`
  position: relative;
  margin-bottom: 16px;
  width: 100%;
  background-repeat: no-repeat;
  background-size: cover;
  border-radius: 0 0 16px 16px;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    height: 360px;
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    height: 440px;
    border-radius: 0 0 32px 32px;
  }
`;

const JumbotronContent = styled.div`
  padding: 48px 0 48px;
  text-align: center;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    padding-top: 128px;
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    padding-top: 112px;
  }
`;

const HeadingLabel = styled.h1`
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  color: ${(props) => props.theme.Colors.White};
  font-size: 22.4px;
  font-weight: 700;
  text-align: center;
  padding: 0 24px 0;
  margin-bottom: 40px;
  @media ${(props) => props.theme.MediaQueries.s.query} {
    font-size: 25.6px;
  }
  @media ${(props) => props.theme.MediaQueries.m.query} {
    font-size: 28.8px;
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    font-size: 38.4px;
  }
`;

const Search = styled.div`
  display: ${(props) => (props.mobile ? "block" : "none")};
  @media ${(props) => props.theme.MediaQueries.l.query} {
    display: ${(props) => (props.laptop ? "block" : "none")};
  }
`;

const CardWrapper = styled.div`
  margin: 0 auto 30px auto;
  max-width: 300px;
  @media ${(props) => props.theme.MediaQueries.s.query} {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    max-width: 600px;
  }
  @media ${(props) => props.theme.MediaQueries.m.query} {
    position: absolute;
    top: 370px;
    margin-left: auto;
    margin-right: auto;
    left: 0;
    right: 0;
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    top: 440px;
    max-width: 800px;
  }
`;

const Card = styled.div`
  margin-top: 10px !important;
  width: 145px;

  margin: 0 auto;
  height: 100px;
  padding: 15px 0;
  background: ${(props) => props.theme.Colors.NavbarSideNavBg};
  border-radius: 20px;
  box-shadow: 0px 42px 193px rgba(0, 0, 0, 0.06),
    0px 17.1113px 34.9987px rgba(0, 0, 0, 0.0279534),
    0px 9.4682px 3.4133px rgba(0, 0, 0, 0.00917414);
  @media ${(props) => props.theme.MediaQueries.l.query} {
    width: 200px;
    height: 130px;
    margin-top: 0;
  }
`;

const Num = styled.p`
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  margin: 0;
  font-weight: bold;
  font-size: 40px;
  text-align: center;
  color: ${(props) =>
    props.missing
      ? "#FF6779"
      : props.total
        ? "#FFC267"
        : props.submitted
          ? "#00C013"
          : "#8567FF"};
  @media ${(props) => props.theme.MediaQueries.l.query} {
    font-size: 46px;
    padding-top: 0px;
  }
`;

const Text = styled.p`
  font-family: ${(props) => props.theme.Fonts.Inter};
  font-weight: 600;
  font-size: 11px;
  text-align: center;
  margin: 0;
  color: ${(props) => props.theme.Colors.LabelText};
  @media ${(props) => props.theme.MediaQueries.l.query} {
    font-size: 14px;
    margin-top: 10px;
  }
`;

const Heading = styled.h1`
  font-family: ${(props) => props.theme.Fonts.Poppins};
  font-weight: 600;
  font-size: 20px;
  padding-left: 5px;
  color: ${(props) => props.theme.Colors.HeaderText};
  margin-bottom: 20px;
  @media ${(props) => props.theme.MediaQueries.xl.query} {
    font-size: 26px;
    padding-left: 15px;
  }
`;

const FlexDiv = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 60px;
  & box-icon {
    &#info {
      cursor: pointer;
      display: none;
      @media ${(props) => props.theme.MediaQueries.m.query} {
        display: block;
        transform: rotate(180deg);
        fill: #7395a8;
        width: 17px;
        padding-top: 3px;
        margin-left: 10px;
      }
      @media ${(props) => props.theme.MediaQueries.l.query} {
        width: 20px;
        padding-top: 0px;
      }
    }
  }
`;

const Flex = styled.div`
  display: flex;
`;

const Box = styled.ul`
  position: absolute;
  right: 0px;
  top: 30px;
  width: 200px;
  color: white;
  display: none;
  /* &.sortEnable { 
    display: block;
  } */
  background: ${(props) => props.theme.Colors.NavbarSideNavBg};
  box-shadow: 0px 42px 193px rgba(0, 0, 0, 0.06),
    0px 17.1113px 34.9987px rgba(0, 0, 0, 0.0279534),
    0px 9.4682px 3.4133px rgba(0, 0, 0, 0.00917414);
  border-radius: 5px;
  @media ${(props) => props.theme.MediaQueries.xl.query} {
    left: -120px;
  }
`;

const Sort = styled.button`
  position: relative;
  cursor: pointer;
  margin-bottom: 20px;
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  font-style: normal;
  font-weight: 500;
  font-size: 14px;
  color: ${(props) => props.theme.Colors.BodyText};
  background-color: ${(props) => props.theme.Colors.PageBg};
  border: 1px solid ${(props) => props.theme.Colors.PlaceholderBorder};
  box-sizing: border-box;
  border-radius: 6px;
  padding-top: 5px;
  margin-right: 10px;
  display: flex;
  & box-icon {
    fill: ${(props) => props.theme.Colors.BodyText};
    width: 20px;
    height: 20px;
  }
  @media ${(props) => props.theme.MediaQueries.xl.query} {
    margin-right: 15px;
  }
  &:hover ${Box} {
    display: block;
  }
`;

const Wrap = styled.div`
  max-width: 1300px;
  margin: 0 auto;
  padding-left: 15px;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    margin-top: 150px;
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    padding-left: 15px;
  }
  @media ${(props) => props.theme.MediaQueries.xl.query} {
    padding-left: 0;
  }
`;

const List = styled.li`
  font-family: ${(props) => props.theme.Fonts.Inter};
  font-style: normal;
  font-weight: 500;
  font-size: 13px;
  line-height: 22px;
  display: flex;
  color: ${(props) => props.theme.Colors.HeaderText};
  &:hover {
    background-color: ${(props) => props.theme.Colors.PlaceholderBorder};
  }
  padding: 10px 40px 10px 20px;
  &.last {
    padding-bottom: 10px;
  }
  cursor: pointer;
`;

const Form = styled.form`
  flex-direction: row;
  display: flex;
  justify-content: center;
  padding: 0 16px 0;
`;

const SearchBox = styled.div`
  position: relative;
  background-color: rgba(255, 255, 255, 0.12);
  border: 1px solid transparent;
  padding: 10px 10px 10px 40px;
  border-radius: 100px;
`;

const Input = styled.input`
  &:focus {
    outline: none;
    border-bottom: 1px solid #bde7ff;
  }

  max-width: 320px;
  /* height: 48px; */
  border: none;
  font-size: 16px;
  border-top: none;
  border-left: none;
  border-right: none;
  padding: 3px 0 2px 0;
  border-bottom: 1px solid #ffffff;

  width: ${(props) => (props.event ? "160px" : "128px")};
  color: ${(props) => props.theme.Colors.FooterTextPrimary};
  background-color: transparent;
  @media ${(props) => props.theme.MediaQueries.xl.query} {
    width: ${(props) => (props.event ? "208px" : "160px")};
  }

  &::placeholder {
    color: #ffffff;
  }
`;

const Parameter = styled.h1`
  font-family: ${(props) => props.theme.Fonts.Inter};
  font-style: normal;
  font-weight: 500;
  font-size: 14px;
  color: #ffffff;
  text-align: left;
`;

const Button = styled.button`
  color: ${(props) => props.theme.Colors.White};
  border-radius: 40px;
  padding: 0.3;
  border: none;
  max-width: 160px;
  width: 112px;
  height: 54.4px;
  font-size: 16px;
  font-weight: 500;
  background-color: #ff9f0f;
  & box-icon {
    fill: ${(props) => props.theme.Colors.White};
  }
`;

const Select = styled.select`
  width: 224px;
  cursor: pointer;
  color: #ffffff;
  background-color: transparent;
  /* height: 48px; */
  padding: 3px 0 3px 0;
  border: none;
  &:focus {
    outline: none;
  }
  font-size: 16px;
  & option {
    background-color: #82ab2c;
  }
`;

const Div = styled.div`
  margin-right: 15px;
  display: flex;
  flex-direction: column;
  justify-content: space-around;
  @media ${(props) => props.theme.MediaQueries.xl.query} {
    margin-right: 30px;
  }
`;

const Wrapper = styled.div`
  overflow-x: auto;
  margin-bottom: 32px;
  margin-right: 10px;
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

const MainTable = styled.table`
  max-width: 1300px;
  margin: 0 auto;
  /* margin-right: 5px; */
  border: 1px solid ${(props) => props.theme.Colors.PlaceholderBorder};
`;

const ReportsHeader = styled.th`
  color: ${(props) => props.theme.Colors.Blackwhite};
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  border-bottom: 1px solid ${(props) => props.theme.Colors.Blackwhite};
  text-align: ${(props) => (props.center ? "center" : "left")};
  /* width: 160px; */
  height: 48px;
  font-size: 14px;
  padding-left: 5px;
  font-weight: 600;
  width: ${({ divWidth }) => {
    if (divWidth === "Event") return "168px";
    else if (divWidth === "Team") return "250px";
    else if (divWidth === "Part") return "120px";
    else if (divWidth === "Start") return "190px";
    else if (divWidth === "End") return "190px";
    else if (divWidth === "Status") return "140px";
    else if (divWidth === "Link") return "150px";
    else if (divWidth === "Approval") return "200px";
  }};
  min-width: ${({ divWidth }) => {
    if (divWidth === "Event") return "168px";
    else if (divWidth === "Team") return "250px";
    else if (divWidth === "Part") return "120px";
    else if (divWidth === "Start") return "190px";
    else if (divWidth === "End") return "190px";
    else if (divWidth === "Status") return "140px";
    else if (divWidth === "Link") return "150px";
    else if (divWidth === "Approval") return "200px";
  }};
`;

const ReportsData = styled.td`
  padding-left: 5px;
  color: ${(props) => props.theme.Colors.HeaderText};
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  height: 48px;
  font-size: 14px;
  font-weight: ${(props) => (props.light ? "400" : "600")};
  text-align: ${(props) => (props.center ? "center" : "left")};
  &.status {
    color: ${(props) =>
    props.children === "Submitted" ? " #00c013" : "#FE5D5D"};
  }
  &.flex{
    display: flex;
    justify-content: space-around;
    align-items: center;
  }
`;
const LinkTag = styled.a`
   color: #4198ff;
  font-size: 14px;
  padding: 5px 10px;
  border: 1px solid #4198ff;
  cursor: pointer;
  border-radius: 5px;
  background: none;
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

const ApproveButton = styled.button`
  color: ${(props) => props.theme.Colors.Blackwhite};
  width: 80px;
  height: 30px;
  background: none;
  font-size: 14px;
  padding: 5px 10px;
  border: ${(props) => (props.reject ? "1px solid #FE5D5D" : "1px solid #00c013")};
  cursor: pointer;
  border-radius: 5px;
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
    background: #83ccff;
    border: 1px solid #83ccff;
    border-radius: 18px;
    @media ${(props) => props.theme.MediaQueries.m.query} {
      top: 35px;
    }
  }
`;
const Tabs = styled.div`
  width: 100%;
  display: flex;
  justify-content: space-evenly;
  padding-bottom: 10px;
  max-width: 400px;
  margin: 0 auto;
  @media ${(props) => props.theme.MediaQueries.l.query} {
    justify-content: flex-start;
    margin: unset;
  }
`;

const Content = styled.section`
  display: flex;
  flex-direction: column;
`;

const EventReports = () => {
  const [report, setReport] = useState([]);
  const [toggle, setToggle] = useState(true);
  const [data, setData] = useState({
    name: "",
    teamName: "",
    startDate: "",
    endDate: "",
  });
  const [teamList, setTeamList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [sort, setSort] = useState(1);
  const [totalEvents, setTotalEvents] = useState(0);
  const [submitted, setSubmitted] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [page, setPage] = useState(1);
  const [toggleState, setToggleState] = useState(1);
  const [status, setStatus] = useState("Unapproved");
  const [approvedReports, setApproved] = useState([]);
  const [rejectedReports, setRejected] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [event, setEvent] = useState({
    name: "",
    id: ""
  });
  const [created, setCreated] = useState({})
  const [fest, setFest] = useState({})
  const user = useSelector((state) => state.user);

  const pageChange = (pageNo) => {
    setPage(pageNo);
  };

  const reportStatus = (link) => {
    if (link) {
      return (
        <>
          {/* <ReportsData className="status">Submitted</ReportsData> */}
          <ReportsData center>
            <LinkTag href={link} target="_blank">
              Click Here
            </LinkTag>
          </ReportsData>
        </>
      );
    } else
      return (
        <>
          {/* <ReportsData className="status">Not Submitted</ReportsData> */}
          <ReportsData center light className="status">Not Submitted</ReportsData>
        </>
      );
  };

  const openModal = (index) => {
    setShowModal((index) => !index);
  };

  const acceptReport = (id) => {
    approveReport(id)
      .then((result) => {
        toast.success(result.data.message);
        setToggle(!toggle);
      })
      .catch((err) => {
        toast.warn(err.response.data.message);
      });
  };

  useEffect(() => {
    document.title = "Event | Reports";
    setLoading(true);
    getReports(data, sort, page, toggle)
      .then((result) => {
        if (result.data.data) {
          setReport(result.data.data.unapproved);
          setApproved(result.data.data.approved);
          setRejected(result.data.data.rejected);
          setTeamList(result.data.data.teamList);
          setTotalPages(result.data.data.totalPage);
          setTotalEvents(result.data.data.totalEvents);
          setSubmitted(result.data.data.submitted);
        } else {
          toast.warn("No results found");
          setReport([]);
        }
        setLoading(false);
      })
      .catch((err) => {
        toast.warn(err.response.data.message);
        setLoading(false);
      });
  }, [toggle, sort, page]);

  return (
    <>
      {loading && <Loader />}
      <ReportPopup
        showModal={showModal}
        setShowModal={setShowModal}
        eventName={event.name}
        id={event.id}
        createdBy={created.name}
        fest={fest}
        toggle={toggle}
        setToggle={setToggle}
        setToggleState = {setToggleState}
      />
      <Container>
        <JumbotronContainer
          style={{
            backgroundImage: `url(${ReportsImg})`,
          }}
        >
          <JumbotronContent>
            <HeadingLabel>Event Reports</HeadingLabel>
            <Search mobile>
              <SearchBar
                placeholder="Search for events"
                setSearchData={setData}
                data={data}
                reports
                toggle={toggle}
                setToggle={setToggle}
              />
            </Search>
            <Search laptop>
              <Form>
                <SearchBox>
                  <Flex>
                    <Div>
                      <Parameter>Event Name</Parameter>
                      <Input
                        event
                        placeholder="What is the event?"
                        onChange={(e) =>
                          setData({ ...data, name: e.target.value })
                        }
                      />
                    </Div>
                    <Div>
                      <Parameter>Start Date</Parameter>
                      <Datepicker
                        selected={data.startDate}
                        onChange={(date) =>
                          setData({ ...data, startDate: date })
                        }
                        dateFormat="dd/MM/yyyy"
                        customInput={<Input />}
                        placeholderText="Enter Start Date"
                      />
                    </Div>
                    <Div>
                      <Parameter>End Date</Parameter>
                      <Datepicker
                        selected={data.endDate}
                        onChange={(date) => setData({ ...data, endDate: date })}
                        dateFormat="dd/MM/yyyy"
                        customInput={<Input />}
                        placeholderText="Enter End Date"
                      />
                    </Div>
                    <Div>
                      <Parameter>Team Name</Parameter>
                      <Select
                        onChange={(e) =>
                          setData({ ...data, teamName: e.target.value })
                        }
                      >
                        <option value="" selected>
                          All
                        </option>
                        {teamList.map((item) => {
                          return (
                            <option value={item.name} key={item.name}>
                              {item.name}
                            </option>
                          );
                        })}
                      </Select>
                    </Div>
                    <div>
                      <Button
                        type="submit"
                        onClick={(e) => {
                          e.preventDefault();
                          setToggle(() => !toggle);
                        }}
                      >
                        Search
                      </Button>
                    </div>
                  </Flex>
                </SearchBox>
              </Form>
            </Search>
          </JumbotronContent>
        </JumbotronContainer>
        <CardWrapper>
          <Card>
            <Num submitted>{submitted}</Num>
            <Text>Submitted Reports</Text>
          </Card>
          <Card>
            <Num missing>{totalEvents - submitted}</Num>
            <Text>Missing Reports</Text>
          </Card>
          <Card>
            <Num total>{totalEvents}</Num>
            <Text>Total Events</Text>
          </Card>
        </CardWrapper>
        <Wrap>
          <FlexDiv>
            <Flex>
              <Heading>Event Reports</Heading>
            </Flex>
            <Sort>
              <div>Sort By</div>
              <div>
                <box-icon name="menu-alt-left"></box-icon>
              </div>
              <Box>
                <List onClick={() => setSort(1)}>Sort by: Alphabetical</List>
                <List onClick={() => setSort(2)}>Sort by: Latest</List>
              </Box>
            </Sort>
          </FlexDiv>
          <Tabs>
            <Tab
              className={toggleState === 1 ? "tabs active-tabs" : "tabs"}
              onClick={() => {
                setToggleState(1);
                setStatus("Unapproved");
              }}
              noMargin
            >
              Pending
            </Tab>
            <Tab
              className={toggleState === 2 ? "tabs active-tabs" : "tabs"}
              onClick={() => {
                setToggleState(2);
                setStatus("Approved");
              }}
            >
              Approved
            </Tab>
            <Tab
              className={toggleState === 3 ? "tabs active-tabs" : "tabs"}
              onClick={() => {
                setToggleState(3);
                setStatus("Rejected");
              }}
            >
              Rejected
            </Tab>
          </Tabs>
        </Wrap>

        <Wrapper
          className={toggleState === 1 ? "active-content" : "content"}
        >
          {report.length !== 0 ? (
            <>
              <MainTable>
                <tbody>
                  <tr>
                    <ReportsHeader divWidth="Event">Event Name</ReportsHeader>
                    <ReportsHeader divWidth="Team">
                      Organizing Team
                    </ReportsHeader>
                    <ReportsHeader divWidth="Part">Part of Fest</ReportsHeader>
                    <ReportsHeader divWidth="Start">
                      Event Start Date
                    </ReportsHeader>
                    <ReportsHeader divWidth="End">Event End Date</ReportsHeader>
                    {/* <ReportsHeader divWidth="Status">Status</ReportsHeader> */}
                    <ReportsHeader divWidth="Link" center>
                      Report Link
                    </ReportsHeader>
                    {user.email === "theliteraryteam@siesgst.ac.in" || user.name === "Literary Team" ? null : (
                      <ReportsHeader divWidth="Approval" center>
                        Approval
                      </ReportsHeader>
                    )}
                  </tr>
                  {report.map((report, index) => {
                    return (
                      <tr key={index}>
                        <ReportsData>{report.name}</ReportsData>
                        <ReportsData>{report.createdBy.name}</ReportsData>
                        <ReportsData>{report.fest}</ReportsData>
                        <ReportsData>
                          {new Date(report.eventDates.startDate).toDateString()}
                        </ReportsData>
                        <ReportsData>
                          {report.eventDates.endDate
                            ? new Date(report.eventDates.endDate).toDateString()
                            : "-"}
                        </ReportsData>
                        {reportStatus(report.report)}
                        {user.email === "theliteraryteam@siesgst.ac.in" || user.name === "Literary Team" ? null : (
                          <>
                            {report.report ? (
                              <ReportsData center className="flex">
                                <>
                                  {report.reportStatus !== "Approved" ? (
                                    <ApproveButton
                                      onClick={() => {
                                        acceptReport(report._id);
                                        setToggleState(2);
                                      }}
                                    >
                                      Accept
                                    </ApproveButton>
                                  ) : null}

                                  {report.reportStatus !== "Rejected" ? (
                                    <ApproveButton reject
                                      onClick={() => {
                                        setEvent({
                                          name: report.name,
                                          id: report._id
                                        });
                                        openModal();
                                        setToggle(3);
                                        setCreated(report.createdBy.name);
                                        setFest(report.fest);
                                      }}
                                    >
                                      Reject
                                    </ApproveButton>
                                  ) : null}
                                </>
                              </ReportsData>
                            ) : (
                              <ReportsData center light>--</ReportsData>
                            )}
                          </>
                        )}
                      </tr>
                    );
                  })}
                </tbody>
              </MainTable>
              <Pagination
                pageChange={pageChange}
                totalPages={totalPages.unapprovedPage}
                page={page}
              />
            </>
          ) : (
            <Wrap>
              <Empty>
                <EmptyImg>
                  <img src={empty} alt="Empty"></img>
                </EmptyImg>
                <EmptyMsg>No Reports Uploaded</EmptyMsg>
              </Empty>
            </Wrap>
          )}
        </Wrapper>

        <Wrapper
          className={toggleState === 2 ? "active-content" : "content"}
        >
          {approvedReports.length !== 0 ? (
            <>
              <MainTable>
                <tbody>
                  <tr>
                    <ReportsHeader divWidth="Event">Event Name</ReportsHeader>
                    <ReportsHeader divWidth="Team">
                      Organizing Team
                    </ReportsHeader>
                    <ReportsHeader divWidth="Part">Part of Fest</ReportsHeader>
                    <ReportsHeader divWidth="Start">
                      Event Start Date
                    </ReportsHeader>
                    <ReportsHeader divWidth="End">Event End Date</ReportsHeader>
                    {/* <ReportsHeader divWidth="Status">Status</ReportsHeader> */}
                    <ReportsHeader divWidth="Link" center>
                      Report Link
                    </ReportsHeader>
                    {user.email === "theliteraryteam@siesgst.ac.in" || user.name === "Literary Team" ? null : (
                      <ReportsHeader divWidth="Approval" center>
                        Approval
                      </ReportsHeader>
                    )}
                  </tr>

                  {approvedReports.map((approvedReports, index) => {
                    return (
                      <tr key={index}>
                        <ReportsData>{approvedReports.name}</ReportsData>
                        <ReportsData>{approvedReports.createdBy.name}</ReportsData>
                        <ReportsData>{approvedReports.fest}</ReportsData>
                        <ReportsData>
                          {new Date(approvedReports.eventDates.startDate).toDateString()}
                        </ReportsData>
                        <ReportsData>
                          {approvedReports.eventDates.endDate
                            ? new Date(approvedReports.eventDates.endDate).toDateString()
                            : "-"}
                        </ReportsData>
                        {reportStatus(approvedReports.report)}
                        {user.email === "theliteraryteam@siesgst.ac.in" || user.name === "Literary Team" ? null : (
                          <>
                            {approvedReports.report ? (
                              <ReportsData center className="flex">
                                <>
                                  {approvedReports.reportStatus !== "Approved" ? (
                                    <ApproveButton
                                      onClick={() => {
                                        acceptReport(approvedReports._id);
                                        setToggleState(2);
                                      }}
                                    >
                                      Accept
                                    </ApproveButton>
                                  ) : null}

                                  {approvedReports.reportStatus !== "Rejected" ? (
                                    <ApproveButton reject
                                      onClick={() => {
                                        setEvent({
                                          name: approvedReports.name,
                                          id: approvedReports._id
                                        });
                                        openModal();
                                        setCreated(approvedReports.createdBy);
                                        setFest(approvedReports.fest);
                                        setToggle(3);
                                      }}
                                    >
                                      Reject
                                    </ApproveButton>
                                  ) : null}
                                </>
                              </ReportsData>
                            ) : (
                              <ReportsData center light>--</ReportsData>
                            )}
                          </>
                        )}
                      </tr>
                    );
                  })}

                </tbody>
              </MainTable>
              <Pagination
                pageChange={pageChange}
                totalPages={totalEvents.approvedPage}
                page={page}
              />
            </>
          ) : (
            <Wrap>
              <Empty>
                <EmptyImg>
                  <img src={empty} alt="Empty"></img>
                </EmptyImg>
                <EmptyMsg>No Reports Uploaded</EmptyMsg>
              </Empty>
            </Wrap>
          )}
        </Wrapper>

        <Wrapper
          className={toggleState === 3 ? "active-content" : "content"}
        >
          {rejectedReports.length !== 0 ? (
            <>
              <MainTable>
                <tbody>
                  <tr>
                    <ReportsHeader divWidth="Event">Event Name</ReportsHeader>
                    <ReportsHeader divWidth="Team">
                      Organizing Team
                    </ReportsHeader>
                    <ReportsHeader divWidth="Part">Part of Fest</ReportsHeader>
                    <ReportsHeader divWidth="Start">
                      Event Start Date
                    </ReportsHeader>
                    <ReportsHeader divWidth="End">Event End Date</ReportsHeader>
                    {/* <ReportsHeader divWidth="Status">Status</ReportsHeader> */}
                    <ReportsHeader divWidth="Link" center>
                      Report Status
                    </ReportsHeader>
                    {user.email === "theliteraryteam@siesgst.ac.in" || user.name === "Literary Team" ? null : (
                      <ReportsHeader divWidth="Approval" center>
                        Approval
                      </ReportsHeader>
                    )}
                  </tr>

                  {rejectedReports.map((rejectedReports, index) => {
                    return (
                      <tr key={index}>
                        <ReportsData>{rejectedReports.name}</ReportsData>
                        <ReportsData>{rejectedReports.createdBy.name}</ReportsData>
                        <ReportsData>{rejectedReports.fest}</ReportsData>
                        <ReportsData>
                          {new Date(rejectedReports.eventDates.startDate).toDateString()}
                        </ReportsData>
                        <ReportsData>
                          {rejectedReports.eventDates.endDate
                            ? new Date(rejectedReports.eventDates.endDate).toDateString()
                            : "-"}
                        </ReportsData>
                        <ReportsData center light className="status">
                          {rejectedReports.reportStatus}
                        </ReportsData>

                        {user.email === "theliteraryteam@siesgst.ac.in" || user.name === "Literary Team" ? null : (
                          <>
                            <ReportsData center className="flex">
                              <ApproveButton
                                onClick={() => {
                                  acceptReport(rejectedReports._id);
                                  setToggleState(2);
                                }}
                              >
                                Accept
                              </ApproveButton>
                            </ReportsData>
                          </>)}
                      </tr>
                    );
                  })}
                </tbody>
              </MainTable>
              <Pagination
                pageChange={pageChange}
                totalPages={totalPages.rejectedPage}
                page={page}
              />
            </>
          ) : (
            <Wrap>
              <Empty>
                <EmptyImg>
                  <img src={empty} alt="Empty"></img>
                </EmptyImg>
                <EmptyMsg>No Reports Uploaded</EmptyMsg>
              </Empty>
            </Wrap>
          )}
        </Wrapper>
      </Container>
    </>
  );
};

export default EventReports;
