import React, { useState, useEffect } from "react";
import styled from "styled-components";
import empty from "../Images/CommonComponents/Empty.svg";
import DiwaliImgLarge from "../Images/DiwaliImg.jpg";
import NotesImg from "../Images/NotesImg.jpg";
import Loader from "../Components/CommonComponents/Loader";
import SearchBar from "../Components/CommonComponents/BlogsSearchBar";
import Pagination from "./../Components/CommonComponents/Pagination";
import NotesTable from "../Components/CommonComponents/NotesTable";
import { getAllNotes } from "./../Services/notes";
import { toast } from "react-toastify";
import { DiwaliTheme } from "../Theme";

const MainDiv = styled.main`
  max-width: unset;
  margin: 0 auto;
  padding-right: 0;
  padding-bottom: 0 !important;
  @media ${(props) => props.theme.MediaQueries.l.query} {
    padding-left: 53px;
  }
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

const JumbotronContainer = styled.div`
  position: relative;
  margin-bottom: 50px;
  width: 100%;
  display: flex;
  flex-direction: column;
  text-align: center;
  justify-content: center;
  align-items: center;
  background-repeat: no-repeat;
  background-size: cover;
  border-radius: 0 0 16px 16px;
  height: 200px;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    height: 360px;
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    height: 408px;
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
  /* margin-bottom: 20px; */
  @media ${(props) => props.theme.MediaQueries.s.query} {
    /* font-size: 25.6px; */
  }
  @media ${(props) => props.theme.MediaQueries.m.query} {
    /* font-size: 28.8px; */
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    /* margin-bottom: 40px; */
    font-size: 38.4px;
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
  color: ${(props) => props.theme.Colors.HeaderText};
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
  width: ${(props) => (props.sem ? "96px" : "192px")};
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
  overflow: hidden;
  text-overflow: ellipsis;
  & option {
    background-color: #5f87ef;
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

const Flex = styled.div`
  display: flex;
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

const Notes = () => {
  const [loading, setLoading] = useState(false);
  const [toggle, setToggle] = useState(false);
  const [branch, setBranch] = useState("");
  const [semester, setSemester] = useState("");
  const [searchData, setSearchData] = useState("");
  const [notes, setNotes] = useState([]);
  const [totalPages, setTotalPages] = useState(0);
  const [page, setPage] = useState(1);
  const pageChange = (pageNo) => {
    setPage(pageNo);
  };

  useEffect(() => {
    document.title = "Notes";
    setLoading(true);
    getAllNotes(searchData, branch, semester, page)
      .then((result) => {
        if (result.data.message !== "No results found") {
          setNotes(result.data.data.searchData);
          setTotalPages(result.data.data.totalPage);
        } else if (searchData || branch || semester) {
          setNotes([]);
          toast.warn("No results found");
        }
        setLoading(false);
      })
      .catch((err) => {
        toast.warn(err.response.data.message);
        setLoading(false);
      });
  }, [toggle, page]);

  return (
    <>
      {loading && <Loader />}
      <MainDiv>
        <JumbotronContainer
          style={{
            backgroundImage: `url(${NotesImg})`
          }}
        >
          <HeadingLabel>Notes</HeadingLabel>
          <HeadingBody>Don't know what to study or where to study from? Well that's not a problem anymore!</HeadingBody>
          <Search mobile>
            <SearchBar
              placeholder="Search for subject"
              setSearchData={setSearchData}
              data={searchData}
              toggle={toggle}
              setToggle={setToggle}
            />
          </Search>
          <Search laptop>
            <Form>
              <SearchBox>
                <Flex>
                  <Div>
                    <Parameter>Notes Subject</Parameter>
                    <Input
                      event
                      placeholder="What is the subject?"
                      onChange={(e) => setSearchData(e.target.value)}
                    />
                  </Div>
                  <Div>
                    <Parameter>Branch</Parameter>
                    <Select
                      sem
                      id="selectBranch"
                      className="branch"
                      onChange={(e) => {
                        setBranch(e.target.value);
                        setPage(1);
                      }}
                    >
                      <option value="">All</option>
                      <option value="CE">CE</option>
                      <option value="IT">IT</option>
                      <option value="ECS">ECS</option>
                      <option value="EXTC">EXTC</option>
                      <option value="ME">ME</option>
                      <option value="PPT">PPT</option>
                      <option value="AIML">AIML</option>
                      <option value="AIDS">AIDS</option>
                      <option value="CSE">CSE</option>
                    </Select>
                  </Div>
                  <Div>
                    <Parameter>Semester</Parameter>
                    <Select
                      sem
                      id="selectSemester"
                      className="semester"
                      onChange={(e) => {
                        setSemester(e.target.value);
                        setPage(1);
                      }}
                    >
                      <option value="">All</option>
                      <option value="Semester 1">Sem 1</option>
                      <option value="Semester 2">Sem 2</option>
                      <option value="Semester 3">Sem 3</option>
                      <option value="Semester 4">Sem 4</option>
                      <option value="Semester 5">Sem 5</option>
                      <option value="Semester 6">Sem 6</option>
                      <option value="Semester 7">Sem 7</option>
                      <option value="Semester 8">Sem 8</option>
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
        </JumbotronContainer>
        <MainWrapper>
          {notes.length !== 0 ? (
            <>
              <NotesTable notes={notes} all />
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
              <EmptyMsg>No notes found</EmptyMsg>
            </Empty>
          )}
        </MainWrapper>
      </MainDiv>
    </>
  );
};

export default Notes;
