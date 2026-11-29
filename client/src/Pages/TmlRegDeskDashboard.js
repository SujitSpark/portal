import React, { useState, useEffect } from "react";
import styled from "styled-components";
import RegDeskImg from "../Images/JumbotronViolet.png";
import SearchBar from "../Components/CommonComponents/BlogsSearchBar";
import Loader from "../Components/CommonComponents/Loader";
import TmlCard from "../Components/TmlCard";
import "react-datepicker/dist/react-datepicker.css";
import { getTmlEvents } from "../Services/tml";
import empty from "../Images/CommonComponents/Empty.svg";
import Pagination from "../Components/CommonComponents/Pagination";
import { toast } from "react-toastify";

const Container = styled.main`
  /* background: black !important; */
  max-width: unset;
  padding-right: 0;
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

const FlexDiv = styled.div`
  padding: 0 20px;
  margin: 60px auto 0;
  display: grid;
  justify-items: center;
  align-items: center;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  grid-gap: 20px;
  max-width: 1200px;
  @media ${(props) => props.theme.MediaQueries.l.query} {
    justify-items: flex-start;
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

const RegDeskTable = () => {
  const [toggle, setToggle] = useState(false);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [response, setResponse] = useState([]);
  const [totalPages, setTotalPages] = useState(0);
  const [searchData, setSearchData] = useState("");

  let limit = 8;
  const [team, setTeam] = useState("");

  const [teamList, setTeamList] = useState([]);

  const pageChange = (pageNo) => {
    setPage(pageNo);
  };

  useEffect(() => {
    document.title = "TML | RegDesk";
    setLoading(true);
    getTmlEvents(page, limit, team, searchData)
      .then((result) => {
        if (result.data.data.result.length !== 0)
          setResponse(result.data.data.result);
        else if (searchData || team) {
          setResponse([]);
          toast.warn("No results found");
        }
        setTotalPages(result.data.data.totalPage);
        setTeamList(result.data.data.teamList);
        setLoading(false);
      })
      .catch((err) => {
        setLoading(false);
        toast.warn(err.response.data.message);
      });
  }, [page, toggle]);

  return (
    <>
      {loading && <Loader />}
      <Container>
        <JumbotronContainer
          style={{
            backgroundImage: `url(${RegDeskImg})`,
          }}
        >
          <JumbotronContent>
            <HeadingLabel>Registration Desk</HeadingLabel>
            <Search mobile>
              <SearchBar
                placeholder="Search for events"
                setSearchData={setSearchData}
                setToggle={() => setToggle(!toggle)}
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
                      <Parameter>Event Type</Parameter>
                      <Select
                        onChange={(e) => setTeam(e.target.value)}
                        value={team}
                      >
                        <option value="">All</option>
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
                          setToggle(!toggle);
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
        {response.length !== 0 ? (
          <FlexDiv>
            {response.map((data, index) => {
              return (
                <TmlCard
                  image={data.image}
                  location={data.location}
                  name={data.name}
                  tag={data.createdBy.name}
                  body={data.body}
                  price={data.fee}
                  slug={data.slug}
                  startDate={data.eventDates.startDate}
                  RegDesk
                  key={index}
                />
              );
            })}
          </FlexDiv>
        ) : (
          <Empty>
            <EmptyImg>
              <img src={empty} alt="Empty"></img>
            </EmptyImg>
            <EmptyMsg>No events for such category</EmptyMsg>
          </Empty>
        )}

        <Page>
          <Pagination
            pageChange={pageChange}
            totalPages={totalPages}
            page={page}
          />
        </Page>
      </Container>
    </>
  );
};

export default RegDeskTable;
