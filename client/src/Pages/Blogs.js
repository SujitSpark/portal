import React, { useEffect, useState } from "react";
import styled from "styled-components";
import Jumbotron from "../Components/CommonComponents/Jumbotron";
import BlogCard from "../Components/BlogsCard";
import Pagination from "../Components/CommonComponents/Pagination";
import Loader from "../Components/CommonComponents/Loader";
import { getBlog } from "../Services/blog";
import { toast } from "react-toastify";
import empty from "../Images/CommonComponents/Empty.svg";

const Div = styled.main`
  max-width: unset;
  padding-right: 0;
  padding-bottom: 20px !important;
  @media ${(props) => props.theme.MediaQueries.l.query} {
    padding-left: 53px;
  }
`;

const BlogsWrapper = styled.div`
  max-width: 1440px;
  margin: 0 auto;
  margin-top: 50px;
`;

const BlogsContainer = styled.div`
  margin-bottom: 32px;
  max-width: 1300px;
  margin: 0 auto;
  padding: 0 10px;
  display: grid;
  justify-items: center;
  grid-gap: 35px;
  @media ${(props) => props.theme.MediaQueries.s.query} {
    font-size: 19.2px;
    padding: 0 20px;
    grid-template-columns: repeat(auto-fill, minmax(310px, 1fr));
  }
  @media ${(props) => props.theme.MediaQueries.m.query} {
    padding: 0 30px;
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    grid-gap: 85px;
  }
`;

const Empty = styled.div`
  margin: 0 auto;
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

const Blogs = () => {
  // const user = useSelector((state) => state.user);

  const [response, setResponse] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchData, setSearchData] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [value, setValue] = useState(false);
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
    document.title = "Blogs"
    setValue(false);
    setLoading(true);
    getBlog(page, limit, searchData)
      .then((result) => {
        setResponse(result.data.data.searchData);
        setTotalPages(result.data.data.totalPages);
        setLoading(false);
      })
      .catch((err) => {
        setResponse(null);
        setLoading(false);
        toast.warn(err.response.data.message);
      });
  }, [page, searchData, value, limit]);

  return (
    <>
      {loading && <Loader />}
      <Div>
        <Jumbotron
          label="GST Blogs"
          searchField="title"
          body="Put your thoughts into words and share it with the world!"
          placeholder="Search for blogs"
          setSearch={setSearchData}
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
                    key={index}
                    title={data.title}
                    image={data.image}
                    name={data.createdBy.name}
                    date={displayTime}
                    slug={data.slug}
                    disabled={true}
                    roleModel={data.createdBy.roleModel}
                    likesCount={data.likes}
                    setValue={setValue}
                  />
                );
              })}
            </BlogsContainer>
          ) : (
            <Empty empty>
              <EmptyImg>
                <img src={empty} alt="Empty"></img>
              </EmptyImg>
              <EmptyMsg>No blogs found</EmptyMsg>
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
      </Div>
    </>
  );
};

export default Blogs;
