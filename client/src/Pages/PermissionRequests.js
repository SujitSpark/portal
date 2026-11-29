import React, { useEffect, useState } from "react";
import styled from "styled-components";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import Jumbotron from "../Components/CommonComponents/Jumbotron";
import Pagination from "../Components/CommonComponents/Pagination";
import Loader from "../Components/CommonComponents/Loader";
import RequestsTable from "../Components/CommonComponents/RequestsTable";
import { getRequests } from "../Services/permission";
import * as ROUTES from "../Constants/routes";
import empty from "../Images/CommonComponents/Empty.svg";
import RequestsCalendar from "./RequestsCalendar";

const Div = styled.main`
  max-width: unset;
  padding-right: 0;
  padding-bottom: 20px !important;

  @media ${(props) => props.theme.MediaQueries.l.query} {
    padding-left: 53px;
  }
`;

const RequestsWrapper = styled.div`
  max-width: 1200px;
  margin: 0 auto;
`;

const RequestsContainer = styled.div`
  margin-bottom: 32px;
  max-width: 1300px;
  margin: 0 auto;
  padding: 0 10px;
  display: grid;
  justify-items: center;
  grid-gap: 35px;

  @media ${(props) => props.theme.MediaQueries.s.query} {
    font-size: 19.2px;
    padding: 0 20px;
    grid-template-columns: repeat(auto-fill, minmax(310px, 1fr));
  }

  @media ${(props) => props.theme.MediaQueries.m.query} {
    padding: 0 30px;
  }

  @media ${(props) => props.theme.MediaQueries.l.query} {
    grid-gap: 85px;
  }
`;

const Empty = styled.div`
  margin: 0 auto;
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

const Page = styled.div``;

const CreateButton = styled.a`
  background-color: ${(props) => props.theme.Colors.YellowBtn};
  color: ${(props) => props.theme.Colors.White};
  border: 1px solid ${(props) => props.theme.Colors.YellowBtn};
  border-radius: 40px;
  padding: 16px 32px;
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  font-weight: 700;
  font-size: 16px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;

  &:hover {
    background-color: ${(props) => props.theme.Colors.YellowBtnHover};
  }
`;

const ApprovedButton = styled.a`
  background-color: transparent;
  margin-bottom:0;
  color: #1BA822;
  border: 2px solid #1BA822;
  border-radius: 40px;
  text-align: center;
  padding: 14px 28px;
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  font-weight: 700;
  font-size: 16px;
  cursor: pointer;
  display:flex;
  justify-content:center;
  align-items:center;
  gap: 8px;
  margin-right: 16px;
  &:hover {
    background-color: #1BA822;
    color: white;
  }
`;

const HeadingText = styled.h1`
  font-family: ${(props) => props.theme.Fonts.Poppins};
  color: ${(props) => props.theme.Colors.HeaderText};
  font-size: 22px;
  font-weight: 600;
  padding: 0 24px;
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

const Tabs = styled.div`
  display: flex;
  justify-content: start;
  gap: 10px;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    justify-content: start;
  }
`;

const Tab = styled.div`
  font-weight: 700;
  font-size: 20px;
  margin: 0 5px;
  border: none;
  background: ${(props) => props.theme.Colors.PageBg};
  color: ${(props) => props.theme.Colors.BlogAuthor};
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  &:hover {
    color: ${(props) => props.theme.Colors.GithubBg};
  }
  &.active-tabs {
    color: ${(props) => props.theme.Colors.GithubBg};
  }
  @media ${(props) => props.theme.MediaQueries.m.query} {
    padding: 10px 20px 10px 0;
    width: fit-content;
    font-size: 26px;
    font-weight: 700;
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
    width: 50px;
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

const FilterButton = styled.div`
  border: 1px solid #8E9091;
  border-radius: 10px;
  padding: 10px;
  color: #8E9091;
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  display: flex;
  justify-content: center;
  margin: auto 0;
  gap: 2px;
`

const Wrapper = styled.div`
  width: 100%;
  padding-bottom: 30px;
  position: sticky;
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

const SortDropdown = styled.div`
  position: absolute;
  top: 45px;
  right: 0;
  background: white;
  border: 1px solid #ddd;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
  z-index: 10;
`;

const SortOption = styled.div`
  padding: 10px 14px;
  cursor: pointer;
  font-family: ${(props) => props.theme.Fonts.Quicksand};

  &:hover {
    background: #f5f5f5;
  }
`;

const PermissionRequests = () => {
  const user = useSelector((state) => state.user);
  const navigate = useNavigate();

  const [allRequests, setAllRequests] = useState([]);
  const [response, setResponse] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchData, setSearchData] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [toggleState, setToggleState] = useState(1);
  const [sortByStatus, setSortByStatus] = useState(null);
  const [showSort, setShowSort] = useState(false);

  const limit = 12;

  useEffect(() => {
    document.title = "Permission Requests";
    setLoading(true);

    getRequests()
      .then((result) => {
        let data = result.data.data || [];
        if (user?.teamName) {
          data = data.filter(
            (item) => item.teamName === user.teamName
          );
        }
        setAllRequests(data);
        setLoading(false);
      })
      .catch((err) => {
        setAllRequests([]);
        setLoading(false);
        toast.warn(err?.response?.data?.message);
      });
  }, []);

  useEffect(() => {
    let filtered = [...allRequests];

    if (searchData) {
      filtered = filtered.filter((item) =>
        item.eventName?.toLowerCase().includes(searchData.toLowerCase())
      );

    if (sortByStatus) {
      filtered = filtered.filter(
        (item) => item.currentStatus?.toLowerCase() === sortByStatus.toLowerCase()
      )
    }
    }

    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;

    setResponse(filtered.slice(startIndex, endIndex));
    setTotalPages(Math.ceil(filtered.length / limit));
  }, [allRequests, searchData, page, sortByStatus]);

  const handleSearch = (value) => {
    setPage(1);
    setSearchData(value);
  };

  const formatDate = (isoDate) => {
    if (!isoDate) return "-";
    return new Date(isoDate).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const formatStage = (stage) => {
    const stageMap = {
      'stage1': 'Faculty 1',
      'stage2': 'Faculty 2',
      'stage3': 'Faculty 3',
      'stage4': 'Faculty 4',
      'completed': 'Completed'
    };
    return stageMap[stage] || stage;
  }

  const tableData = response.map((item) => {
    // Get latest remark from approval history
    const latestRemark = item.approvalHistory?.length > 0 
      ? item.approvalHistory[item.approvalHistory.length - 1]?.remarks 
      : '';
    
    return {
      _id: item._id,
      eventName: item.eventName,
      organizingTeam: item.teamName,
      requestDate: formatDate(item.dateRequestedFor),
      bookingDate: formatDate(item.dateRequestedFor),
      timeSlot: `${item.startTime} - ${item.endTime}`,
      currentStage: formatStage(item.currentStage),
      status: item.currentStatus,
      remarks: latestRemark || '-',
      reportLink: ''
    }
  })
  return (
    <>
      {loading && <Loader />}

      <Div>
        <Jumbotron
          label="Booking Requests"
          placeholder="Search for Requests"
          setSearch={handleSearch}
          blogs
        />

        <RequestsWrapper>
          <Tabs>
            <Tab
              className={toggleState === 1 ? "tabs active-tabs" : "tabs"}
              onClick={() => {
                setToggleState(1);
              }}
            >
              Requests
            </Tab>
            <Tab
              className={toggleState === 2 ? "tabs active-tabs" : "tabs"}
              onClick={() => {
                setToggleState(2);
              }}
            >
              Calendar
            </Tab>
          </Tabs>

          <Wrapper className={toggleState === 1 ? "active-content" : "content"}>
            <Div style={{marginBottom: "10px", display: "flex", justifyContent: "flex-end", padding: '0' }}>
              <ApprovedButton onClick={() => navigate(ROUTES.APPROVEDPERMISSIONS)}>
                <box-icon name="check-shield" color="#1BA822" size="sm"></box-icon>
                My Approved Permissions
              </ApprovedButton>
              <CreateButton onClick={() => navigate(ROUTES.PERMISSIONFORM)}>
                <box-icon name="plus" color="#fff" size="sm" />
                Submit a New Request
              </CreateButton>
            </Div>

            <Div style={{display:'flex', justifyContent:'space-between'}}>
              <HeadingText>
                Event Reports <box-icon name="info-circle" color="#8E9091" size="sm" />
              </HeadingText>
              <div style={{ position: "relative" }}>
                <FilterButton onClick={() => setShowSort(!showSort)}>
                  Sort By
                  <box-icon name="menu-alt-left" type="solid" color="#8E9091" />
                </FilterButton>

                {showSort && (
                  <SortDropdown>
                    <SortOption onClick={() => {
                      setSortByStatus("PENDING");
                      setPage(1);
                      setShowSort(false);
                    }}>
                      Pending
                    </SortOption>

                    <SortOption onClick={() => {
                      setSortByStatus("APPROVED");
                      setPage(1);
                      setShowSort(false);
                    }}>
                      Approved
                    </SortOption>

                    <SortOption onClick={() => {
                      setSortByStatus("REJECTED");
                      setPage(1);
                      setShowSort(false);
                    }}>
                      Rejected
                    </SortOption>

                    <SortOption onClick={() => {
                      setSortByStatus(null);
                      setPage(1);
                      setShowSort(false);
                    }}>
                      Clear Filter
                    </SortOption>
                  </SortDropdown>
                )}
              </div>

            </Div>

            {tableData.length > 0 ? (
              <RequestsTable requests={tableData} isAdmin={false} />
            ) : (
              <Empty>
                <EmptyImg>
                  <img src={empty} alt="Empty" />
                </EmptyImg>
                <EmptyMsg>No requests found</EmptyMsg>
              </Empty>
            )}
          </Wrapper>

          <Wrapper className={toggleState === 2 ? "active-content" : "content"}>
            <RequestsCalendar />
          </Wrapper>
        </RequestsWrapper>

        <Page>
          <Pagination
            pageChange={setPage}
            totalPages={totalPages}
            page={page}
          />
        </Page>
      </Div>
    </>
  );
};

export default PermissionRequests;

