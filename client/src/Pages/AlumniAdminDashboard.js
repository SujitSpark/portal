import React, { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import styled from "styled-components";
import * as ROUTES from "../Constants/routes";
import Loader from "./../Components/CommonComponents/Loader";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import DOMPurify from "dompurify";
import AlumniTable from "../Components/AlumniTable"
import SearchBar from "../Components/CommonComponents/BlogsSearchBar";
import Pagination from "./../Components/CommonComponents/Pagination";
import { getAllAlumni } from "../Services/alumni";
import empty from "../Images/CommonComponents/Empty.svg";
import { branch } from "../Constants/constant"

const Container = styled.main`
  margin: 0 auto;
  max-width: 300px;
  @media ${(props) => props.theme.MediaQueries.s.query} {
    max-width: 500px;
  }
  @media ${(props) => props.theme.MediaQueries.m.query} {
    max-width: 760px;
    padding-left: 15px;
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    max-width: 992px;
    padding-top: 100px;
    padding-left: 73px;
  }
  @media ${(props) => props.theme.MediaQueries.xxl.query} {
    max-width: 1400px;
  }
`;

const Head = styled.div`
  display: flex;
  flex-direction : column;
  align-items: center;
  justify-content: center;
  // background-color: #06141c;
  background-color: ${(props) => props.theme.Colors.ScrollBg};
  border-radius: 20px;
  box-shadow: 0px 42px 193px rgba(0, 0, 0, 0.06),
    0px 17.1113px 34.9987px rgba(0, 0, 0, 0.0279534),
    0px 9.4682px 3.4133px rgba(0, 0, 0, 0.00917414);
  width: 300px;
  margin: 20px auto 10px auto;
  @media ${(props) => props.theme.MediaQueries.l.query} {
    // width: 620px;
    width: 536px;
    height: 130px;
    margin-bottom: 30px;
    justify-content: center;
    // padding-left: 20px;
    // margin : 0px 50px;
  }
 
  @media ${(props) => props.theme.MediaQueries.xxl.query} {
    margin-bottom: 0px;
    margin-right: 25px;
    margin: 0;
  }
`;

const Heading = styled.h1`
  font-family: ${(props) => props.theme.Fonts.Poppins};
  font-weight: 600;
  font-size: ${(props) => (props.head ? "20px" : "18px")};
  margin-bottom: ${(props) => (props.head || props.subhead ? "0px" : "20px")};
  // color: ${(props) => (props.head ? "#BDE7FF" : props.theme.Colors.HeaderText)};
  color: ${(props) => props.theme.Colors.Title};

  padding-left: ${(props) => (props.unset ? "0px" : "10px")};
  @media ${(props) => props.theme.MediaQueries.ts.query} {
    // height: 100px;
    // padding-top : 20px;
    // text-align : center;
    height: 65px;
    padding-top: 32px;
    text-align: center;
  }
`;

const SubHeading = styled.div`
  font-family: ${(props) => props.theme.Fonts.Poppins};
  font-weight: 600;
  font-size: ${(props) => (props.head ? "20px" : "18px")};
  margin-bottom: ${(props) => (props.head || props.subhead ? "0px" : "20px")};
  // color: ${(props) => (props.head ? "#BDE7FF" : props.theme.Colors.HeaderText)};
  color: ${(props) => props.theme.Colors.Title};
  padding-left: ${(props) => (props.unset ? "0px" : "10px")};
  @media ${(props) => props.theme.MediaQueries.ts.query} {
    // height: 100px;
    // padding-top : 20px;
    // text-align : center;
    height: 85px;
    padding-top: 0px;
    text-align: center;
  }
`;



const CardWrapper = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    justify-content: center;
    margin: 0 auto;
    gap: 20px;
  }
`;

const Card = styled.div`
  margin-top: 10px;
  width: 145px;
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
   @media ${(props) => props.theme.MediaQueries.ts.query} {
      margin-left: 73px;

  }
`;

const Num = styled.p`
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  margin: 0;
  font-weight: bold;
  font-size: 40px;
  text-align: center;
  color: ${(props) =>
    props.events
      ? "#FF6779"
      : props.blogs
        ? "#FFC267"
        : props.announcements
          ? "#8567FF"
          : "#4198FF"};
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

const Div = styled.div`
  margin: auto 0 auto 16px;
  @media ${(props) => props.theme.MediaQueries.xxl.query} {
    /* width: 100px; */
    margin-left: 0px;
  }
   @media ${(props) => props.theme.MediaQueries.ts.query} {
    margin: auto 0 auto 3px;
  }
`;

const Wrap = styled.div`
  @media ${(props) => props.theme.MediaQueries.m.query} {
    display: flex;
    justify-content: space-between;
    flex-wrap: wrap;
  }
  
`;

const Search = styled.div`
  margin: 75px;
  display: ${(props) => (props.mobile ? "block" : "none")};
  @media ${(props) => props.theme.MediaQueries.l.query} {
    display: ${(props) => (props.laptop ? "block" : "none")};
  }
  
`;


const SearchBox = styled.div`
  position: relative;
  background-color: ${(props) => props.theme.Colors.ScrollBg};

  // background-color: rgba(255, 255, 255, 0.12);
  // ScrollBg
  border: 1px solid transparent;
  padding: 10px 10px 10px 40px;
  border-radius: 100px;
@media ${(props) => props.theme.MediaQueries.ts.query} {
    width: 316px;
  padding: 10px 10px 10px 24px;
  }
`;

const Parameter = styled.h1`
  font-family: ${(props) => props.theme.Fonts.Inter};
  font-style: normal;
  font-weight: 500;
  font-size: 14px;
  // color: #ffffff;
  color: ${(props) => props.theme.Colors.Title};
  text-align: left;
  width: ${(props) => (props.year  ? "121px" : "")};

`;

const Button = styled.button`
  cursor: pointer;
  color: ${(props) => props.theme.Colors.White};
  border-radius: 40px;
  padding: 0.3;
  border: none;
  max-width: 160px;
  width: 112px;
  height: 50px;
  font-size: 18px;
  font-weight: 500;
  background-color: #ff9f0f;
  & box-icon {
    fill: ${(props) => props.theme.Colors.White};
  }
  @media ${(props) => props.theme.MediaQueries.ts.query} {
    width: 88px;
    font-size: 17px;
  }
`;

const Select = styled.select`
  width: ${(props) => (props.sem ? "96px" : "192px")};
  cursor: pointer;
  // color: #ffffff;
  color: ${(props) => props.theme.Colors.Title};
  background-color: transparent;
  /* height: 48px; */
  padding: 5px 0 3px 0;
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
  margin-right: 50px;
  padding-top: 10px;
  @media ${(props) => props.theme.MediaQueries.ts.query} {
    width: 62px;
    font-size: 15px;
    margin-right: 3px;
  }
`;

const Input = styled.input`
  &:focus {
    outline: none;
    border-bottom: 1px solid #bde7ff;
  }
margin-right: 50px;
  max-width: 320px;
  /* height: 48px; */
  border: none;
  font-size: 16px;
  border-top: none;
  border-left: none;
  border-right: none;
  padding: 5px 0 2px 0;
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
  @media ${(props) => props.theme.MediaQueries.ts.query} {
    margin-right: 9px;
    font-size: 15px;
    width: 96px;
    max-width: 161px;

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

const Empty = styled.div`
  /* @media ${(props) => props.theme.MediaQueries.l.query} {
    max-width: 590px;
  }
  @media ${(props) => props.theme.MediaQueries.xl.query} {
    min-width: 800px;
  } */
  padding-top: 20px;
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

const AlumniAdminDashboard = () => {
  const navigate = useNavigate();
  const [response, setResponse] = useState([]);
  const [loading, setLoading] = useState(false);
  const [alumni, setAlumni] = useState([]);
  const [Branch, setBranch] = useState("");
  const [passOutYear, setPassOutYear] = useState("");
  const [totalPages, setTotalPages] = useState(0);
  const [totalAlumni, setTotalAlumni] = useState("");
  const [toggle, setToggle] = useState(false);
  const [page, setPage] = useState(1);
  const pageChange = (pageNo) => {
    setPage(pageNo);
  };
  let limit = 10;
  const user = useSelector((state) => state.user);

  const [width, setWidth] = useState(
    window.innerWidth < 578
      ? 2
      : window.innerWidth < 768
        ? 3
        : window.innerWidth < 1400
          ? 3
          : 4
  );

  useEffect(() => {
    setLoading(true);
    getAllAlumni(page, limit, Branch, passOutYear)
      .then((result) => {
        if (result.data.message !== "Alumni not found") {
          document.title = `Dashboard | ${user.name}`;
          setAlumni(result.data.data.result);
          setTotalPages(result.data.data.totalPage);
          setTotalAlumni(result.data.data.totalAlumni)
        } else {
          setAlumni([]);
          toast.warn("No results found");
        }
        setLoading(false);

      })
      .catch((err) => {
        console.log("error", err);
      });

  }, [page, toggle, passOutYear, Branch]);

  window.onresize = (e) => {
    if (e.target.innerWidth < 576) {
      setWidth(2);
    } else if (e.target.innerWidth < 768) {
      setWidth(3);
    } else if (e.target.innerWidth < 1400) {
      setWidth(3);
    } else {
      setWidth(4);
    }
  };

  return (
    <>
      {loading && <Loader />}
      <Container>
        <Wrap>
          <Head>
            <Heading head>Welcome, {user.name} </Heading>
            <SubHeading head>You are signed in as Alumni Admin!</SubHeading>
          </Head>
          <CardWrapper>
            <Card className="cardtwo">
              <Num>{totalAlumni}</Num>
              <Text>Alumnis Registered</Text>
            </Card>
          </CardWrapper>
        </Wrap>
        <Search laptop mobile>
          <Form>
            <SearchBox>
              <Flex>
                <Div>
                  <Parameter year> Graduation Year</Parameter>
                  <Select
                    sem
                    id="selectPassOutYear"
                    className="passOutYear"
                    onChange={(e) => {
                      setPassOutYear(e.target.value);
                      setPage(1);
                    }}
                  >
                    <option value="">All</option>
                    <option value="2006">2006</option>
                    <option value="2007">2007</option>
                    <option value="2008">2008</option>
                    <option value="2009">2009</option>
                    <option value="2010">2010</option>
                    <option value="2011">2011</option>
                    <option value="2012">2012</option>
                    <option value="2013">2013</option>
                    <option value="2014">2014</option>
                    <option value="2015">2015</option>
                    <option value="2016">2016</option>
                    <option value="2017">2017</option>
                    <option value="2018">2018</option>
                    <option value="2019">2019</option>
                    <option value="2020">2020</option>
                    <option value="2021">2021</option>
                    <option value="2022">2022</option>
                  </Select>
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
                    <option value="EXTC">EXTC</option>
                    <option value="IT">IT</option>
                    <option value="ME">ME</option>
                    <option value="PPT">PPT</option>
                    <option value="ECS">ECS</option>
                    <option value="AIDS">AIDS</option>
                    <option value="AIML">AIML</option>
                    <option value="CSE">CSE</option>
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
                    Filter
                  </Button>
                </div>
              </Flex>
            </SearchBox>
          </Form>
        </Search>
        {alumni.length !== 0 ? (
          <AlumniTable alumni={alumni} />
        ) : (
          <Empty>
            <EmptyImg>
              <img src={empty} alt="Empty"></img>
            </EmptyImg>
            <EmptyMsg>No Alumnis Found</EmptyMsg>
          </Empty>
        )
        }
        <Pagination
          pageChange={pageChange}
          totalPages={totalPages}
          page={page}
        />
      </Container>
    </>
  );
};

export default AlumniAdminDashboard