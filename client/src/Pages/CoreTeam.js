import React, { useState, useEffect } from "react";
import styled from "styled-components";
import Loader from "../Components/CommonComponents/Loader";
import ImagePopup from "../Components/CommonComponents/ImagePopup";
import empty from "../Images/CommonComponents/Empty.svg";
import { academicYear } from "../Constants/constant";
import { toast } from "react-toastify";
import TeamsDescriptionCard from "../Components/CommonComponents/TeamsDescriptionCard";
import CoreMember from "../Components/CommonComponents/CoreMember";
import { getCoreMembers } from "../Services/developer";
import Council from "../Images/Council.JPG";
import logo from "../Images/studentcouncil.jpg";
import Pagination from "../Components/CommonComponents/Pagination";
import councilIncharge from "../Images/CouncilIncharge.jpeg"

const MainWrapper = styled.main`
  @media ${(props) => props.theme.MediaQueries.m.query} {
    display: flex;
    gap: 30px;
    max-width: 740px;
    flex-direction: row-reverse;
    justify-content: space-evenly;
    margin: 0 auto;
    margin-top: 50px;
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    /* flex-wrap: nowrap; */
    max-width: 1400px;
    padding-left: 52px;
    margin-top: unset;
  }
`;

const RightSection = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  /* width: 300px; */
  margin: 0 auto;
  padding: 0 30px;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    width: 900px;
    margin-top: unset;
    padding: 0 10px;
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    padding: 40px 0px 0 15px;
  }
`;

const LeftSection = styled.div`
  display: flex;
  flex-direction: column;
  @media ${(props) => props.theme.MediaQueries.l.query} {
    padding: 64px 15px 0 0px;
  }
`;

const Title = styled.h1`
  color: ${(props) => props.theme.Colors.HeaderText};
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  font-weight: 700;
  font-size: 20px;
  padding: 0 10px 30px 0px;
  text-align: center;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    text-align: unset;
    font-size: 26px;
    padding-left: 30px;
  }
`;

const Wrapper = styled.div`
  width: 100%;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    padding-top: ${(props) => (props.events ? "7px" : "30px")};
  }
`;

const Content = styled.section`
  display: flex;
  flex-direction: column;
`;

const Sticky = styled.div`
  top: 0px;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    position: sticky;
    top: 76px;
  }
  &.active {
    position: unset;
  }
`;

const Filter = styled.div`
  /* padding: 0 10px; */
  width: 300px;
  margin: 0 auto;
  /* @media ${(props) => props.theme.MediaQueries.l.query} { */
  border: 1.5px solid ${(props) => props.theme.Colors.PlaceholderBorder};
  display: flex;
  flex-direction: column;
  justify-content: space-evenly;
  padding: 25px;
  height: 130px;
  margin-bottom: 30px;
  /* margin: 0 auto; */
  /* width: 350px; */
  border-radius: 28px;
  /* margin-left: 20px; */
  /* } */
`;

const Year = styled.h1`
  color: ${(props) => props.theme.Colors.HeaderText};
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  font-weight: 700;
  font-size: 20px;
  margin-bottom: 16px;
`;

const Form = styled.form`
  margin-bottom: 10px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  @media ${(props) => props.theme.MediaQueries.l.query} {
    flex-direction: row;
  }
`;
const Select = styled.select`
  width: 200px;
  height: 50px;
  border: 0.7px solid ${(props) => props.theme.Colors.PlaceholderBorder};
  box-sizing: border-box;
  border-radius: 10px;
  margin-right: 22px;
  font-size: 16px;
  padding-left: 10px;
  color: ${(props) => props.theme.Colors.PlaceholderText};
  background-color: ${(props) => props.theme.Colors.PlaceholderBg};
  @media ${(props) => props.theme.MediaQueries.m.query} {
    width: 600px;
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    width: 250px;
  }
`;

const Button = styled.button`
  border-radius: 10px;
  border: none;
  width: 60px;
  height: 40px;
  font-size: 16px;
  font-weight: 500;
  background-color: ${(props) => props.theme.Colors.YellowBtn};
  color: ${(props) => props.theme.Colors.White};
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

const CardContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  grid-gap: 50px;
  margin: 0 auto;
  justify-items: center;
  align-items: center;
`;

const Div = styled.div`
  max-width: 290px;
  margin: 30px auto;
  @media ${(props) => props.theme.MediaQueries.l.query} {
    margin-top: 0;
  }
`;

const Page = styled.div`
  margin-top: 50px;
`;

const CoreTeam = () => {
  const [totalPages, setTotalPages] = useState(0);
  const [page, setPage] = useState(1);
  const [year, setYear] = useState("2022-23");
  const [tempYear, setTempYear] = useState("2022-23");
  const [model, setModel] = useState(false);
  const [image, setImage] = useState("");
  const [loading, setLoading] = useState(false);
  const [members, setMembers] = useState([]);
  let limit = 16;


  const pageChange = (pageNo) => {
    setPage(pageNo);
  };

  useEffect(() => {
    setLoading(true);
    getCoreMembers(year, page, page == 1 ? 15 : limit)
      .then((result) => {
        setLoading(false);
        setMembers(result.data.data);
        setTotalPages(result.data.totalPages);
        document.title = "Core Team";
      })
      .catch((err) => {
        setMembers(null);
        toast.warn(err.response.data.message);
        setLoading(false);
      });
  }, [year, page]);

  return (
    <>
      {loading && <Loader />}
      {model && <ImagePopup setModel={setModel} Image={image} />}
      <MainWrapper>
        <LeftSection>
          <Sticky>
            <Div>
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
            </Div>
            <Wrapper>
              <Filter>
                <Year>Select Year</Year>
                <Form>
                  <Select
                    onChange={({ target: { value } }) => setTempYear(value)}
                  >
                    <option selected disabled>
                      Select a year
                    </option>
                    {academicYear.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </Select>
                  <Button type="button" onClick={() => setYear(tempYear)}>
                    Go
                  </Button>
                </Form>
              </Filter>
            </Wrapper>
          </Sticky>
        </LeftSection>

        <RightSection>
          <Content>
            <Wrapper>
              <Title>Core Team {year}</Title>
              {members && members.length !== 0 ? (
                <CardContainer>
                  {page == 1 && (
                    <CoreMember
                      Name="Dr. Smitha S Kumar"
                      role="Student Council Incharge"
                      Profile={councilIncharge}
                    />
                  )}
                  {members.map((card, index) => (
                    <>
                      <CoreMember
                        key={index}
                        Name={card.user.name}
                        role={card.position}
                        Profile={card.user.profile}
                        slug={card.user.role.slug}
                        email={card.user.email}
                        SocialProfiles={card.user.role.socialProfile}
                      />
                    </>
                  ))}
                </CardContainer>
              ) : (
                <Empty>
                  <EmptyImg>
                    <img src={empty} alt="Empty"></img>
                  </EmptyImg>
                  <EmptyMsg>Nothing to see here</EmptyMsg>
                </Empty>
              )}
            </Wrapper>
          </Content>
          <Page>
            {members && (
              <Pagination
                pageChange={pageChange}
                totalPages={totalPages}
                page={page}
              />
            )}
          </Page>
        </RightSection>
      </MainWrapper>
    </>
  );
};

export default CoreTeam;
