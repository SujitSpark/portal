import React, { useState, useEffect } from "react";
import { getDeliveredApplication } from "../Services/railway";
// import { useParams, useNavigate } from "react-router-dom";
import Loader from "../Components/CommonComponents/Loader";

const PrintConcession = ({id , name}) => {
  const [loading, setLoading] = useState(false);
  const [deliveredData, setDeliveredData] = useState({
    applicant: {
      dob: null,
      year: "",
      branch: "",
      name: "",
    },
  });

  const branch = (br) => {
    if (br === "IT") return "Information Technology Engineering";
    if (br === "CE") return "Computer Engineering";
    if (br === "ME") return "Mechanical Engineering";
    if (br === "EXTC") return "Electronics And Telecommunication Engineering";
    if (br === "ECS") return "Electronics and Computer Science Engineering"; //Todo: check full form
    if (br === "PPT") return "Printing And Packaging Engineering";
  };

  // useEffect(() => {
  //   setLoading(true);
  //   getDeliveredApplication(id)
  //     .then((result) => {
  //       const railway = result.data.data;
  //       setDeliveredData(railway);
  //       setLoading(false);
  //     })
  //     .catch((err) => {
  //       setLoading(false);
  //     });
  // }, []);
  return (
    <>
      {loading && <Loader />}
      <main
        style={{
          zIndex: "9999",
          position: "fixed",
          background: "white",
          height: "100vh",
          width: "100vw",
        }}
      >
        <p style={{ float: "left", paddingLeft: "115px" }}>
          {`${new Date(deliveredData.applicant.dob).getDate()}/${
            new Date(deliveredData.applicant.dob).getMonth() + 1
          }/${new Date(deliveredData.applicant.dob).getFullYear()}`}
          <br />
          {deliveredData.applicant.year}/{deliveredData.applicant.branch}
        </p>

        {/* Right foil */}
        <p style={{ marginTop: "165px", marginLeft: "110px" }}>
          {/* {deliveredData.applicant.name} */}
          {name}
        </p>
        <p
          style={{ marginTop: "-25px", marginLeft: "625px", position: "fixed" }}
        >
          {deliveredData.applicant.name}
        </p>
        <p
          style={{
            marginTop: "5px",
            marginLeft: "640px",
            position: "fixed",
            fontSize: "14px !important",
          }}
        >
          {`${new Date(deliveredData.applicant.dob).getDate()}/${
            new Date(deliveredData.applicant.dob).getMonth() + 1
          }/${new Date(deliveredData.applicant.dob).getFullYear()}`}
        </p>
        <p
          style={{ marginTop: "65px", marginLeft: "755px", position: "fixed" }}
        >
          {branch(deliveredData.applicant.branch)}
        </p>
        <p
          style={{ marginTop: "82px", marginLeft: "820px", position: "fixed" }}
        >
          4 years
        </p>
        <p
          style={{ marginTop: "98px", marginLeft: "895px", position: "fixed" }}
        >
          8 hrs
        </p>
        <p
          style={{ marginTop: "230px", marginLeft: "420px", position: "fixed" }}
        >
          {deliveredData.period}
        </p>
        <p
          style={{ marginTop: "230px", marginLeft: "620px", position: "fixed" }}
        >
          Nerul
        </p>
        <p
          style={{
            marginTop: "230px",
            marginLeft: "510px",
            width: "50px",
            position: "fixed",
          }}
        >
          {deliveredData.to}
        </p>
        <p
          style={{ marginTop: "230px", marginLeft: "700px", position: "fixed" }}
        >
          {/* <!--to be filled --> */}
        </p>
        <p
          style={{ marginTop: "230px", marginLeft: "860px", position: "fixed" }}
        >
          {deliveredData.journeyClass}
        </p>
        <p
          style={{ marginTop: "445px", marginLeft: "460px", position: "fixed" }}
        >
          {`${new Date().getDate()}/${
            new Date().getMonth() + 1
          }/${new Date().getFullYear()}`}
        </p>

        {/* Left foil */}

        <p
          style={{ marginTop: "130px", marginLeft: "80px", position: "fixed" }}
        >
          {deliveredData.period}
        </p>
        <p
          style={{
            fontSize: "small",
            marginTop: "90px",
            marginBottom: "30px",
            marginLeft: "195px",
            width: "80px !important",
          }}
        >
          {deliveredData.address}
        </p>
        <p style={{ marginLeft: "340px", marginTop: "-127px" }}>Nerul</p>
        <p
          style={{ fontSize: "10px", marginTop: "265px", marginLeft: "200px" }}
        >
          SIES Graduate School Of Technology
        </p>
        <p style={{ marginTop: "30px", marginLeft: "170px" }}>
          {`${new Date().getDate()}/${
            new Date().getMonth() + 1
          }/${new Date().getFullYear()}`}
        </p>
      </main>
    </>
  );
};

export default PrintConcession;
