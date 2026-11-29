import React, { useState, useEffect } from "react";
import styled from "styled-components";
import VectorLoc from "../Images/VectorLoc.svg";
import DOMPurify from "dompurify";
import { useNavigate } from "react-router-dom";
import { getAllParticipants, checkRegistration } from "../Services/tml";
import Loader from "../Components/CommonComponents/Loader";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";
import * as ROUTES from "../Constants/routes";

const Container = styled.div`
  width: 250px;
  height: auto;
  position: relative;
  border: 1px solid #3d3d3d;
  box-sizing: border-box;
  border-radius: 12px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
`;

const Image = styled.img`
  width: 250px;
  height: 250px;
  position: absolute;
  object-fit: cover;
`;

const FlexDiv = styled.div`
  display: flex;
  align-items: center;
  position: absolute;
  z-index: 1;
  gap: 5px;
  top: 220px;
`;

const Loc = styled.img`
  width: 14px;
  margin-left: 10px;
`;

const Location = styled.h1`
  font-family: Inter;
  font-style: normal;
  font-weight: 600;
  font-size: 13px;
  color: #ffffff;
`;

const EventDate = styled.div`
  background-color: #00b3af;
  width: 40px;
  height: 50px;
  padding: 5px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  text-align: center;
  border-radius: 8px;
  position: absolute;
  right: 15px;
  top: 215px;
`;

const Day = styled.p`
  font-size: 15px;
  font-weight: 600;
  font-family: ${(props) => props.theme.Fonts.Inter};
  color: white;
  margin: 0;
`;

const Month = styled.p`
  font-size: 13px;
  font-weight: 400;
  font-family: ${(props) => props.theme.Fonts.Inter};
  color: white;
  margin: 0px 0 0 0;
`;

const Div = styled.div`
  padding: 270px 15px 0px 15px;
`;

const Name = styled.h1`
  cursor: pointer;
  font-family: Inter;
  font-style: normal;
  font-weight: 600;
  font-size: 18px;
  color: #BDE7FF;
  color: ${(props) => props.theme.Colors.HeaderText};
  /* width: 100px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap; */
`;

const Tag = styled.h1`
  cursor: pointer;
  font-family: Poppins;
  font-style: normal;
  font-weight: 400;
  font-size: 12px;
  color: #8567ff;
  border: 1px solid #8567ff;
  box-sizing: border-box;
  border-radius: 20px;
  padding: 2px 10px;
`;

const Flex = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: ${(props) => (props.gap ? "wrap" : null)};

  gap: ${(props) => (props.gap ? "10px" : null)};
  margin-bottom: ${(props) => (props.bottom ? "10px" : null)};
  &.bottom {
    /* position: absolute ;
 bottom:0px ; */
    /* display: inline-block; */
    /* vertical-align:bottom; */
  }
`;

const Content = styled.p`
  font-family: Inter;
  font-size: 12px;
  line-height: 18px;
  height: 66px;

  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
  color: rgba(255, 255, 255, 0.6);
`;

const Price = styled.h1`
  width: 125px;
  font-family: Inter;
  font-style: normal;
  font-weight: 600;
  font-size: 16px;
  color: white;
  padding-left: 17px;
`;

const Button = styled.button`
  cursor: pointer;
  width: 125px;
  font-family: Poppins;
  font-style: normal;
  font-weight: 500;
  font-size: 13px;
  background: rgba(0, 194, 255, 0.2);
  color: #5afdf9;
  &.event {
    background: #9b9b9b3d;
    color: #979797;
    cursor: default;
  }
  border-radius: 12px 0px 11px;

  border: 0;
  height: 40px;
`;

const Stats = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin: 15px 15px 10px;
`;

const Card = styled.div`
  width: 65px;
  margin: 0 auto;
  height: 45px;
  border: 1px solid #3d3d3d;
  background: none;
  border-radius: 5px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
`;

const Num = styled.p`
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  margin: 0;
  padding: 0;
  font-weight: bold;
  font-size: 16px;
  text-align: center;
  color: ${(props) =>
    props.missing
      ? "#FF6779"
      : props.total
      ? "#FFC267"
      : props.submitted
      ? "#00C013"
      : "#8567FF"};
`;

const Text = styled.p`
  font-family: ${(props) => props.theme.Fonts.Inter};
  font-weight: 600;
  font-size: 12px;
  text-align: center;
  margin: 0;
  color: #3d3d3d;
`;
const Icons = styled.div`
  margin: -2px 10px 0 0;
  & box-icon {
    fill: ${(props) => (props.reject ? "#FE5D5D" : "#00c013")};
  }
`;

const TmlCard = ({
  RegDesk,
  image,
  location,
  name,
  tag,
  body,
  price,
  slug,
  slugTeam,
  startDate,
  participated,
  setShowModal,
  setSlug,
  setEventName,
  toggle,
  paymentStatus,
  paidAmount,
  regLink,
  setPending,
  setProcessing,
  setPaid,
  pendingAmount,
  setPendingAmount,
  setIndex,
  index,
}) => {
  let navigate = useNavigate();
  const user = useSelector((state) => state.user);
  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "June",
    "July",
    "Aug",
    "Sept",
    "Oct",
    "Nov",
    "Dec",
  ];
  const [loading, setLoading] = useState(false);
  const [participants, setParticipants] = useState({
    totalParticipants: "",
    approvedParticipants: "",
  });
  const [isReg, setIsReg] = useState(false);

  useEffect(() => {
    if (user.isLoggedIn) {
      checkRegistration(slug)
        .then((result) => {
          setIsReg(result.data.data);
        })
        .catch((err) => {
          toast.warn(err.response.data.message);
        });
    }
  }, [toggle]);

  useEffect(() => {
    setLoading(true);
    getAllParticipants(slug, "", "", "", "")
      .then((result) => {
        setParticipants(result.data.data);
        setLoading(false);
      })
      .catch((err) => {
        setLoading(false);
      });
  }, [slug]);

  const statusImage = (result) => {
    if (result.paymentStatus === "Pending")
      return <box-icon name="loader-alt"></box-icon>;
    else if (result.paymentStatus === "Processing")
      return <box-icon name="loader"></box-icon>;
    else if (result.paymentStatus === "Paid")
      return (
        <Icons reject>
          <box-icon name="x"></box-icon>
        </Icons>
      );
    else
      return (
        <Icons>
          <box-icon name="package"></box-icon>
        </Icons>
      );
  };

  return (
    <>
      {loading && <Loader />}
      <Container>
        <div>
          <Image src={image}></Image>
        </div>
        {!RegDesk && (
          <FlexDiv>
            <Loc src={VectorLoc}></Loc>
            <Location>{location}</Location>
          </FlexDiv>
        )}
        {!RegDesk && (
          <EventDate>
            <Day>{new Date(startDate).getDate()}</Day>
            <Month>{months[new Date(startDate).getMonth()]}</Month>
          </EventDate>
        )}
        <Div>
          <Flex gap bottom>
            <Name
              onClick={() => {
                if (RegDesk)
                  navigate(`../tml/regdesk/${slug}`, { replace: false });
                else navigate(`../tml/${slug}`, { replace: false });
              }}
            >
              {name}
            </Name>
          </Flex>
          <Flex gap>
            <Tag
              onClick={() => {
                if (slugTeam)
                  navigate(`${ROUTES.EACHTEAM.split(":")[0]}${slugTeam}`, {
                    replace: false,
                  });
              }}
            >
              {tag && tag.split(" ")[0]}
            </Tag>
          </Flex>
          {!RegDesk && (
            <Content
              dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(body) }}
            ></Content>
          )}
        </Div>
        {!RegDesk && (
          <Flex className="bottom">
            <Price>
              {price > 0 ? "₹" + price : "FREE"}
              {/* {participated || isReg ? price-paidAmount == 0 ? "FREE" : price-paidAmount : price > 0 ? "₹" + price : "FREE" } */}
            </Price>
            <Button
              className={!participated && isReg ? "event" : null}
              onClick={() => {
                setIndex(index);
                if (paymentStatus === "Pending") {
                  setPending(true);
                  setEventName(name);
                  setPendingAmount(price - paidAmount);
                } else if (paymentStatus === "Processing") {
                  setProcessing(true);
                  setEventName(name);
                } else if (paymentStatus === "Paid") {
                  setPaid(true);
                  setEventName(name);
                }
                if (
                  !participated &&
                  !isReg &&
                  (!user.isLoggedIn || user.role == "Student")
                ) {
                  if (regLink) window.open(regLink, "_blank");
                  else {
                    setShowModal(true);
                    setSlug(slug);
                    setEventName(name);
                  }
                }
              }}
            >
              {/* {participated || isReg ? "Registered" : "Register"} */}
              {participated || isReg
                ? paymentStatus
                  ? "Check Status"
                  : "Registered"
                : "Register"}
            </Button>
          </Flex>
        )}
        {RegDesk && (
          <Stats>
            <Card>
              <Num submitted>{participants.approvedParticipants}</Num>
              <Text>Approved</Text>
            </Card>
            <Card>
              <Num missing>
                {participants.totalParticipants -
                  participants.approvedParticipants}
              </Num>
              <Text>Pending</Text>
            </Card>
            <Card>
              <Num total>{participants.totalParticipants}</Num>
              <Text>Total</Text>
            </Card>
          </Stats>
        )}
      </Container>
    </>
  );
};

export default TmlCard;
