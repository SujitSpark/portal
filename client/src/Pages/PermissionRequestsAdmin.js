import React, { useState, useEffect } from "react";
import styled from "styled-components";
import { getRequests } from "../Services/permission";
import Pagination from "../Components/CommonComponents/Pagination";
import Loader from "../Components/CommonComponents/Loader";
import SearchBar from "../Components/CommonComponents/BlogsSearchBar";
import AnnounceImg from "../Images/blogs-background.png";
import empty from "../Images/CommonComponents/Empty.svg";
import { toast } from "react-toastify";
import FilterIcon from "../Images/filterIcon.png";
import RequestsTable from "../Components/CommonComponents/RequestsTable";
import Datepicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

const Container = styled.main`
  max-width: unset;
  padding-right: 0;
  padding-left: 0;
  @media ${(props) => props.theme.MediaQueries.l.query} {
    padding-left: 53px;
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

const Select = styled.select`
  width: ${(props) => (props.sem ? "96px" : "142px")};
  cursor: pointer;
  color: #BDE7FF;
  background-color: transparent;
  /* height: 48px; */
  padding: 3px 0 3px 0;
  border: none;
  &:focus {
    outline: none;
  }
  font-size: 16px;
  overflow: hidden;
  text-overflow: ellipsis;
  & option {
    background-color: #040607;
    
  }
`;

const Flex = styled.div`
  display: flex;
`;

const Page = styled.div``;

const JumbotronContainer = styled.div`
  position: relative;
  margin-bottom: 50px;
  width: 100%;
  background-repeat: no-repeat;
  background-size: cover;
  border-radius: 0 0 16px 16px;
  padding-bottom: 60px;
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
    font-size: 45px;
  }
`;

const HeadingBody = styled.p`
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  color: #ffffff;
  font-size: 12.8px;
  font-weight: 700;
  text-align: center;
  padding: 0 32px 0;
  margin-bottom: 30px;
  margin-top: 10px;
  @media ${(props) => props.theme.MediaQueries.s.query} {
    font-size: 16px;
    padding: 0 56px 0;
  }
  @media ${(props) => props.theme.MediaQueries.m.query} {
    font-size: 18px;
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    font-size: 22px;
    padding: 0 80px 0;
    margin-bottom: 50px;
  }
`;

const Search = styled.div`
  display: ${(props) => (props.mobile ? "block" : "none")};
  @media ${(props) => props.theme.MediaQueries.l.query} {
    display: ${(props) => (props.laptop ? "block" : "none")};
  }
`;

const Form = styled.form`
  flex-direction: row;
  display: flex;
  justify-content: center;
  padding: 0 16px 0;
`;

const SearchBox = styled.div`
  position: relative;
  border: 1px solid ${(props) => props.theme.Colors.PlaceholderBorder};
  color: ${(props) => props.theme.Colors.PlaceholderText};
  background-color: #040607;
  padding: 10px 15px 10px 40px;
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
  font-size: 20px;
  border-top: none;
  border-left: none;
  border-right: none;
  padding: 3px 0 2px 0;

  width: ${(props) => (props.event ? "160px" : "128px")};
  color: ${(props) => props.theme.Colors.HeaderText};
  background-color: transparent;
  @media ${(props) => props.theme.MediaQueries.xl.query} {
    width: ${(props) => (props.event ? "208px" : "160px")};
  }
  &::placeholder {
    color: #BDE7FF;
  }
`;

const Parameter = styled.h1`
  font-family: ${(props) => props.theme.Fonts.Inter};
  font-style: normal;
  font-weight: 500;
  font-size: 14px;
  color: #BDE7FF;
  text-align: left;
`;

const Button = styled.button`
  cursor: pointer;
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

const FilterDiv = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0px auto;
  margin-bottom: 40px;
  width:85%;
  max-width: 290px;
`;

const FiltersubDiv = styled.div`
/* margin-left:12px; */
 display: flex;
flex-wrap: wrap;
max-width: 550px;
align-items: flex-start;
width: 80%;
@media ${(props) => props.theme.MediaQueries.s.query} {
    max-width: 550px;
    width: auto;
  }
`;

const FilterIconDiv = styled.div`
  display: flex;
  fill: ${(props) => props.theme.Colors.BodyText};
  @media ${(props) => props.theme.MediaQueries.t.query} {
    margin: 0 auto;
    margin-right: 0 !important;
  }
  @media ${(props) => props.theme.MediaQueries.s.query} {
    margin: 0px 10px;
  }
  &.icon box-icon {
    color: ${(props) => props.theme.Colors.BodyText};
    height: 28px;
    width: 28px;
  }
`;

const FilterTags = styled.div`
border-radius: 8px;
text-transform: uppercase;
/* color: ${(props) => props.theme.Colors.BodyText}; */
/* background-color: ${(props) => props.theme.Colors.NavbarSideNavBg}; */
width: auto;
font-family: ${(props) => props.theme.Fonts.Inter};
/* color: ${(props) => props.theme.Colors.GithubBg}; */
color: ${(props) => props.theme.Colors.HeaderText};
margin: 6px;
padding: 6px;
font-size:12px;
cursor: pointer;
&:hover {
  border: 0.5px solid ${(props) => props.theme.Colors.GithubBg};
}
&:active {
  border: 0.5px solid ${(props) => props.theme.Colors.GithubBg};
}
&:focus {
  border: 0.5px solid ${(props) => props.theme.Colors.GithubBg};
}
@media ${(props) => props.theme.MediaQueries.s.query} {
    font-size:13px;
  }
    border: 1px solid ${(props) => props.theme.Colors.PlaceholderBorder};
`;

const MainWrapper = styled.section`
  padding: 15px 15px 0 15px;
  margin: 0 auto;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    max-width: 740px;
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    max-width: 1400px;
  }
`;

const HeadingText = styled.h1`
  font-family: ${(props) => props.theme.Fonts.Poppins};
  color: ${(props) => props.theme.Colors.HeaderText};
  font-size: 22px;
  font-weight: 600;
  text-align: left;
  padding: 0 24px 0;
  margin-bottom: 40px;
  @media ${(props) => props.theme.MediaQueries.s.query} {
    font-size: 23.6px;
  }
  @media ${(props) => props.theme.MediaQueries.m.query} {
    font-size: 25.8px;
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    font-size: 28px;
  }
`;

const StatCards = styled.div`
 width: 300px;
 height: 150px;
 background-color: #FFFFFF;
 display: flex;
 flex-direction: column;
 gap: 10px;
 justify-content: center;
 text-align: center;
 border-radius: 20px;
 box-shadow: 0px 42px 193px rgba(0, 0, 0, 0.06),
    0px 17.1113px 34.9987px rgba(0, 0, 0, 0.0279534),
    0px 9.4682px 3.4133px rgba(0, 0, 0, 0.00917414);
`

const StatHeading = styled.h1`
 font-size: 48px;
 text-align: center;
 font-family: ${(props) => props.theme.Fonts.Quicksand};
 font-weight: 700;
`

const StatBody = styled.div`
    font-weight: 600;
    font-size: 18px;
    text-align:center;
    color: #BEC5D2;
    font-family: ${(props) => props.theme.Fonts.Inter};
`

const StatContainer = styled.div`
    width: 100%;
    display:flex;
    flex-direction:row;
    justify-content: center;
    gap: 15px;
    padding-bottom: 60px;
    min-height: 200px;
`

const DateInput = styled.input`
  width: 142px;
  cursor: pointer;
  color: #BDE7FF;
  background-color: transparent;
  padding: 3px 0;
  border: none;
  font-size: 16px;

  &:focus {
    outline: none;
  }

  &::placeholder {
    color: #BDE7FF;
  }
`;

const PermissionRequestsAdmin = () => {
  const [toggle, setToggle] = useState(false);
  const [searchData, setSearchData] = useState("");
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [page, setPage] = useState(1);
  const [response, setResponse] = useState([]);
  const [loading, setLoading] = useState(false);
  const [totalPages, setTotalPages] = useState(0);
  const [team, setTeam] = useState("");
  const [allRequests, setAllRequests] = useState([]);
  const [showResults, setShowResults] = useState(false);
  let limit = 8;
  let currentDate = new Date();
  let displayTime;

  const valueCrossed = (name, value) => {
    if (value === name) {
      return false;
    } else {
      return true;
    }
  };

  const pageChange = (pageNo) => {
    setPage(pageNo);
  };

  useEffect(() => {
    document.title = "Received Requests";
    setLoading(true);
    getRequests()
      .then((result) => {
        const data = result.data.data || [];
        setAllRequests(data);
        setLoading(false);
      })
      .catch((err) => {
        setAllRequests([]);
        setLoading(false);
        toast.warn(err.response.data.message);
      });
  }, []);

    useEffect(() => {
      if (!showResults) return;
      let filtered = [...allRequests];
  
      if (searchData) {
        filtered = filtered.filter((item) =>
          item.eventName
            ?.toLowerCase()
            .includes(searchData.toLowerCase())
        );
      }

      if (team) {
        filtered = filtered.filter((item) => item.teamName === team);
      }

      if (startDate){
        filtered = filtered.filter((item) => new Date(item.dateRequestedFor) >= startDate)
      }

      if (endDate) {
        filtered = filtered.filter((item) => new Date(item.dateRequestedFor) <= endDate)
      }
  
      const startIndex = (page - 1)*limit;
      const endIndex = startIndex + limit;
  
      setResponse(filtered.slice(startIndex, endIndex));
      setTotalPages(Math.ceil(filtered.length/limit));
    }, [showResults, searchData, team, allRequests, searchData, startDate, endDate, page])
  
  const handleSearch = (value) => {
    setPage(1);
    setSearchData(value);
  };

  const formatDate = (isoDate) => {
    if (!isoDate) return "-";
    const date = new Date(isoDate);
    return date.toLocaleDateString("en-GB", {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    })
  }

  const tableData = response.map((item) => ({
    _id: item._id,
    eventName: item.eventName,
    organizingTeam: item.teamName,
    requestDate: formatDate(item.dateRequestedFor),
    bookingDate: formatDate(item.dateRequestedFor),
    timeSlot: `${item.startDate} - ${item.endDate}`,
    status: item.currentStatus,
    reportLink: ''
  }))
  return (
    <>
      {loading && <Loader />}
      <Container>
        <JumbotronContainer
          style={{
            backgroundImage: `url(${AnnounceImg})`
          }}
        >
          <JumbotronContent>
            <HeadingLabel>Received Requests</HeadingLabel>
            <Search mobile>
              <SearchBar
                placeholder="Search for title"
                setSearchData={setSearchData}
                setToggle={() => setToggle(() => !toggle)}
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
                        onChange={(e) => setSearchData(e.target.value)}
                      />
                    </Div>
                    <Div>
                      <Parameter>Start Date</Parameter>
                      <Datepicker
                        selected={startDate}
                        id="selectStartDate"
                        className="startDate"
                        onChange={(date) => setStartDate(date)}
                        dateFormat="dd MMM yyyy"
                        customInput={<DateInput />}
                      />

                    </Div>
                    <Div>
                      <Parameter>End Date</Parameter>
                      <Datepicker
                        selected={endDate}
                        minDate={startDate}
                        onChange={(date) => setEndDate(date)}
                        dateFormat="dd MMM yyyy"
                        customInput={<DateInput />}
                      />

                    </Div>
                    <Div>
                      <Parameter>Team</Parameter>
                      <Select
                        id="selectTeam"
                        className="Team"
                        onChange={(e) => setTeam(e.target.value)}
                      >
                        <option value="">All</option>
                        <option value="true">Creative Team of SIES GST</option>
                        <option value="false">Technical Team of SIES GST</option>
                        <option value="false">Cultural Team of SIES GST</option>
                        <option value="false">Team Turbo Crafters</option>
                      </Select>
                    </Div>

                    <div>
                      <Button
                        type="submit"
                        onClick={(e) => {
                          e.preventDefault();
                          setPage(1);
                          setShowResults(true);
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
          <StatContainer>
            <StatCards>
                <StatHeading style={{color: '#8567FF'}}>12</StatHeading>
                <StatBody>Submitted Reports</StatBody>
            </StatCards>
            <StatCards>
                <StatHeading style={{color: '#FFC267'}}>10</StatHeading>
                <StatBody>Missing Reports</StatBody>
            </StatCards>
            <StatCards>
                <StatHeading>12</StatHeading>
                <StatBody>Submitted Reports</StatBody>
            </StatCards>
          </StatContainer>
        </JumbotronContainer>
        <MainWrapper style={{marginTop: '100px'}}>
        {showResults ? (
            <>
              <HeadingText>Search Results</HeadingText>
              {tableData.length > 0 ? (
                <RequestsTable requests={tableData} />
              ) : (
                <Empty>
                  <EmptyImg>
                    <img src={empty} alt="Empty" />
                  </EmptyImg>
                  <EmptyMsg>No requests found</EmptyMsg>
                </Empty>
              )}
            </>
          ) : (
            <>
              <HeadingText>Event Reports</HeadingText>
              <RequestsTable requests={allRequests.slice(0, limit).map((item) => ({
                _id: item._id,
                eventName: item.eventName,
                organizingTeam: item.teamName,
                requestDate: formatDate(item.dateRequestedFor),
                bookingDate: formatDate(item.dateRequestedFor),
                timeSlot: `${item.startTime} - ${item.endTime}`,
                status: item.currentStatus,
                reportLink: ''
              }))} />
            </>
          )}
                
        </MainWrapper>

        <Page>
          {/* {response && (
            <Pagination
              pageChange={pageChange}
              totalPages={totalPages}
              page={page}
            />
          )} */}
        </Page>
      </Container>
    </>
  );
};

export default PermissionRequestsAdmin;