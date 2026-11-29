import React, { useEffect } from "react";
import { useState } from "react";
import styled, { css } from "styled-components";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import { getMonth } from "../Services/academiccalendar";
import empty from "../Images/CommonComponents/Empty.svg";

const Tab = styled.main`
  margin: 0;
`;

const Container = styled.div`
  margin: 50px 30px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 50px;
  @media ${(props) => props.theme.MediaQueries.l.query} {
    gap: 100px;
    flex-direction: row;
  }
  @media ${(props) => props.theme.MediaQueries.ts.query} {
    margin: 50px 10px;
  }
  .react-calendar {
    width: 100%;
    /* height: 450px; */
    border: 2px solid ${(props) => props.theme.Colors.AcademicCalendarBorder};
    border-radius: 25px;
    background: ${(props) => props.theme.Colors.AcademicCalendarBg};
    padding: 40px 30px;
    @media ${(props) => props.theme.MediaQueries.ts.query} {
      padding: 40px 10px;
    }
  }
  .react-calendar__navigation__prev-button,
  .react-calendar__navigation__next-button {
    color: #317aa3;
    font-size: 24px;
    font-weight: 700;
  }
  .react-calendar__navigation__prev2-button,
  .react-calendar__navigation__next2-button {
    display: none;
  }
  .react-calendar__year-view .react-calendar__tile,
  .react-calendar__decade-view .react-calendar__tile,
  .react-calendar__century-view .react-calendar__tile {
    padding: 22px 10px;
  }
  .react-calendar span {
    color: ${(props) => props.theme.Colors.HeaderText};
    font-size: 22px;
    font-weight: 700;
  }
  .react-calendar__navigation button:disabled {
    background: transparent;
  }
  .react-calendar__navigation button:enabled:hover,
  .react-calendar__navigation button:enabled:focus {
    background-color: transparent;
  }
  .react-calendar__month-view__weekdays {
    font-family: ${(props) => props.theme.Fonts.Poppins};
    font-size: 16px;
    color: #317aa3;
    @media ${(props) => props.theme.MediaQueries.ts.query} {
      font-size: 12px;
    }
  }
  .react-calendar__decade-view__years__year,
  .react-calendar__year-view__months__month,
  .react-calendar__month-view__days__day,
  .react-calendar__century-view__decades__decade {
    color: ${(props) => props.theme.Colors.AcademicCalendarDates};
    font-weight: 900;
    font-family: ${(props) => props.theme.Fonts.Poppins};
    font-size: 16px;
    margin: 3px 0;
    @media ${(props) => props.theme.MediaQueries.ts.query} {
      font-size: 12px;
    }
  }
  .react-calendar__month-view__days__day--neighboringMonth {
    color: ${(props) => props.theme.Colors.AcademicCalendarPrevDates};
    font-weight: 900;
    @media ${(props) => props.theme.MediaQueries.ts.query} {
      font-size: 12px;
    }
  }
  .react-calendar__tile {
    border-radius: 15px;
    display: grid;
    justify-content: center;
  }
  .react-calendar__tile.exam-tile {
    background: #317aa3;
    color: black;
  }
  .react-calendar__tile:hover,
  .react-calendar__tile:enabled:hover,
  .react-calendar__tile:enabled:focus {
    background: #c5efff;
    color: #317aa3;
  }
  .react-calendar__tile--now {
    background: transparent !important;
    color: ${(props) => props.theme.Colors.PseudoProfile} !important;
    border: 1px solid ${(props) => props.theme.Colors.PseudoProfile} !important;
  }
  .react-calendar__tile--now:enabled:focus,
  .react-calendar__tile--active,
  .react-calendar__tile--active:enabled:focus {
    background: #c5efff;
    color: #317aa3;
  }
`;

const InformationList = styled.div`
  display: flex;
  width: 100%;
  flex-direction: column;
  justify-content: center;
  text-align: center;
  gap: 20px;
  @media ${(props) => props.theme.MediaQueries.l.query} {
    text-align: start;
  }
`;

const Information = styled.div`
  display: flex;
  flex-direction: column;
`;

const Title = styled.label`
  font-size: 22px;
  font-family: ${(props) => props.theme.Fonts.Poppins};
  font-weight: 600;
  color: ${(props) => props.theme.Colors.HeaderText};
  // #317aa3;
  margin-left: 10px;
  cursor: pointer;
`;

const Description = styled.p`
  font-size: 14px;
  color: ${(props) => props.theme.Colors.BodyText};
  font-family: ${(props) => props.theme.Fonts.Poppins};
`;

const Tile = styled.div`
  ${(props) => props.css}
`;

const Empty = styled.div`
  margin: 0 auto;
`;
const EmptyImg = styled.div`
  width: 120px;
  margin: 50px auto 0;
  display: flex;
  justify-content: center;
  @media ${(props) => props.theme.MediaQueries.l.query} {
    width: 150px;
  }
`;
const EmptyMsg = styled.p`
  text-align: center;
  font-family: ${(props) => props.theme.Fonts.Inter};
  font-size: 14px;
  color: ${(props) => props.theme.Colors.LabelText};
`;

const Header = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  @media ${(props) => props.theme.MediaQueries.l.query} {
    justify-content: start;
  }
  & box-icon {
    fill: #317aa3;
    cursor: pointer;
    margin-left: 10px;
  }
`;

const CalendarFeature = () => {
  const month = new Date().getMonth() + 1;
  const [date, setDate] = useState(new Date());
  const [activeMonth, setMonth] = useState(new Date());
  const [monthData, setMonthData] = useState([]);
  const [selectedData, setSelectedData] = useState([]);
  const [condition, setCondition] = useState(false);
  const [selectedTitle, setSelectedTitle] = useState(false);
  const currentDay = new Date().getDate();

  const handleActiveStartDateChange = ({ activeStartDate }) => {
    const visibleMonth = new Date(activeStartDate).getMonth() + 1;
    setMonth(visibleMonth);
    setCondition(true);
  };

  const active =
    typeof activeMonth.getMonth === "function"
      ? activeMonth.getMonth() + 1
      : activeMonth;
  const currentMonth = condition ? active : month;

  useEffect(() => {
    if (condition === true) {
      getMonth(active)
        .then((result) => {
          setMonthData(result.data.data);

          const currentDayEvents = result.data.data.filter((event) => {
            const eventDate = new Date(event.startingDate);
            return (
              eventDate.getMonth() + 1 === active &&
              eventDate.getDate() === currentDay
            );
          });
          setSelectedData(currentDayEvents || []);
        })
        .catch((err) => {
          console.log("err", err);
        });
    } else {
      getMonth(month)
        .then((result) => {
          setMonthData(result.data.data);

          const currentDayEvents = result.data.data.filter((event) => {
            const eventDate = new Date(event.startingDate);
            return (
              eventDate.getMonth() + 1 === active &&
              eventDate.getDate() === currentDay
            );
          });
          setSelectedData(currentDayEvents || []);
        })
        .catch((err) => {
          console.log("err", err);
        });
    }
  }, [currentMonth, date]);

  const handleDayClick = (value) => {
    const clickedDate = value.toDateString();
    const clickedData = monthData.filter((e) => {
      const dbDate = new Date(e.startingDate);
      if (dbDate.toDateString() === clickedDate) {
        return e;
      }
    });

    setSelectedData(clickedData || []);
  };

  const handleDescription = (title) => {
    if (selectedTitle === title) {
      setSelectedTitle(true);
    } else {
      setSelectedTitle(title);
    }
  };

  const tileContent = ({ date, view }) => {
    const isHoliday = monthData.some((month) => {
      const databaseDate = new Date(month.startingDate).toDateString();
      return (
        date.toDateString() === databaseDate &&
        (month.dateCategory === "Holiday")
      );
    });
    const isEvent = monthData.some((month) => {
      const databaseDate = new Date(month.startingDate).toDateString();
      return (
        date.toDateString() === databaseDate &&
        (month.dateCategory === "Event")
      );
    });
    const tileStyle = css`
      background: ${isHoliday ? "#17aa98" : isEvent ? "#FF6779" : "inherit"};
      border-radius: 50%;
      padding: 2px;
      width: 24px;
      border-radius: 2px;
    `;
    return <Tile css={tileStyle} />;
  };

  const customTileClassName = ({ date, view }) => {
    const isExam = monthData.some((month) => {
      const databaseDate = new Date(month.startingDate).toDateString();
      return (
        date.toDateString() === databaseDate && month.dateCategory === "Exams"
      );
    });
    return isExam ? "exam-tile" : "";
  };

  let calendar;
  calendar = (
    <Tab>
      <Container>
        <Calendar
          value={date}
          tileContent={tileContent}
          onClickDay={handleDayClick}
          onActiveStartDateChange={handleActiveStartDateChange}
          tileClassName={customTileClassName}
        />
        <InformationList>
          {selectedData.length > 0 ? (
            selectedData.map((data) => {
              return (
                <Information key={data._id}>
                  <Header>
                    <span
                      style={{
                        background: `${
                          data.dateCategory === "Exams"
                            ? "#317AA3"
                            : data.dateCategory === "Event" 
                            ? "#FF6779"
                            : data.dateCategory === "Holiday"
                            ? "#17aa98"
                            : "inherit"
                        }`,
                        width: "8px",
                        height: "20px",
                        borderRadius: "3px",
                      }}
                    ></span>
                    <Title>{data.title}</Title>
                    <box-icon
                      size="sm"
                      name="chevron-down"
                      onClick={() => handleDescription(data.title)}
                    ></box-icon>
                  </Header>
                  {selectedTitle === data.title && (
                    <Description>{data.description}</Description>
                  )}
                </Information>
              );
            })
          ) : (
            <Empty empty>
              <EmptyImg>
                <img src={empty} alt="Empty"></img>
              </EmptyImg>
              <EmptyMsg>No events found</EmptyMsg>
            </Empty>
          )}
        </InformationList>
      </Container>
    </Tab>
  );
  return <>{calendar}</>;
};

export default CalendarFeature;
