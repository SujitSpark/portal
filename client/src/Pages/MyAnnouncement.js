import React, { useState, useEffect } from "react";
import styled from "styled-components";
import { getMyAnnouncement } from "../Services/announcements";
import { deleteAnnouncement ,deleteNotification} from "../Services/announcements";
import AnnounceCard from "../Components/AnnounceCard";
import Jumbotron from "../Components/CommonComponents/Jumbotron";
import Pagination from "../Components/CommonComponents/Pagination";
import Loader from "../Components/CommonComponents/Loader";
import empty from "../Images/CommonComponents/Empty.svg";
import { toast } from "react-toastify";

const Container = styled.main`
  max-width: unset;
  margin: 0 auto;
  padding-right: 0;
  @media ${(props) => props.theme.MediaQueries.l.query} {
    padding-left: 53px;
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

const MyAnnouncement = () => {
  const [page, setPage] = useState(1);
  const [response, setResponse] = useState([]);
  const [loading, setLoading] = useState(false);
  const [value, setValue] = useState(false);
  const [totalPages, setTotalPages] = useState(0);
  const [buttonPop, setButtonPop] = useState(false);
  const [del, setDel] = useState({
    slug: "",
    title: "",
  });
  let limit = 8;
  let displayTime;
  let currentDate = new Date();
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

  const deleteCard = (slug) => {
    setLoading(true);
    deleteAnnouncement(slug)
      .then((result) => {
        setValue(true);
        setLoading(false);
        setButtonPop(false);
        toast.success(result.data.message);
        if(result){
          deleteNotification(slug)
          .then((result) =>{
            if(result.data.success){
              console.log("Notification deleted")
            }
          })
        }
      })
      .catch((err) => {
        toast.warn(err.response.data.message);
      });
  };

  const handleDelete = (title, slug) => {
    setDel({
      ...del,
      slug: slug,
      title: title,
    });
    setButtonPop(true);
  };

  useEffect(() => {
    document.title = "My Announcements"
    setValue(false);
    setLoading(true);
    getMyAnnouncement(page, limit)
      .then((result) => {
        setResponse(result.data.data);
        setTotalPages(result.data.totalPages);
        setLoading(false);
      })
      .catch((err) => {
        setResponse(null);
        setLoading(false);
      });
  }, [page, limit, value]);

  return (
    <>
      {loading && <Loader />}
      <Container>
        <Jumbotron
          label="My Announcements"
          disabled={true}
          BtnYellow={true}
          ButtonTxt="Add new announcement"
          announce
        />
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
                    new Date(data.createdAt).toDateString().slice(4, 7) + " " + date + " " + year)
                : valueCrossed(date, currentDate.getDate())
                ? (displayTime = currentDate.getDate() - date + "d ago")
                : valueCrossed(hours, currentDate.getHours())
                ? (displayTime = currentDate.getHours() - hours + "h ago")
                : valueCrossed(minutes, currentDate.getMinutes())
                ? (displayTime = currentDate.getMinutes() - minutes + "m ago")
                : (displayTime = "just now");

              return (
                <AnnounceCard
                  handleDelete={() => handleDelete(data.title, data.slug)}
                  delTitle={del.title}
                  buttonPop={buttonPop}
                  setButtonPop={setButtonPop}
                  deleteCard={() => deleteCard(del.slug)}
                  name={data.createdBy.name}
                  profile={data.createdBy.profile}
                  year={data.year}
                  branch={data.branch}
                  title={data.title}
                  content={data.body}
                  time={displayTime}
                  img={data.image}
                  link={data.link}
                  id={data._id}
                  slug={data.slug}
                  index={index}
                  roleModel={data.createdBy.roleModel}
                />
              );
            })
          ) : (
            <Empty>
              <EmptyImg>
                <img src={empty} alt=""></img>
              </EmptyImg>
              <EmptyMsg>No announcement created</EmptyMsg>
            </Empty>
          )}
        </div>
        {response && (
          <Pagination
            pageChange={pageChange}
            totalPages={totalPages}
            page={page}
          />
        )}
      </Container>
    </>
  );
};

export default MyAnnouncement;
