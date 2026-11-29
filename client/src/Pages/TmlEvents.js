import React, { useState, useEffect } from "react";
import TmlCard from "../Components/TmlCard";
import styled from "styled-components";
import {
  getTmlEvents,
  participatedIn,
  gstianRegistration,
} from "../Services/tml";
import empty from "../Images/CommonComponents/Empty.svg";
import Loader from "../Components/CommonComponents/Loader";
import Pagination from "../Components/CommonComponents/Pagination";
import RegDeskImg from "../Images/JumbotronViolet.png";
import SearchBar from "../Components/CommonComponents/BlogsSearchBar";
import TmlGstianPopUp from "../Components/TmlGstianPopUp";
import { toast } from "react-toastify";
import { useSelector } from "react-redux";
import SuccessPopup from "../Components/SuccessPopup";
import StatusPopup from "../Components/StatusPopup";
import GroupRegistrationPopup from "../Components/GroupRegistrationPopup";

const Container = styled.main`
  background: black !important;
  max-width: unset;
  padding-right: 0;
  padding-bottom: 20px !important;
  @media ${(props) => props.theme.MediaQueries.l.query} {
    padding-left: 53px;
  }
`;

const Wrapper = styled.div``;

const CardWrap = styled.div`
  max-width: 1300px;
  margin: 0 auto;
  padding: 40px 10px 100px 10px;
  display: grid;
  justify-items: center;
  grid-gap: 40px;
  @media ${(props) => props.theme.MediaQueries.s.query} {
    grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  }
`;
const Page = styled.div``;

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
    font-size: 38.4px;
  }
`;

const Search = styled.div`
  display: ${(props) => (props.mobile ? "block" : "none")};
  @media ${(props) => props.theme.MediaQueries.l.query} {
    display: ${(props) => (props.laptop ? "block" : "none")};
  }
`;

const Flex = styled.div`
  display: flex;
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
    background-color: #3e59f0;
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

const Tab = styled.button`
  font-size: 14px;
  width: 100%;
  margin: ${(props) => (props.noMargin ? "0 15px 0 0" : " 0 15px")};
  border: none;
  background: black;
  color: #7395a8;
  font-family: ${(props) => props.theme.Fonts.Poppins};
  &:hover {
    color: #ffffff;
  }
  &.active-tabs {
    color: #ffffff;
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
    margin: 20px auto;
    max-width: 1400px !important;
    margin-left: 30px;
  }
`;
function TmlEvents() {
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState([]);
  const [totalPages, setTotalPages] = useState(0);
  const [participated, setParticipated] = useState([]);
  const [searchData, setSearchData] = useState("");
  const [toggle, setToggle] = useState(false);
  const [team, setTeam] = useState("");
  const [teamList, setTeamList] = useState([]);
  const [toggleState, setToggleState] = useState(1);
  const [page2, setPage2] = useState(1);
  const [totalPages2, setTotalPages2] = useState(0);
  const [showModal, setShowModal] = useState(false);
  const [show, setShow] = useState(false);
  const user = useSelector((state) => state.user);
  const [slug, setSlug] = useState("");
  const [eventName, setEventName] = useState("");
  const [showPending, setPending] = useState(false);
  const [showProcessing, setProcessing] = useState(false);
  const [showPaid, setPaid] = useState(false);
  const [eventPrice, setPrice] = useState("");
  const [pendingAmount, setPendingAmount] = useState("");
  const [index, setIndex] = useState(0);
  const [res,setRes] = useState([]);

  let limit = 12;
  const pageChange = (pageNo) => {
    if (toggleState === 1) {
      setPage(pageNo);
    } else {
      setPage2(pageNo);
    }
  };

  const Registration = () => {
    gstianRegistration(slug)
      .then((result) => {
        if (result.data.success) {
          setShowModal(false);
          setShow(true);
          setToggle(true);
        } else {
          toast.warn(result.data.message);
        }
      })
      .catch((err) => {
        toast.warn(err.response.data.message);
      });
  };

  useEffect(() => {
    document.title = "TML | Events";
    if (toggleState === 1) {
      setLoading(true);
      setToggle(false);
      getTmlEvents(page, limit, team, searchData)
        .then((result) => {
          if (result.data.data) {
            setResponse(result.data.data.result);
            setRes(result.data.data.result[index]);
            setTotalPages(result.data.data.totalPage);
            setTeamList(result.data.data.teamList);
          }
          if (result.data.success == false && searchData) {
            toast.warn(result.data.message);
          }
          setLoading(false);
        })
        .catch((err) => {
          setResponse(null);
          setLoading(false);
          toast.warn(err.response.data.message);
        });
    }
  }, [page, toggle, toggleState, index]);

  useEffect(() => {
    if (toggleState === 2) {
      setLoading(true);
      setToggle(false);
      participatedIn(page2, limit, team, searchData)
        .then((result) => {
          if (result.data.data) {
            setParticipated(result.data.data.result);
            setTotalPages2(result.data.data.totalPage);
          }
          if (result.data.success == false) {
            toast.warn(result.data.message);
          }
          setLoading(false);
        })
        .catch((err) => {
          setParticipated(null);
          toast.warn(err.response.data.message);
          setLoading(false);
        });
    }
  }, [page2, toggle, toggleState]);

  return (
    <>
      {loading && <Loader />}
      {res.isGroupEvent !== true ? (
        <TmlGstianPopUp
          showModal={showModal}
          setShowModal={setShowModal}
          register={Registration}
          eventName={eventName}
        />
      ) : (
        <GroupRegistrationPopup
          showModal={showModal}
          setShowModal={setShowModal}
          setShow={setShow}
          // register={Registration}
          numberOfParticipants={res.numberOfParticipant}
          slug={slug}
          eventName={eventName}
        />
      )}
      {/* <TmlGstianPopUp
        showModal={showModal}
        setShowModal={setShowModal}
        register={Registration}
        eventName={eventName}
      /> */}

      <SuccessPopup show={show} setShow={setShow} eventName={eventName} />
      <StatusPopup
        showPending={showPending}
        setPending={setPending}
        eventName={eventName}
        price={eventPrice}
        pendingAmount={pendingAmount}
      ></StatusPopup>
      <StatusPopup
        showProcessing={showProcessing}
        setProcessing={setProcessing}
        eventName={eventName}
      ></StatusPopup>
      <StatusPopup
        showPaid={showPaid}
        setPaid={setPaid}
        eventName={eventName}
      ></StatusPopup>
      <Container>
        <JumbotronContainer
          style={{
            backgroundImage: `url(${RegDeskImg})`,
          }}
        >
          <JumbotronContent>
            <HeadingLabel>TML Events</HeadingLabel>
            <Search mobile>
              <SearchBar
                placeholder="Search for events"
                setSearchData={setSearchData}
                setToggle={() => setToggle(true)}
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
                      <Parameter>Organized By</Parameter>
                      <Select onChange={(e) => setTeam(e.target.value)}>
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
                          setToggle(true);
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
        <Tabs>
          <Tab
            className={toggleState === 1 ? "tabs active-tabs" : "tabs"}
            onClick={() => {
              setToggleState(1);
            }}
            noMargin
          >
            All Events
          </Tab>
          {user.role == "Student" && (
            <Tab
              className={toggleState === 2 ? "tabs active-tabs" : "tabs"}
              onClick={() => {
                setToggleState(2);
              }}
            >
              Participated Events
            </Tab>
          )}
        </Tabs>
        {toggleState === 2 && (
          <>
            <Wrapper>
              {participated && participated.length !== 0 ? (
                <CardWrap>
                  {participated.map((data, index) => {
                    return (
                      <TmlCard
                        participated
                        image={data.event.image}
                        location={data.event.location}
                        name={data.event.name}
                        tag={data.event.createdBy.name}
                        body={data.event.body}
                        price={data.event.fee}
                        slug={data.event.slug}
                        startDate={data.event.eventDates.startDate}
                        paymentStatus={data.paymentStatus}
                        paidAmount={data.paidAmount}
                        index={index}
                        setIndex={setIndex}
                        setPending={setPending}
                        setProcessing={setProcessing}
                        setPaid={setPaid}
                        setEventName={setEventName}
                        setPaidAmount={data.paidAmount}
                        setPrice={data.event.fee}
                        setPendingAmount={setPendingAmount}
                        // pendingAmount = {data.event.fee - data.paidAmount}
                        // setPendingAmount = {() => setPendingAmount(data.event.fee - data.paidAmount)}
                      />
                    );
                  })}
                </CardWrap>
              ) : (
                <Empty>
                  <EmptyImg>
                    <img src={empty} alt="Empty"></img>
                  </EmptyImg>
                  <EmptyMsg>No events participated</EmptyMsg>
                </Empty>
              )}
            </Wrapper>

            <Page>
              {participated && (
                <Pagination
                  pageChange={pageChange}
                  totalPages={totalPages2}
                  page={page2}
                />
              )}
            </Page>
          </>
        )}
        {toggleState === 1 && (
          <>
            <Wrapper>
              {response && response.length !== 0 ? (
                <CardWrap>
                  {response.map((data, index) => {
                    return (
                      <TmlCard
                        image={data.image}
                        location={data.location}
                        name={data.name}
                        tag={data.createdBy.name}
                        slugTeam={data.createdBy.role.slug}
                        body={data.body}
                        price={data.fee}
                        slug={data.slug}
                        startDate={data.eventDates.startDate}
                        setShowModal={setShowModal}
                        setSlug={setSlug}
                        setEventName={setEventName}
                        toggle={toggle}
                        paymentStatus={data.paymentStatus}
                        paidAmount={data.paidAmount}
                        regLink={data.registrationLink}
                        key={index}
                        index={index}
                        setIndex={setIndex}
                      />
                    );
                  })}
                </CardWrap>
              ) : (
                <Empty>
                  <EmptyImg>
                    <img src={empty} alt="Empty"></img>
                  </EmptyImg>
                  <EmptyMsg>No events for such category</EmptyMsg>
                </Empty>
              )}
            </Wrapper>

            <Page>
              {response && (
                <Pagination
                  pageChange={pageChange}
                  totalPages={totalPages}
                  page={page}
                />
              )}
            </Page>
          </>
        )}
      </Container>
    </>
  );
}

export default TmlEvents;
