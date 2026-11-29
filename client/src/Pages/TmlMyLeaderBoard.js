import React, { useState, useEffect } from "react";
import styled from "styled-components";
import Jumbotron from "../Components/CommonComponents/Jumbotron";
import { getLeaderboard } from "../Services/tml";
import Loader from "../Components/CommonComponents/Loader";
import { toast } from "react-toastify";

const Container = styled.main`
  background: #000 !important;
  max-width: unset;
  padding-right: 0;
  padding-bottom: 0 !important;
  @media ${(props) => props.theme.MediaQueries.l.query} {
    padding-left: 53px;
  }
`;

const Wrapper = styled.div`
  overflow-x: auto;
  padding-bottom: 32px;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    /* padding-left: 10px; */
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    /* padding-left: 52px; */
  }
`;

const MainTable = styled.table`
  max-width: 900px;
  margin: 0 auto;
  border: 1px solid #404040;
`;

const TableHeader = styled.th`
  color: white;
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  border-bottom: 1px solid #404040;
  text-align: ${(props) => (props.center ? "center" : "left")};
  /* width: 160px; */
  height: 48px;
  font-size: 14px;
  padding-left: ${(props) => (props.pad ? "15px" : "5px")};
  font-weight: 600;
  min-width: ${({ divwidth }) => {
    if (divwidth === "Rank") return "100px";
    else if (divwidth === "BranchName") return "300px";
    else if (divwidth === "Score") return "150px";
    else if (divwidth === "Option") return "10px";
  }};

  &.all {
    display: none;
  }
`;

const TableData = styled.td`
  padding-left: ${(props) => (props.pad ? "15px" : "5px")};
  color: white;
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  height: 48px;
  font-size: 14px;
  font-weight: 600;
  overflow: hidden;
  text-overflow: ellipsis;
  text-align: ${(props) => (props.center ? "center" : "left")};
  max-width: 280px;
`;

const Row = styled.div`
  display: flex;
  height: 40px;
  justify-content: space-between;
  width: 200px;
  margin: 0 auto;
  @media ${(props) => props.theme.MediaQueries.l.query} {
    width: 300px;
  }
`;

const TmlMyLeaderBoard = () => {
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState([
    {
      branch: "",
      points: "",
    },
  ]);
  const [maxPoints, setMaxPoints] = useState(0);

  useEffect(() => {
    document.title = "TML | Lakshya Dashboard";
    setLoading(true);
    getLeaderboard()
      .then((result) => {
        setResponse(result.data.data);
        setLoading(false);
        setMaxPoints(result.data.data[0].points);
      })
      .catch((err) => {
        setResponse(null);
        setLoading(false);
        toast.warn(err.response.data.message);
      });
  }, []);

  return (
    <>
    {loading && <Loader />}
    <Container>
      <Jumbotron
        label="Lakshya Dashboard"
        disabled={true}
        tml
        Leaderboard={true}
        ButtonTxt="Upload file"
      />
      <Wrapper>
        <MainTable>
          <tbody>
            <tr>
              <TableHeader divwidth="Rank" pad>
                Rank
              </TableHeader>
              <TableHeader divwidth="BranchName">Branch Name</TableHeader>
              <TableHeader divwidth="Score">Score</TableHeader>
            </tr>
            {response.map((data, index) => {
                  return (
                    <>
                    <tr>
                        <TableData pad>{index + 1}</TableData>
                        <TableData>{data.branch}</TableData>
                        <TableData>{data.points} pts</TableData>
                      </tr>
                    </>
                  );
                })}
          </tbody>
        </MainTable>
      </Wrapper>
    </Container>
    </>
  );
};

export default TmlMyLeaderBoard;
