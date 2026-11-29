import React, { useState, useEffect } from "react";
import styled from "styled-components";
import RegDeskImg from "../Images/JumbotronViolet.png";
import empty from "../Images/CommonComponents/Empty.svg";
import SearchBar from "../Components/CommonComponents/BlogsSearchBar";
import Loader from "../Components/CommonComponents/Loader";
import Pagination from "../Components/CommonComponents/Pagination";
import { getAllParticipants, registrationApprove } from "../Services/tml";
import { useParams } from "react-router-dom";
import { toast } from "react-toastify";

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
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  height: 250px;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    height: 360px;
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    height: 400px;
    border-radius: 0 0 32px 32px;
  }
`;

const JumbotronContent = styled.div`
  /* padding: 48px 0 48px;
  text-align: center;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    padding-top: 128px;
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    padding-top: 112px;
  } */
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
    margin: 0 auto;
    left: 0;
    right: 0;
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    top: 400px;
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
    margin-top: 0px !important;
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
  color: ${(props) => props.theme.Colors.HeaderText};
  font-family: ${(props) => props.theme.Fonts.Poppins};
  font-weight: 600;
  font-size: 27px;
  margin: 0;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    font-size: 36px;
  }
`;

const EventType = styled.a`
  cursor: pointer;
  font-size: 13px;
  color: #4198ff;
  font-family: ${(props) => props.theme.Fonts.Poppins};
  padding: 5px 15px;
  border: 1px solid #4198ff;
  border-radius: 50px;
  margin-left: 10px;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    margin: 0 0 0 16px;
  }
`;

const FlexDiv = styled.div`
  display: flex;
  align-items: center;
`;

const Wrapper = styled.div`
  max-width: 1300px;
  margin: 0 auto;
  padding: 0 15px;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    margin-top: 110px;
  }
`;

const Tab = styled.button`
  font-size: 14px;
  width: 100%;
  margin: ${(props) => (props.noMargin ? "0 15px 0 0" : " 0 15px")};
  border: none;
  background: none;
  color: ${(props) => props.theme.Colors.BodyText};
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
    &.active-tabs::after {
      top: 55px;
    }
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
    padding: 15px 0;
    cursor: pointer;
    box-sizing: content-box;
    position: relative;
    outline: none;
  }
  &.active-tabs::after {
    content: "";
    position: absolute;
    top: 40px;
    left: 50%;
    transform: translateX(-50%);
    width: 45px;
    height: 2px;
    background: #83ccff;
    border: 1px solid #83ccff;
    border-radius: 18px;
    @media ${(props) => props.theme.MediaQueries.m.query} {
      top: 50px;
    }
  }
`;

const Tabs = styled.div`
  width: 100%;
  display: flex;
  justify-content: space-evenly;
  padding-bottom: 10px;
  max-width: 400px;
  margin: 20px auto;
  @media ${(props) => props.theme.MediaQueries.l.query} {
    justify-content: flex-start;
    margin: 20px 0;
  }
`;

const TableWrapper = styled.div`
  overflow-x: auto;
  margin-bottom: 32px;

  &.margin {
    margin: 32px 0;
  }
`;

const MainTable = styled.table`
  max-width: 1300px;
  margin: 0 auto;
  border: 1px solid ${(props) => props.theme.Colors.PlaceholderBorder};
`;

const TableHeader = styled.th`
  color: ${(props) => props.theme.Colors.Blackwhite};
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  border-bottom: 1px solid ${(props) => props.theme.Colors.Blackwhite};
  text-align: ${(props) => (props.center ? "center" : "left")};
  /* width: 160px; */
  height: 48px;
  font-size: 14px;
  padding-left: ${(props) => (props.pad ? "15px" : "5px")};
  overflow: hidden;
  text-overflow: ellipsis;
  font-weight: 600;
  width: ${({ divWidth }) => {
    if (divWidth === "Name") return "300px";
    else if (divWidth === "Contact") return "150px";
    else if (divWidth === "Email") return "280px";
    else if (divWidth === "Type") return "150px";
    else if (divWidth === "Amount") return "130px";
    else if (divWidth === "Status") return "120px";
    else if (divWidth === "Action") return "120px";
  }};
  min-width: ${({ divWidth }) => {
    if (divWidth === "Name") return "300px";
    else if (divWidth === "Contact") return "150px";
    else if (divWidth === "Email") return "280px";
    else if (divWidth === "Type") return "150px";
    else if (divWidth === "Amount") return "130px";
    else if (divWidth === "Status") return "120px";
    else if (divWidth === "Action") return "120px";
  }};
`;

const TableData = styled.td`
  padding-left: ${(props) => (props.pad ? "15px" : "5px")};
  color: ${(props) => props.theme.Colors.HeaderText};
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  height: 48px;
  font-size: 14px;
  font-weight: 600;
  margin-top: 5px;
  white-space: nowrap;
  border-bottom: 1px solid ${(props) => props.theme.Colors.NavbarSideNavBg};
  overflow: hidden;
  text-overflow: ellipsis;
  text-align: ${(props) => (props.center ? "center" : "left")};
  max-width: ${(props) => (props.max ? "150px" : null)};
  &.status {
    color: ${(props) => (props.children === "Paid" ? " #00c013" : "#FE5D5D")};
  }
`;
const Approve = styled.button`
  color: #4198ff;
  font-size: 14px;
  padding: 5px 10px;
  border: 1px solid #4198ff;
  cursor: pointer;
  border-radius: 5px;
  background: none;
`;

const Empty = styled.div`
  margin-bottom: 60px;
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

const Linetr = styled.div`
  height: 5px;
`;

const RegDeskTable = () => {
  let limit = 12;
  const { slug } = useParams();
  const [toggle, setToggle] = useState(true);
  const [participants, setParticipants] = useState([]);
  const [stats, setStats] = useState({});
  const [toggleState, setToggleState] = useState(1);
  const [loading, setLoading] = useState(false);
  const [totalPages, setTotalPages] = useState(0);
  const [isApprove, setIsApprove] = useState("Unapproved");
  const [email, setEmail] = useState("");
  const [event, setEvent] = useState({
    createdBy: {
      name: "",
    },
  });
  const [eventData, setEventData] = useState([]);
  const [page, setPage] = useState(1);
  const pageChange = (pageNo) => {
    setPage(pageNo);
  };

  const approveFunc = (id) => {
    if (event.fee !== "Free") {
      let approve = true;
      if (toggleState === 2) {
        approve = false;
      }
      registrationApprove(id, approve)
        .then((result) => {
          toast.success(result.data.message, { autoClose: 1000 });
          setToggle(!toggle);
        })
        .catch((err) => {
          toast.warn(err.response.data.message);
          setLoading(false);
        });
    }
  };

  useEffect(() => {
    setLoading(true);
    getAllParticipants(slug, isApprove, email, page, limit)
      .then((result) => {
        setEvent(result.data.data.event);
        setEventData(result.data.data.event);
        setParticipants([]);
        if (result.data.data.searchData.length !== 0) {
          setParticipants(result.data.data.searchData);
        } else if (email) toast.warn("No results found");

        console.log(result)
        console.log(participants)

        setTotalPages(result.data.data.totalPage);
        setStats(result.data.data);
        setLoading(false);
      })
      .catch((err) => {
        console.log(err)
        toast.warn(err.response.data.message);
        setLoading(false);
      });
  }, [slug, isApprove, email,  page, limit, toggle]);


  return (
    <>
      {loading && <Loader />}
      <Container>
        <JumbotronContainer
          style={{
            backgroundImage: `url(${RegDeskImg})`,
          }}
          tml
        >
          <HeadingLabel>Registration Desk</HeadingLabel>
          <SearchBar
            placeholder="Search for email"
            setSearchData={setEmail}
            toggle={toggle}
            setToggle={setToggle}
          />
        </JumbotronContainer>
        <CardWrapper>
          <Card>
            <Num missing>₹{stats.unapprovedPayment}</Num>
            <Text>Unapproved Payment</Text>
          </Card>
          <Card>
            <Num submitted>{stats.approvedParticipants}</Num>
            <Text>Approved Participants</Text>
          </Card>
          <Card>
            <Num total>{stats.totalParticipants}</Num>
            <Text>Total Participants</Text>
          </Card>
        </CardWrapper>
        <Wrapper>
          <FlexDiv>
            <Heading>{event.name}</Heading>
            <EventType>{event.createdBy.name}</EventType>
          </FlexDiv>
          {event.fee !== "Free" && (
            <Tabs>
              <Tab
                className={toggleState === 1 ? "tabs active-tabs" : "tabs"}
                onClick={() => {
                  setToggleState(1);
                  setIsApprove("Unapproved");
                }}
                noMargin
              >
                Unapproved
              </Tab>
              <Tab
                className={toggleState === 2 ? "tabs active-tabs" : "tabs"}
                onClick={() => {
                  setToggleState(2);
                  setIsApprove("Approved");
                }}
              >
                Approved
              </Tab>
            </Tabs>
          )}
          {participants.length !== 0 ? (
            <>
              <TableWrapper className={event.fee === "Free" ? "margin" : null}>
                <MainTable>
                  <tbody>
                    <tr>
                      <TableHeader divWidth="Name" pad>
                        Full Name
                      </TableHeader>
                      <TableHeader divWidth="Contact">Contact No.</TableHeader>
                      <TableHeader divWidth="Email">Email</TableHeader>
                      <TableHeader divWidth="Type">Type</TableHeader>
                      <TableHeader divWidth="Amount">Amount</TableHeader>
                      <TableHeader divWidth="Status">Status</TableHeader>
                      <TableHeader divWidth="Action" center>
                        Action
                      </TableHeader>
                    </tr>

                    {participants.map((item, index) => {
                      return (
                        <>
                          {eventData.isGroupEvent ? (
                            <tr key={index}>
                              <TableData pad>
                                {item.map((group, index) => (
                                  <>
                                    {group.role.name}
                                    <Linetr />
                                  </>
                                ))}
                              </TableData>
                              <TableData>
                                {item.map((group, index) => (
                                  <>
                                    {group.roleModel === "Student"
                                      ? group.role.role.contactNumber
                                      : group.role.contactNumber}
                                    <Linetr />
                                  </>
                                ))}
                              </TableData>
                              <TableData>
                                {item.map((group, index) => (
                                  <>
                                    {group.role.email} <Linetr />
                                  </>
                                ))}
                              </TableData>
                              <TableData>
                                {item[0].roleModel === "Student"
                                  ? "Gstian"
                                  : "Non-Gstian"}
                              </TableData>
                              <TableData>
                                {event.fee === "Free"
                                  ? "Free"
                                  : `₹${item[0].paidAmount}`}
                              </TableData>
                              <TableData className="status">
                                {item[0].paymentStatus}
                              </TableData>
                              <TableData
                                center
                                onClick={() => approveFunc(item[0]._id)}
                              >
                                <Approve>
                                  {toggleState === 1 ? "Approve" : "Unapprove"}
                                </Approve>
                              </TableData>
                            </tr>
                          ) : (
                            <tr key={index}>
                              <TableData pad>{item.role.name}</TableData>
                              <TableData>
                                {item.roleModel === "Student"
                                  ? item.role.role.contactNumber
                                  : item.role.contactNumber}
                              </TableData>
                              <TableData>{item.role.email}</TableData>
                              <TableData>
                                {item.roleModel === "Student"
                                  ? "Gstian"
                                  : "Non-Gstian"}
                              </TableData>
                              <TableData>
                                {event.fee === "Free"
                                  ? "Free"
                                  : `₹${item.paidAmount}`}
                              </TableData>
                              <TableData className="status">
                                {item.paymentStatus}
                              </TableData>
                              <TableData
                                center
                                onClick={() => approveFunc(item._id)}
                              >
                                <Approve>
                                  {toggleState === 1 ? "Approve" : "Unapprove"}
                                </Approve>
                              </TableData>
                            </tr>
                          )}
                        </>
                      );
                    })}
                  </tbody>
                </MainTable>
              </TableWrapper>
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
              <EmptyMsg>No participants found</EmptyMsg>
            </Empty>
          )}
        </Wrapper>
      </Container>
    </>
  );
};

export default RegDeskTable;
