import React, { useEffect, useState } from "react";
import styled from "styled-components";
import { getMyBlog} from "../Services/blog";
import BlogCard from "../Components/BlogsCard";
import Jumbotron from "../Components/CommonComponents/Jumbotron";
import Loader from "../Components/CommonComponents/Loader";
import Pagination from "../Components/CommonComponents/Pagination";
import empty from "../Images/CommonComponents/Empty.svg";

const Mainwrapper = styled.main`
  max-width: unset;
  margin: 0 auto;
  padding-right: 0;
  @media ${(props) => props.theme.MediaQueries.l.query} {
    padding-left: 53px;
  }
`;

const BlogsWrapper = styled.div`
  margin-top: 50px;
`;

const BlogsContainer = styled.div`
  margin: 0 auto;
  margin-bottom: 32px;
  max-width: 1400px;
  padding: 0 20px;
  display: grid;
  justify-content: center;
  justify-items: center;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  grid-gap: 60px;
  @media ${(props) => props.theme.MediaQueries.s.query} {
    font-size: 19.2px;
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


const Page = styled.div``;

const MyBlog = () => {
  const [value, setValue] = useState(false);
  const [response, setResponse] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [loading, setLoading] = useState(false);
  let limit = 12;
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
    document.title = "My Blogs"
    setValue(false)
    setLoading(true);
    getMyBlog(page, limit)
      .then((result) => {
        setResponse(result.data.data.searchData);
        setTotalPages(result.data.data.totalPage);
        setLoading(false);
      })
      .catch((err) => {
        setResponse(null);
        setLoading(false);
      });
  }, [page,limit, value]);

  return (
    <Mainwrapper>
      {loading && <Loader />}
      <Jumbotron
        disabled={true}
        label="My Blogs"
        BtnBlue
        ButtonTxt="Create new blog"
        blogs
      />
      <BlogsWrapper>
        {response ? (
          <BlogsContainer>
            {response.map((data, index) => {
              let year = new Date(data.createdAt).getFullYear();
              let month = parseInt(data.createdAt.slice(5, 7));
              let date = new Date(data.createdAt).getDate();
              let hours = new Date(data.createdAt).getHours();
              let minutes = new Date(data.createdAt).getMinutes();

              valueCrossed(month, currentDate.getMonth() + 1)
                ? (displayTime =
                    new Date(data.createdAt).toDateString().slice(0, 3) +
                    ", " +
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
                <BlogCard
                  title={data.title}
                  body={data.body}
                  image={data.image}
                  name={data.createdBy.name}
                  date={displayTime}
                  slug={data.slug}
                  disabled={false}
                  key={index}
                  setValue={setValue}
                />
              );
            })}
          </BlogsContainer>
        ) : (
          <Empty>
            <EmptyImg>
              <img src={empty} alt="Empty Box"></img>
            </EmptyImg>
            <EmptyMsg>No blogs created</EmptyMsg>
          </Empty>
        )}
      </BlogsWrapper>
      <Page>
        <Pagination
          pageChange={pageChange}
          totalPages={totalPages}
          page={page}
        />
      </Page>
    </Mainwrapper>
  );
};

export default MyBlog;
