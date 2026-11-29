import React, { useState, useEffect } from "react";
import styled from "styled-components";
import { getAllAnnouncement } from "../Services/announcements";
import AnnounceCard from "../Components/AnnounceCard";
import Pagination from "../Components/CommonComponents/Pagination";
import Loader from "../Components/CommonComponents/Loader";
import SearchBar from "../Components/CommonComponents/BlogsSearchBar";
import DiwaliImg from "../Images/DiwaliImg.jpg";
import AnnounceImg from "../Images/AnnounceImg.jpg";
import empty from "../Images/CommonComponents/Empty.svg";
import { toast } from "react-toastify";
import FilterIcon from "../Images/filterIcon.png";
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
    background-color: #bc2d63;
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
  /* margin-bottom: 40px; */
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

const Announcements = () => {
  const [toggle, setToggle] = useState(false);
  const [searchData, setSearchData] = useState("");
  const [branch, setBranch] = useState("ALL");
  const [year, setYear] = useState("ALL");
  const [page, setPage] = useState(1);
  const [response, setResponse] = useState([]);
  const [loading, setLoading] = useState(false);
  const [totalPages, setTotalPages] = useState(0);
  const [isInternship, setIsInternship] = useState("");
  // const [announcement, setAnnouncement] = useState("ALL");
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
    document.title = "Announcements";
    setLoading(true);
    getAllAnnouncement(searchData, branch, year, page, limit, isInternship)
      .then((result) => {
        setResponse(result.data.data.searchData);
        setTotalPages(result.data.data.totalPages);
        setLoading(false);
      })
      .catch((err) => {
        setResponse(null);
        setLoading(false);
        if (toggle) {
          toast.warn(err.response.data.message);
        }
      });
  }, [toggle, page, isInternship]);

  return (
    <>
      {loading && <Loader />}
      <Container>
        <JumbotronContainer
          style={{
            // for diwali theme
            // backgroundImage: `url(${DiwaliImg})`,
            backgroundImage: `url(${AnnounceImg})`
          }}
        >
          <JumbotronContent>
            <HeadingLabel>Latest Announcements</HeadingLabel>
            <HeadingBody>Keep yourself up to date</HeadingBody>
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
                      <Parameter>Title</Parameter>
                      <Input
                        event
                        placeholder="What is the title?"
                        onChange={(e) => setSearchData(e.target.value)}
                      />
                    </Div>
                    <Div>
                      <Parameter>Year</Parameter>
                      <Select
                        id="selectYear"
                        className="year"
                        onChange={(e) => setYear(e.target.value)}
                      >
                        <option value="ALL">All</option>
                        <option value="FE">FE</option>
                        <option value="SE">SE</option>
                        <option value="TE">TE</option>
                        <option value="BE">BE</option>
                      </Select>
                    </Div>
                    <Div>
                      <Parameter>Branch</Parameter>
                      <Select
                        id="selectBranch"
                        className="branch"
                        onChange={(e) => setBranch(e.target.value)}
                      >
                        <option value="ALL">All</option>
                        <option value="CE">Computer Engineering</option>
                        <option value="IT">Information Technology</option>
                        <option value="ETC">
                          Electronics And Telecommunication
                        </option>
                        <option value="ME">Mechanical Engineering</option>
                        <option value="ECS">
                          Electronics And Computer Science
                        </option>
                        <option value="AIDS">
                          Artificial Intelligence And Data Science
                        </option>
                        <option value="AIML">
                          Artificial Intelligence And Machine Learning
                        </option>
                        <option value="CSE">
                          Computer Science And Engineering
                        </option>
                      </Select>
                    </Div>
                    <Div>
                      <Parameter>Type</Parameter>
                      <Select
                        id="selectType"
                        className="Type"
                        onChange={(e) => setIsInternship(e.target.value)}
                      >
                        <option value="">All</option>
                        <option value="true">Internships</option>
                        <option value="false">Team</option>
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
         {/* <FilterDiv>
          <FilterIconDiv className="icon">
            <box-icon name="filter"></box-icon>
          </FilterIconDiv>
          <FiltersubDiv>
            <FilterTags
              type="submit"
              onClick={() => setIsInternship("")}
              className="delete"
            >
              ALL
            </FilterTags>
            <FilterTags
              type="submit"
              onClick={() => {
                setIsInternship(true);
              }}
              className="delete"
            >
              Internships
            </FilterTags>
            <FilterTags
              type="submit"
              onClick={() => {
                setIsInternship(false);
              }}
              className="delete"
            >
              team
            </FilterTags>
          </FiltersubDiv>
        </FilterDiv>  */}
        <div>
          {response ? (
            response.map((data, index) => {
              let year = new Date(data.createdAt).getFullYear();
              let month = parseInt(data.createdAt.slice(5, 7));
              let date = new Date(data.createdAt).getDate();
              let hours = new Date(data.createdAt).getHours();
              let minutes = new Date(data.createdAt).getMinutes();

              valueCrossed(month, currentDate.getMonth() + 1)
                ? (displayTime =
                    new Date(data.createdAt).toDateString().slice(4, 7) +
                    " " +
                    date +
                    " " +
                    year)
                : valueCrossed(date, currentDate.getDate())
                ? (displayTime = currentDate.getDate() - date + "d ago")
                : valueCrossed(hours, currentDate.getHours())
                ? (displayTime = currentDate.getHours() - hours + "h ago")
                : valueCrossed(minutes, currentDate.getMinutes())
                ? (displayTime = currentDate.getMinutes() - minutes + "m ago")
                : (displayTime = "just now");

              return (
                <AnnounceCard
                  name={data.createdBy.name}
                  profile={data.createdBy.profile}
                  year={data.year}
                  slug={data.createdBy.role.slug}
                  branch={data.branch}
                  time={displayTime}
                  title={data.title}
                  content={data.body}
                  img={data.image}
                  link={data.link}
                  disabled={true}
                  index={index}
                  roleModel={data.createdBy.roleModel}
                />
              );
            })
          ) : (
            <Empty>
              <EmptyImg>
                <img src={empty} alt="Empty"></img>
              </EmptyImg>
              <EmptyMsg>No announcements for such category</EmptyMsg>
            </Empty>
          )}
        </div>

        <Page>
          {response && (
            <Pagination
              pageChange={pageChange}
              totalPages={totalPages}
              page={page}
            />
          )}
        </Page>
      </Container>
    </>
  );
};

export default Announcements;
