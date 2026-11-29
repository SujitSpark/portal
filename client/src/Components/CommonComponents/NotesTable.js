import styled from "styled-components";
import { useState } from "react";
import Popup from "../Popup";
import { notesDelete } from "../../Services/notes";
import { toast } from "react-toastify";

const Wrapper = styled.div`
  overflow-x: auto;
  margin-bottom: 32px;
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
  border: 1px solid ${(props) => props.theme.Colors.PlaceholderBorder};
`;

const NotesHeader = styled.th`
  color: ${(props) => props.theme.Colors.Blackwhite};
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  border-bottom: 1px solid ${(props) => props.theme.Colors.Blackwhite};
  text-align: ${(props) => (props.center ? "center" : "left")};
  /* width: 160px; */
  height: 48px;
  font-size: 14px;
  padding-left: ${(props) => (props.pad ? "15px" : "5px")};
  font-weight: 600;
  min-width: ${({ divwidth }) => {
    if (divwidth === "Title") return "160px";
    else if (divwidth === "Subject") return "320px";
    else if (divwidth === "Uploaded") return "224px";
    else if (divwidth === "Semester") return "160px";
    else if (divwidth === "Branch") return "128px";
    else if (divwidth === "Link") return "128px";
    else if (divwidth === "Delete") return "48px";
  }};

  &.all {
    display: none;
  }
`;

const NotesData = styled.td`
  padding-left: ${(props) => (props.pad ? "15px" : "5px")};
  color: ${(props) => props.theme.Colors.LabelText};
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  height: 48px;
  font-size: 14px;
  font-weight: 600;
  overflow: hidden;
  text-overflow: ellipsis;
  text-align: ${(props) => (props.center ? "center" : "left")};
  max-width: 280px;
`;

const LinkTag = styled.a`
  /* color: ${(props) => props.theme.Colors.HeaderText}; */
  color: #4198ff;
  font-size: 14px;
  padding: 5px 10px;
  /* border: 1px solid ${(props) => props.theme.Colors.HeaderText}; */
  border: 1px solid #4198ff;
  cursor: pointer;
  border-radius: 5px;

  &.hidden {
    display: none;
  }
`;

const Delete = styled.a`
  cursor: pointer;
  & box-icon {
    height: 19.2px;
    fill: ${(props) => props.theme.Colors.LabelText};
  }

  &.delete box-icon {
    fill: #ff5d61;
  }
`;

const NotesTable = ({ all, notes,value, setValue, setLoading }) => {
  const [buttonPop, setButtonPop] = useState(false);
  const [i, setI] = useState(0);
  const [id, setId] = useState(0);

  const deleteNotes = () => {
    setLoading(true);
    notesDelete(id)
      .then(() => {
        setLoading(false);
        toast.success("Notes Deleted Successfully");
        setValue(true);
      })
      .catch((err) => {
        setLoading(false);
        toast.warn(err.response.data.message);
      });
  };
  return (
    <>
      <Wrapper>
        <MainTable>
          <tbody>
            <tr>
              <NotesHeader divwidth="Title" pad>
                Title
              </NotesHeader>
              <NotesHeader divwidth="Subject">Subject</NotesHeader>
              <NotesHeader divwidth="Uploaded">Uploaded by</NotesHeader>
              <NotesHeader divwidth="Semester">Semester</NotesHeader>
              <NotesHeader divwidth="Branch">Branch</NotesHeader>
              <NotesHeader divwidth="Link" center>
                Link
              </NotesHeader>
              <NotesHeader
                divwidth="Delete"
                center
                className={`${all ? "all" : null}`}
              ></NotesHeader>
            </tr>
            {notes.map((notes, index) => (
              <tr key={index}>
                <NotesData pad>{notes.title}</NotesData>
                <NotesData>{notes.subject}</NotesData>
                <NotesData>{notes.createdBy.name}</NotesData>
                <NotesData>{notes.semester}</NotesData>
                <NotesData>{notes.branch}</NotesData>
                <NotesData center>
                  <LinkTag href={notes.link} target="_blank">
                    Click Here
                  </LinkTag>
                </NotesData>
                {!all && (
                  <NotesData center>
                    <Delete
                      onClick={() => {
                        setButtonPop(true);
                        setI(index);
                        setId(notes._id);
                      }}
                      className="delete"
                    >
                      <box-icon type="solid" name="trash-alt"></box-icon>
                    </Delete>
                  </NotesData>
                )}
              </tr>
            ))}
            {buttonPop && (
              <Popup
                trigger={buttonPop}
                setTrigger={setButtonPop}
                type="notes"
                name={notes[i].title}
                deletes={deleteNotes}
              />
            )}
          </tbody>
        </MainTable>
      </Wrapper>
    </>
  );
};

export default NotesTable;
