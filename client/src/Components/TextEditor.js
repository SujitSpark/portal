import React from "react";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import styled from "styled-components";

const Wrapper = styled.div`
  .quill {
    margin: 7px 0 20px 0;
  }

  .ql-toolbar.ql-snow {
    border-radius: 5px 5px 0 0;
  }

  .ql-snow {
    border-radius: 0 0 5px 5px;
  }

  .ql-editor {
    height: 20rem;
    border-color: #083f5f;
    color: ${(props) => props.theme.Colors.HeaderText};
  }
  .ql-editor.ql-blank::before {
    color: ${(props) => props.theme.Colors.PlaceholderText};
  }
  .ql-formats {
    color: ${(props) => props.theme.Colors.Blackwhite};
  }
  .ql-toolbar.ql-snow,
  .ql-container.ql-snow {
    border: none;
    border: 0.2px solid ${(props) => props.theme.Colors.PlaceholderBorder};
  }
  .ql-snow .ql-stroke {
    stroke: ${(props) => props.theme.Colors.Blackwhite};
  }
  .ql-snow .ql-fill {
    fill: ${(props) => props.theme.Colors.Blackwhite};
  }
  .ql-snow .ql-picker-label {
    color: ${(props) => props.theme.Colors.Blackwhite};
    &:focus {
      outline: none;
      border: none;
    }
  }
`;

const TextEditor = ({ setData, data, create }) => {
  const handleBody = (value) => {
    if (data.body || create) {
      setData({ ...data, body: value });
    }
  };
  return (
    <Wrapper>
      <ReactQuill
        theme="snow"
        placeholder="Write something here.."
        value={data.body}
        modules={
          (module = {
            toolbar: [
              ["bold", "italic", "underline", "strike"],
              [{ list: "ordered" }, { list: "bullet" }],
              ["link"],
              ["clean"],
            ],
          })
        }
        onChange={handleBody}
      ></ReactQuill>
    </Wrapper>
  );
};

export default TextEditor;
