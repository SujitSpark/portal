import React, { useState, useEffect } from "react";
import styled from "styled-components";
import Banner from "../Images/Tml.png";
import Popup from "../Components/Popup";
import SearchBar from "../Components/CommonComponents/BlogsSearchBar";
import Loader from "../Components/CommonComponents/Loader";
import Pagination from "../Components/CommonComponents/Pagination";
import { getEventHead, gstianUnRegistration } from "../Services/tml";
import { toast } from "react-toastify";
import TmlPopup from "../Components/TmlPayment";
import TmlAddParticipant from "../Components/TmlAddParticipant";
import empty from "../Images/CommonComponents/Empty.svg";
import { useNavigate } from "react-router-dom";
import TmlPlayerStatus from "../Components/TmlPlayerStatus";
import * as ROUTES from "../Constants/routes";
import AddMember from "../Components/NongstianGrpRegPopup";
import RegDeskImg from "../Images/JumbotronViolet.png";
import NongstGrpReg from "../Components/NongstianGrpRegPopup";
import SuccessPopup from "../Components/SuccessPopup";
const Container = styled.main`
  background: ${(props) => props.theme.Colors.PageBg};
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
  max-width: 1370px;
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
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  font-weight: 600;
  width: ${({ divWidth }) => {
    if (divWidth === "Name") return "300px";
    else if (divWidth === "Contact") return "120px";
    else if (divWidth === "Email") return "280px";
    else if (divWidth === "College") return "150px";
    else if (divWidth === "Amount") return "120px";
    else if (divWidth === "Status") return "110px";
    else if (divWidth === "Action") return "120px";
    else if (divWidth === "Delete") return "48px";
    else if (divWidth === "Round") return "110px";
  }};
  min-width: ${({ divWidth }) => {
    if (divWidth === "Name") return "300px";
    else if (divWidth === "Contact") return "120px";
    else if (divWidth === "Email") return "280px";
    else if (divWidth === "College") return "150px";
    else if (divWidth === "Amount") return "120px";
    else if (divWidth === "Status") return "110px";
    else if (divWidth === "Action") return "120px";
    else if (divWidth === "Delete") return "48px";
    else if (divWidth === "Round") return "110px";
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
  cursor: ${(props) => (props.reg ? "not-allowed" : "pointer")};
  border-radius: 5px;
  background: none;
`;

const EventFlexDiv = styled.div`
  display: flex;
  position: absolute;
  top: 55%;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    margin-top: 0;
    height: 50px;
    top: 5%;
    right: 1%;
  }
`;

const WhiteButton = styled.button`
  cursor: pointer;
  height: 40px;
  padding: 13px;
  color: #ffffff;
  background: rgba(255, 255, 255, 0.12);
  border: 1.5px solid rgba(255, 255, 255, 0.42);
  border-radius: 60px;
  font-size: 14px;
  font-weight: 500;
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  margin-top: 60px;
  margin-right: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    margin-top: 0;
    height: 50px;
  }

  & box-icon {
    width: 20px;
    height: 20x;
  }
`;

const DownloadButton = styled.a`
  cursor: pointer;
  height: 40px;
  padding: 13px;
  color: #ffffff;
  background: rgba(255, 255, 255, 0.12);
  border: 1.5px solid rgba(255, 255, 255, 0.42);
  border-radius: 60px;
  font-size: 14px;
  font-weight: 500;
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  margin-top: 60px;
  margin-right: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    margin-top: 0;
    height: 50px;
  }

  & box-icon {
    width: 20px;
    height: 20x;
  }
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

const Delete = styled.a`
  cursor: pointer;
  & box-icon {
    height: 19.2px;
    fill: ${(props) => props.theme.Colors.LabelText};
  }

  &.delete box-icon {
    fill: #ff5d61;
  }
`;
const Linetr = styled.div`
height: 5px;
`;
const TmlEventHeadDash = () => {
  const navigate = useNavigate();
  const [buttonPop, setButtonPop] = useState(false);
  const [i, setI] = useState(0);
  const [toggle, setToggle] = useState(true);
  const [toggleState, setToggleState] = useState(1);
  const [loading, setLoading] = useState(false);
  const [totalPages, setTotalPages] = useState(0);
  const [status, setStatus] = useState("Pending");
  const [event, setEvent] = useState({
    createdBy: { name: "" },
  });
  const [eventData, setEventData] = useState([]);
  const [page, setPage] = useState(1);
  const pageChange = (pageNo) => {
    setPage(pageNo);
  };
  let limit = 15;
  const [response, setResponse] = useState([]);
  const [participants, setParticipants] = useState([]);
  const [amount, setAmount] = useState({
    amount: "",
  });
  const [id, setId] = useState({});
  const [load, setLoad] = useState(false);
  const [name, setName] = useState();
  const [email, setEmail] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [show, setShow] = useState(false);
  const [showPlayerStatusModal, setPlayerStatusModal] = useState(false);
  const [isGroupEvent, setIsGroupEvent] = useState(false);
  const [pStatus, setPStatus] = useState("Not Played");
  const openModal = (index) => {
    setShowModal((index) => !index);
  };
  const [ShowParticipant, setShowParticipant] = useState(false);
  const [showGroupNonGstians, setShowGroupNonGstians] = useState(false);
  let value;
  const handleChange = (e) => {
    setAmount({ ...amount, amount: e.target.value.trim() });
  };

  const unregisterParticipant = () => {
    let id;
    if (isGroupEvent) {
      id = participants[i][0]._id;
    } else {
      id = participants[i]._id;
    }
    gstianUnRegistration(id)
      .then(() => {
        toast.success("User unregistered successfully");
        setLoad(!load);
      })
      .catch((err) => {
        toast.warn(err.response.data.message);
      });
  };

  useEffect(() => {
    document.title = "Dashboard | Event Head";
    setLoading(true);
    getEventHead(status, email, page, limit)
      .then((result) => {
        setEvent(result.data.data.event);
        setEventData(result.data.data.event);
        setParticipants([]);
        if (result.data.data.searchData.length !== 0)
          setParticipants(result.data.data.searchData);
        else if (email) toast.warn("No results found");
        setIsGroupEvent(result.data.data.event.isGroupEvent);
        setResponse(result.data.data);
        setTotalPages(result.data.data.totalPage);
        setLoading(false);
      })
      .catch((err) => {
        toast.warn(err.response.data.message);
        setLoading(false);
      });
  }, [status, page, limit, toggle, load]);

  value = `http://localhost:5000/api/v1/tml/download/${event.slug}`;

  return (
    <>
      {loading && <Loader />}

      <TmlPopup
        showModal={showModal}
        setShowModal={setShowModal}
        name={name}
        Amount={amount.amount}
        OnChange={handleChange}
        toggle={toggle}
        setToggle={setToggle}
        id={id}
      />

      {showPlayerStatusModal && (
        <TmlPlayerStatus
          showModal={showPlayerStatusModal}
          setShowModal={setPlayerStatusModal}
          toggle={toggle}
          setToggle={setToggle}
          status={pStatus}
          id={id}
        />
      )}

      {ShowParticipant && !isGroupEvent && (
        <TmlAddParticipant
          showModal={ShowParticipant}
          setShowModal={setShowParticipant}
          handleChange={() => handleChange("amount")}
          toggle={toggle}
          setToggle={setToggle}
          slug={event.slug}
        />
      )}
      {showGroupNonGstians && isGroupEvent && (
        <NongstGrpReg
          showModal={showGroupNonGstians}
          setShowModal={setShowGroupNonGstians}
          setToggle={setToggle}
          setShow={setShow}
          // register={Registration}
          numberOfParticipants={eventData.numberOfParticipant}
          slug={eventData.slug}
          eventName={eventData.name}
        />
      )}
      <SuccessPopup show={show} setShow={setShow} eventName={eventData.name} />
      <Container>
        <JumbotronContainer
          disabled={false}
          style={{
            backgroundImage: `url(${RegDeskImg})`,
          }}
        >
          <EventFlexDiv>
            <WhiteButton
              onClick={() => {
                if (isGroupEvent) {
                  setShowGroupNonGstians(true);
                } else {
                  setShowParticipant(true);
                }
              }}
            >
              <box-icon name="pencil" type="solid" color="#ffffff"></box-icon>{" "}
              &nbsp; Add Non-Gstians
            </WhiteButton>
            <DownloadButton
              href={value}
              onClick={() => {
                // setId(data._id);
                // setBool(true);
              }}
            >
              <box-icon name="download" type="solid" color="#ffffff"></box-icon>{" "}
              &nbsp; Download
            </DownloadButton>
          </EventFlexDiv>
          <HeadingLabel>My Event Dashboard</HeadingLabel>
          <SearchBar
            placeholder="Search for email"
            setSearchData={setEmail}
            toggle={toggle}
            setToggle={setToggle}
          />
        </JumbotronContainer>
        <CardWrapper>
          <Card>
            <Num missing>₹{response.unapprovedPayment}</Num>
            <Text>Unapproved Payment</Text>
          </Card>
          <Card>
            <Num submitted>{response.approvedParticipants}</Num>
            <Text>Paid Participants</Text>
          </Card>
          <Card>
            <Num total>{response.totalParticipants}</Num>
            <Text>Total Participants</Text>
          </Card>
        </CardWrapper>
        <Wrapper>
          <FlexDiv>
            <Heading>{event.name}</Heading>
            <EventType
              onClick={() =>
                navigate(
                  `${ROUTES.EACHTEAM.split(":")[0]}${
                    event.createdBy.role.slug
                  }`,
                  {
                    replace: false,
                  }
                )
              }
            >
              {event.createdBy.name}
            </EventType>
          </FlexDiv>
          <Tabs>
            <Tab
              className={toggleState === 1 ? "tabs active-tabs" : "tabs"}
              onClick={() => {
                setToggleState(1);
                setStatus("Pending");
              }}
              noMargin
            >
              Pending
            </Tab>
            <Tab
              className={toggleState === 2 ? "tabs active-tabs" : "tabs"}
              onClick={() => {
                setToggleState(2);
                setStatus("Processing");
              }}
            >
              Processing
            </Tab>
            <Tab
              className={toggleState === 3 ? "tabs active-tabs" : "tabs"}
              onClick={() => {
                setToggleState(3);
                setStatus("Paid");
              }}
            >
              Paid
            </Tab>
          </Tabs>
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
                      <TableHeader divWidth="College">College</TableHeader>
                      <TableHeader divWidth="Amount">Amount</TableHeader>
                      <TableHeader divWidth="Status">Status</TableHeader>
                      {toggleState === 3 && (
                        <TableHeader divWidth="Round">Round No.</TableHeader>
                      )}
                      <TableHeader divWidth="Action" center>
                        Action
                      </TableHeader>
                      {toggleState === 1 && (
                        <TableHeader divWidth="Delete" center></TableHeader>
                      )}
                    </tr>

                    {participants.map((data, index) => {
                      return (
                        <>
                          {eventData.isGroupEvent ? (
                            <tr key={index}>
                              <TableData pad>
                                {data.map((group, index) => (
                                  <>
                                    {group.role.name}
                                    <Linetr />
                                  </>
                                ))}
                              </TableData>
                              <TableData>
                                {data.map((group, index) => (
                                  <>
                                    {group.roleModel === "Student"
                                      ? group.role.role.contactNumber
                                      : group.role.contactNumber}
                                    <Linetr />
                                  </>
                                ))}
                                {/* {data.roleModel === "Student"
                                  ? data.role.role.contactNumber
                                  : data.role.contactNumber} */}
                              </TableData>
                              <TableData>
                                {data.map((group, index) => (
                                  <>
                                    {group.role.email} <Linetr />
                                  </>
                                ))}
                              </TableData>
                              <TableData max>
                                {data[0].roleModel === "Student"
                                  ? "Gstian"
                                  : data[0].role.college}
                              </TableData>
                              <TableData>{data[0].paidAmount}</TableData>
                              <TableData className="status">
                                {data[0].paymentStatus}
                              </TableData>{" "}
                              {toggleState === 3 && (
                                <TableData divWidth="Round">
                                  {data[0].playedStatus}
                                </TableData>
                              )}
                              <TableData
                                center
                                onClick={() => {
                                  if (
                                    (toggleState === 1 || toggleState === 2) &&
                                    event.fee !== "Free" &&
                                    !isGroupEvent
                                  ) {
                                    setId(data._id);
                                    setName(data.role.name);
                                    openModal();
                                  } else {
                                    setId(data[0]._id);
                                    setName(data[0].role.name);
                                    openModal();
                                  }
                                }}
                              >
                                <Approve
                                  onClick={() => {
                                    if (toggleState === 3) {
                                      setId(data._id);
                                      setPStatus(
                                        data.playedStatus
                                          ? `${data.playedStatus}`
                                          : "Not Played"
                                      );
                                      setPlayerStatusModal(true);
                                    }
                                  }}
                                  className={
                                    (toggleState === 1 || toggleState === 2) &&
                                    event.fee !== "Free"
                                      ? null
                                      : "Player Status"
                                  }
                                >
                                  {(toggleState === 1 || toggleState === 2) &&
                                  event.fee !== "Free"
                                    ? "Payment"
                                    : "Player Status"}
                                </Approve>
                              </TableData>
                              {toggleState === 1 && (
                                <TableData
                                  center
                                  onClick={() => {
                                    setButtonPop(true);
                                    setI(index);
                                  }}
                                >
                                  <Delete className="delete">
                                    <box-icon
                                      type="solid"
                                      name="trash-alt"
                                    ></box-icon>
                                  </Delete>
                                </TableData>
                              )}
                            </tr>
                          ) : (
                            <tr key={index}>
                              <TableData pad>{data.role.name}</TableData>
                              <TableData>
                                {data.roleModel === "Student"
                                  ? data.role.role.contactNumber
                                  : data.role.contactNumber}
                              </TableData>
                              <TableData>{data.role.email}</TableData>
                              <TableData max>
                                {data.roleModel === "Student"
                                  ? "Gstian"
                                  : data.role.college}
                              </TableData>
                              <TableData>{data.paidAmount}</TableData>
                              <TableData className="status">
                                {data.paymentStatus}
                              </TableData>{" "}
                              {toggleState === 3 && (
                                <TableData divWidth="Round">
                                  {data.playedStatus}
                                </TableData>
                              )}
                              <TableData
                                center
                                onClick={() => {
                                  if (
                                    (toggleState === 1 || toggleState === 2) &&
                                    event.fee !== "Free"
                                  ) {
                                    setId(data._id);
                                    setName(data.role.name);
                                    openModal();
                                  }
                                }}
                              >
                                <Approve
                                  onClick={() => {
                                    if (toggleState === 3) {
                                      setId(data._id);
                                      setPStatus(
                                        data.playedStatus
                                          ? `${data.playedStatus}`
                                          : "Not Played"
                                      );
                                      setPlayerStatusModal(true);
                                    }
                                  }}
                                  className={
                                    (toggleState === 1 || toggleState === 2) &&
                                    event.fee !== "Free"
                                      ? null
                                      : "Player Status"
                                  }
                                >
                                  {(toggleState === 1 || toggleState === 2) &&
                                  event.fee !== "Free"
                                    ? "Payment"
                                    : "Player Status"}
                                </Approve>
                              </TableData>
                              {toggleState === 1 && (
                                <TableData
                                  center
                                  onClick={() => {
                                    setButtonPop(true);
                                    setI(index);
                                  }}
                                >
                                  <Delete className="delete">
                                    <box-icon
                                      type="solid"
                                      name="trash-alt"
                                    ></box-icon>
                                  </Delete>
                                </TableData>
                              )}
                            </tr>
                          )}
                          {/* <TableData max>
                            {data[0].roleModel === "Student"
                              ? "Gstian"
                              : data[0].role.college}
                          </TableData>
                          <TableData>{data[0].paidAmount}</TableData>
                          <TableData className="status">
                            {data[0].paymentStatus}
                          </TableData>{" "}
                          {toggleState === 3 && (
                            <TableData divWidth="Round">
                              {data[0].playedStatus}
                            </TableData>
                          )}
                          <TableData
                            center
                            onClick={() => {
                              if (
                                (toggleState === 1 || toggleState === 2) &&
                                event.fee !== "Free" &&
                                !isGroupEvent
                              ) {
                                setId(data._id);
                                setName(data.role.name);
                                openModal();
                              } else {
                                setId(data[0]._id);
                                setName(data[0].role.name);
                                openModal();
                              }
                            }}
                          >
                            <Approve
                              onClick={() => {
                                if (toggleState === 3) {
                                  setId(data._id);
                                  setPStatus(
                                    data.playedStatus
                                      ? `${data.playedStatus}`
                                      : "Not Played"
                                  );
                                  setPlayerStatusModal(true);
                                }
                              }}
                              className={
                                (toggleState === 1 || toggleState === 2) &&
                                event.fee !== "Free"
                                  ? null
                                  : "Player Status"
                              }
                            >
                              {(toggleState === 1 || toggleState === 2) &&
                              event.fee !== "Free"
                                ? "Payment"
                                : "Player Status"}
                            </Approve>
                          </TableData>
                          {toggleState === 1 && (
                            <TableData
                              center
                              onClick={() => {
                                setButtonPop(true);
                                setI(index);
                              }}
                            >
                              <Delete className="delete">
                                <box-icon
                                  type="solid"
                                  name="trash-alt"
                                ></box-icon>
                              </Delete>
                            </TableData>
                          )} */}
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
          {buttonPop && (
            <Popup
              trigger={buttonPop}
              setTrigger={setButtonPop}
              type="registration of"
              // name={participants[i].role.name}
              name={
                isGroupEvent
                  ? participants[i][0].role.name
                  : participants[i].role.name
              }
              deletes={unregisterParticipant}
            />
          )}
        </Wrapper>
      </Container>
    </>
  );
};

export default TmlEventHeadDash;
