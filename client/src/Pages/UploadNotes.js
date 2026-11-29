import React, { useState, useEffect } from "react";
import styled from "styled-components";
import empty from "../Images/CommonComponents/Empty.svg";
import Pagination from "./../Components/CommonComponents/Pagination";
import Loader from "../Components/CommonComponents/Loader";
import {
  Title,
  Formlabel,
  FormSelect,
  Form,
  FormData,
} from "../Components/CommonComponents/Forms";
import NotesTable from "../Components/CommonComponents/NotesTable";
import { subjectList, semester, branch } from "../Constants/constant";
import { uploadNotes, myNotes } from "../Services/notes";
import { toast } from "react-toastify";

const MainWrapper = styled.main`
  margin: 0 auto;
  @media ${(props) => props.theme.MediaQueries.s.query} {
    max-width: 570px;
  }
  @media ${(props) => props.theme.MediaQueries.m.query} {
    max-width: 740px;
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    padding-left: 52px;
    max-width: 1400px;
  }
`;

const FlexDiv = styled.div`
  display: flex;
  justify-content: center;
  margin: 48px auto;
  @media ${(props) => props.theme.MediaQueries.l.query} {
    justify-content: flex-end;
  }
`;

const ClearButton = styled.button`
  background: none;
  color: ${(props) => props.theme.Colors.LightGrey};
  border: 2px solid ${(props) => props.theme.Colors.LightGrey};
  border-radius: 20px;
  padding: 16px 38.4px;
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  font-weight: 700;
  font-size: 14px;
  margin-right: 16px;
  cursor: pointer;
`;

const CreateButton = styled.button`
  background-color: ${(props) => props.theme.Colors.YellowBtn};
  color: ${(props) => props.theme.Colors.White};
  border: 1px solid ${(props) => props.theme.Colors.YellowBtn};
  border-radius: 20px;
  padding: 16px 38.4px;
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  font-weight: 700;
  font-size: 14px;
  cursor: pointer;
  &:hover {
    background-color: ${(props) => props.theme.Colors.YellowBtnHover};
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

const TableWrapper = styled.section`
  padding: 15px 15px 0 15px;
  margin: 0 auto;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    max-width: 740px;
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    max-width: 1400px;
  }
`;

const Note = styled.p`
  color: ${(props) => props.theme.Colors.HeaderText};
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  font-weight: 600;
  margin-top: -10px;
  font-size: 11.2px;
  @media ${(props) => props.theme.MediaQueries.l.query} {
    font-size: 12.8px;
  }
`;

const UploadNotes = () => {
  let temp;
  const subjects = (SemOpt, BranchOpt) => {
    if (SemOpt === "Semester 1") temp = "Sem1";
    if (SemOpt === "Semester 2") temp = "Sem2";
    if (SemOpt === "Semester 3") temp = "Sem3_" + BranchOpt;
    if (SemOpt === "Semester 4") temp = "Sem4_" + BranchOpt;
    if (SemOpt === "Semester 5") temp = "Sem5_" + BranchOpt;
    if (SemOpt === "Semester 6") temp = "Sem6_" + BranchOpt;
    if (SemOpt === "Semester 7") temp = "Sem7_" + BranchOpt;
    if (SemOpt === "Semester 8") temp = "Sem8_" + BranchOpt;
    if (subjectList[temp]) return subjectList[temp];
    else return [];
  };

  const [value, setValue] = useState(false);
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState({
    title: "",
    driveLink: "",
    semester: "",
    subject: "",
    branch: "",
  });
  const [notes, setNotes] = useState([]);
  const [totalPages, setTotalPages] = useState(0);
  const [page, setPage] = useState(1);
  const pageChange = (pageNo) => setPage(pageNo);

  const upload = () => {
    let regex = new RegExp(
      /(ftp|http|https):\/\/(\w+:{0,1}\w*@)?(\S+)(:[0-9]+)?(\/|([\w#!:.?+=&%@!-]))?/
    );
    if (!data.title.trim()) {
      toast.warn("Please provide a title");
      return false;
    } else if (!data.driveLink.match(regex)) {
      toast.warn("Please provide a proper link");
      return false;
    } else if (!semester.includes(data.semester)) {
      toast.warn("Please provide the semester");
      return false;
    } else if (!branch.includes(data.branch)) {
      toast.warn("Please provide the branch");
      return false;
    }else if (!subjectList[temp].includes(data.subject)) {
      toast.warn("Please provide the subject");
      return false;
    }

    uploadNotes(data)
      .then(() => {
        toast.success("Notes Uploaded Successfully");
        setData({
          title: "",
          driveLink: "",
          semester: "",
          subject: "",
          branch: "",
        });
        setValue(true);
      })
      .catch((err) => {
        toast.warn(err.response.data.message);
      });
  };

  useEffect(() => {
    document.title = `Create Your Notes`;
    setLoading(true);
    myNotes(page)
      .then((result) => {
        setValue(false);
        if (result.data.message !== "You haven't uploaded anything yet") {
          setNotes(result.data.data.myUploads);
          setTotalPages(result.data.data.totalPage);
        } else {
          setNotes(null);
        }
        setLoading(false);
      })
      .catch((err) => {
        toast.warn(err.response.data.message);
        setLoading(false);
      });
  }, [page, value]);

  return (
    <>
      {loading && <Loader />}
      <MainWrapper>
        <Title>Upload Notes</Title>
        <Form name="upload">
          <Formlabel>Notes Title *</Formlabel>
          <FormData
            placeholder="Enter Notes title"
            value={data.title}
            onChange={(e) => setData({ ...data, title: e.target.value })}
          />
          <Formlabel>Drive Link *</Formlabel>
          <FormData
            placeholder="Enter Drive link"
            value={data.driveLink}
            onChange={(e) => setData({ ...data, driveLink: e.target.value })}
          />
          <Note>Note: Upload the drive link which is accessible to all</Note>
          <Formlabel>Semester *</Formlabel>
          <FormSelect
            onChange={(e) => setData({ ...data, semester: e.target.value })}
            value={data.semester}
          >
            <option value="" selected disabled>
              Choose semester
            </option>
            <option value="Semester 1"> Semester 1 </option>
            <option value="Semester 2">Semester 2</option>
            <option value="Semester 3">Semester 3</option>
            <option value="Semester 4">Semester 4</option>
            <option value="Semester 5">Semester 5</option>
            <option value="Semester 6">Semester 6</option>
            <option value="Semester 7">Semester 7</option>
            <option value="Semester 8">Semester 8</option>
          </FormSelect>
          <Formlabel>Branch *</Formlabel>
          <FormSelect
            onChange={(e) => setData({ ...data, branch: e.target.value })}
            value={data.branch}
          >
            <option value="" selected disabled>
              Choose branch
            </option>
            <option value="CE">CE</option>
            <option value="IT">IT</option>
            <option value="EXTC">EXTC</option>
            <option value="ME">ME</option>
            <option value="PPT">PPT</option>
            <option value="ECS">ECS</option>
            <option value="AIDS">AIDS</option>
            <option value="AIML">AIML</option>
            <option value="CSE">CSE</option>
          </FormSelect>
          <Formlabel>Subject *</Formlabel>
          <FormSelect
            onChange={(e) => setData({ ...data, subject: e.target.value })}
            value={data.subject}
          >
            <option value="" selected disabled>
              Choose subject
            </option>
            {subjects(data.semester, data.branch).map((item) => {
              return (
                <option value={item} key={item}>
                  {item}
                </option>
              );
            })}
          </FormSelect>
          <FlexDiv>
            <ClearButton
              type="button"
              onClick={() => {
                setData({
                  title: "",
                  driveLink: "",
                  semester: "",
                  subject: "",
                  branch: "",
                });
              }}
            >
              CLEAR
            </ClearButton>
            <CreateButton type="button" onClick={upload}>
              CREATE
            </CreateButton>
          </FlexDiv>
        </Form>
        <Title>My Uploads</Title>
        {notes && notes.length !== 0 ? (
          <TableWrapper>
            <NotesTable
              notes={notes}
              setValue={setValue}
              setLoading={setLoading}
            />
            <Pagination
              pageChange={pageChange}
              totalPages={totalPages}
              page={page}
            />
          </TableWrapper>
        ) : (
          <Empty>
            <EmptyImg>
              <img src={empty} alt="Empty"></img>
            </EmptyImg>
            <EmptyMsg>No Notes Uploaded</EmptyMsg>
          </Empty>
        )}
      </MainWrapper>
    </>
  );
};

export default UploadNotes;
