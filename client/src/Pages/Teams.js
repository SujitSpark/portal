import React, { useState, useEffect } from "react";
import styled from "styled-components";
import { useNavigate } from "react-router-dom";
import empty from "../Images/CommonComponents/Empty.svg";
import TeamsDescriptionCard from "../Components/CommonComponents/TeamsDescriptionCard";
import Jumbotron from "../Components/CommonComponents/Jumbotron";
import Pagination from "../Components/CommonComponents/Pagination";
import Loader from "../Components/CommonComponents/Loader";
import ImagePopup from "../Components/CommonComponents/ImagePopup";
import { getAllTeam } from "./../Services/team";
import { toast } from "react-toastify";
// import Council from "../Images/Council.JPG"
import Council from "../Images/Council 23-24.jpg"
import logo from "../Images/studentcouncil.jpg"

const MainWrapper = styled.main`
  max-width: unset;
  margin: 0 auto;
  padding-right: 0;
  padding-bottom: 0 !important;
  @media ${(props) => props.theme.MediaQueries.l.query} {
    padding-left: 53px;
  }
`;

const GridDiv = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(290px, 1fr));
  grid-gap: 20px;
  margin: 60px auto;
  padding: 0 15px;
  justify-items: center;
  align-items: center;
  max-width: 1300px !important;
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

const CoreTeam = styled.div`
  max-width: 290px;
  margin: 0 auto;
  @media ${(props) => props.theme.MediaQueries.l.query} {
    display: none;
  }
`;

const CoreTeamCard = styled.div`
  display: none;
  @media ${(props) => props.theme.MediaQueries.l.query} {
    display: flex;
    border: 1.5px solid ${(props) => props.theme.Colors.PlaceholderBorder};
    border-radius: 28px;
    margin: 0 auto;
    width: 800px;
    height: 275px;
    object-fit: cover;
  }
`;

const BackCover = styled.img`
  width: 460px;
  border-radius: 28px;
  cursor: pointer;
`;

const About = styled.div`
  margin: auto;
  padding: 0 30px 0 10px;
  /* margin-left: -50px; */
`;

const TeamSymbol = styled.img`
  cursor: pointer;
  width: 100px;
  height: 100px;
  aspect-ratio: 1;
  object-fit: cover;
  border: 6px solid;
  border-color: ${(props) => props.theme.Colors.PageBg};
  border-radius: 50%;
  margin: auto 0;
  margin-left: -50px;
  z-index: 10;
  position: relative;
`;

const Title = styled.h1`
  cursor: pointer;
  text-align: center;
  color: ${(props) => props.theme.Colors.HeaderText};
  font-family: ${(props) => props.theme.Fonts.Quicksand};
`;

const Desc = styled.p`
  color: ${(props) => props.theme.Colors.BodyText};
  font-family: ${(props) => props.theme.Fonts.Inter};
  text-align: justify;
  font-size: 13px;
`;

const Teams = () => {
  const navigate = useNavigate();
  let limit = 8;
  const [loading, setLoading] = useState(false);
  const [teams, setTeams] = useState([
    {
      name: "",
      profile: "",
      role: {
        slug: "",
        teamMember: [],
        backcover: "",
      },
    },
  ]);
  const [searchData, setSearchData] = useState("");
  const [totalPages, setTotalPages] = useState(0);
  const [page, setPage] = useState(1);
  const [model, setModel] = useState(false);
  const [image, setImage] = useState("");

  const pageChange = (pageNo) => {
    setPage(pageNo);
  };

  useEffect(() => {
    document.title = `Explore | Teams`;
    setLoading(true);
    getAllTeam(searchData, page, limit)
      .then((result) => {
        if (result.data.data) {
          setTeams(result.data.data.searchData);
          setTotalPages(result.data.data.totalPage);
        } else {
          setTeams([]);
          toast.warn(result.data);
        }
        setLoading(false);
      })
      .catch((err) => {
        toast.warn(err.response.data.message);
        setLoading(false);
      });
  }, [searchData, page, limit]);

  return (
    <>
      {loading && <Loader />}
      {model && <ImagePopup setModel={setModel} Image={image} />}
      <MainWrapper>
        <Jumbotron
          label="All our teams welcome you here"
          body="Explore various teams that'll make your college life vibrant"
          placeholder="Search for team"
          setSearch={setSearchData}
          teams
        />
        <CoreTeam>
          <TeamsDescriptionCard
            Backcover={Council}
            Profile={logo}
            Name="Student Council"
            About="The students’ council is the constitutional representative body of
            the student community at the college level. In addition to
            planning activities that contribute to the college spirit and
            community welfare, the student council is the voice of the student
            body."
            Core={true}
          />
        </CoreTeam>
        <CoreTeamCard>
          <BackCover
            src={Council}
            onClick={() => {
              setImage(Council);
              setModel(true);
            }}
            alt=""
          ></BackCover>
          <TeamSymbol
            src={logo}
            onClick={() => {
              setImage(logo);
              setModel(true);
            }}
            alt=""
          ></TeamSymbol>
          <About>
            <Title onClick={() => navigate(`../team/student-council`, { replace: false })}>
              Student Council
            </Title>
            <Desc>
              The students’ council is the constitutional representative body of
              the student community at the college level. In addition to
              planning activities that contribute to the college spirit and
              community welfare, the student council is the voice of the student
              body. They help share student ideas, interests and concerns with
              the college and the community.
            </Desc>
          </About>
        </CoreTeamCard>
        {teams.length !== 0 ? (
          <>
            <GridDiv>
              {teams.map((teams, index) => (
                <TeamsDescriptionCard
                  key={index}
                  Backcover={teams.role.backcover}
                  Profile={teams.profile}
                  Name={teams.name}
                  Slug={teams.role.slug}
                  About={teams.role.body}
                  SocialProfiles={teams.role.socialProfile}
                  Email={teams.email}
                />
              ))}
            </GridDiv>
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
            <EmptyMsg>No Teams Found</EmptyMsg>
          </Empty>
        )}
      </MainWrapper>
    </>
  );
};

export default Teams;
