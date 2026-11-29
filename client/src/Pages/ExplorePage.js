import React, { useState, useEffect } from "react";
import styled from "styled-components";
import Jumbotron from "../Components/CommonComponents/Jumbotron";
import TeamsDescriptionCard from "../Components/CommonComponents/TeamsDescriptionCard";
import ProfileCard from "../Components/CommonComponents/ProfileCard";
import Loading from "../Components/CommonComponents/Loader";
import empty from "../Images/CommonComponents/Empty.svg";
import { getExplore, searchExplore } from "../Services/explore";
import { toast } from "react-toastify";

const MainWrapper = styled.main`
  margin: 0 auto;
  max-width: 100%;
  padding-right: 0;
  @media ${(props) => props.theme.MediaQueries.l.query} {
    padding-left: 53px;
  }
`;

const Container = styled.section`
  margin: 0 auto;
  /* max-width: 300px; */
  @media ${(props) => props.theme.MediaQueries.m.query} {
    max-width: 700px;
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    max-width: 1300px;
  }
`;

const Component = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
`;

const PadDiv = styled.div`
  margin: 15px;
`;

const Title = styled.h1`
  color: ${(props) => props.theme.Colors.HeaderText};
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  font-weight: 700;
  font-size: 19px;
  padding: 20px 15px;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    width: 100%;
    font-size: 26px;
    margin-bottom: 35px;
    max-width: 500px;
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    max-width: unset;
  }
`;

const FlexDiv = styled.div`
  padding: 0 20px;
  display: grid;
  justify-items: center;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  grid-gap: 20px;
  @media ${(props) => props.theme.MediaQueries.l.query} {
    justify-items: flex-start;
  }
`;

const FlexTeamDiv = styled.div`
  padding: 0 20px;
  display: grid;
  justify-items: center;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  grid-gap: 20px;
  @media ${(props) => props.theme.MediaQueries.xl.query} {
    justify-items: flex-start;
    grid-template-columns: repeat(auto-fill, minmax(290px, 1fr));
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

const ExplorePage = () => {
  const [loading, setLoading] = useState(false);
  const [student, setStudent] = useState([]);
  const [team, setTeam] = useState([]);
  const [alumni, setAlumni] = useState([]);
  const [searchData, setSearchData] = useState("");
  const [width, setWidth] = useState(
    window.innerWidth < 640 ? 6 : window.innerWidth < 992 ? 9 : window.innerWidth < 1103 ? 8 : window.innerWidth < 1313 ? 10 : 12
  );
  window.onresize = (e) => {
    setWidth(
      e.target.innerWidth < 640 ? 6 : e.target.innerWidth < 992 ? 9 : e.target.innerWidth < 1103 ? 8 : e.target.innerWidth < 1313 ? 10 : 12
    );
  };

  useEffect(() => {
    document.title = "Explore";
    setLoading(true);
    if (searchData === "") {
      getExplore()
        .then((result) => {
          setStudent(result.data.data.students);
          setTeam(result.data.data.teams);
          
          setAlumni(result.data.data.alumnis);
          setLoading(false);
        })
        .catch((err) => {
          toast.warn(err.response.data.message);
          setLoading(false);
        });
    } else {
      searchExplore(searchData)
        .then((result) => {
          if (result.data !== "No results found") {
             setStudent(result.data.data.students);
             setAlumni(result.data.data.alumnis);
          }
          else {
            setStudent([]);
            setAlumni([]);
            toast.warn(result.data);
          }
          setLoading(false);
        })
        .catch((err) => {
          toast.warn(err.response.data.message);
          setLoading(false);
        });
    }
  }, [searchData]);

  return (
    <>
      {loading && <Loading />}
      <MainWrapper>
        <Jumbotron
          label="Explore GST'ians"
          body="Looking for a friend? Well we've got you covered!"
          placeholder="Search for gstians"
          setSearch={setSearchData}
          explore
        />
        <Container>
          {!searchData ? <Title>GSTians you may know</Title> : <Title>Students</Title>}
          {student.length !== 0 ? (
            <Component>
              <FlexDiv explore>
                {student.slice(0, width).map((student, index) => (
                  <PadDiv key={index}>
                    <ProfileCard
                      Name={student.name}
                      RoleName={student.role}
                      student
                      ProfileImage={student}
                      SocialProfiles={student.role.socialProfile}
                      isGstian
                      slug={student.role.slug}
                      email={student.email}
                    />
                  </PadDiv>
                ))}
              </FlexDiv>
            </Component>
          ) : (
            <Empty>
              <EmptyImg>
                <img src={empty} alt="Empty"></img>
              </EmptyImg>
              <EmptyMsg>No students found</EmptyMsg>
            </Empty>
          )}

          {!searchData ? <Title>Alumnis you may know</Title> : <Title>Alumnis</Title>}
          {alumni.length !== 0 ? (
            <Component>
              <FlexDiv explore>
                {alumni.slice(0, width).map((alumni, index) => (
                  <PadDiv key={index}>
                    <ProfileCard
                      Name={alumni.name}
                      RoleName={alumni.role}
                      alumni
                      ProfileImage={alumni}
                      SocialProfiles={alumni.role.socialProfile}
                      isGstian
                      slug={alumni.role.slug}
                      email={alumni.email}
                    />
                  </PadDiv>
                ))}
              </FlexDiv>
            </Component>
          ) : (
            <Empty>
              <EmptyImg>
                <img src={empty} alt="Empty"></img>
              </EmptyImg>
              <EmptyMsg>No alumnis found</EmptyMsg>
            </Empty>
          )}

          {searchData === "" && (
            <Component primary>
              <Title>Teams you may be interested in</Title>
              <FlexTeamDiv explore>
                {team.map((teamData, index) => {
                  return (
                    <PadDiv key={index}>
                      <TeamsDescriptionCard
                        Backcover={teamData.role.backcover}
                        Profile={teamData.profile}
                        Name={teamData.name}
                        Slug={teamData.role.slug}
                        About={teamData.role.body}
                        SocialProfiles={teamData.role.socialProfile}
                        Email={teamData.email}
                      />
                    </PadDiv>
                  );
                })}
              </FlexTeamDiv>
            </Component>
          )}
        </Container>
      </MainWrapper>
    </>
  );
};

export default ExplorePage;
