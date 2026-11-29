import React, { useState, useEffect } from "react";
import styled from "styled-components";
import ProfileCard from "../Components/CommonComponents/ProfileCard";
import Loader from "../Components/CommonComponents/Loader";
import Note from "../Components/CommonComponents/Note";
import Popup from "./../Components/Popup";
import AddMember from "../Components/AddMember";
import TextEditor from "../Components/TextEditor";
import UpdateMember from "../Components/UpdateMembers";
import dropdown from "../Images/Down-arrow.svg";
import { academicYear } from "../Constants/constant";
import imageValidation from "../Helpers/imageValidation";
import ImageUploading from "react-images-uploading";
import { useParams, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { getTeam, updateTeam, deleteTeamMember } from "./../Services/team";
import { toast } from "react-toastify";
import DOMPurify from "dompurify";
import * as ROUTES from "../Constants/routes";

let formData = require("form-data");

const MainWrapper = styled.main`
  margin: 0 auto;
  padding: 64px 0px 80px 0px;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    max-width: 768px;
    padding: 64px 0px 80px 0px;
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    max-width: 900px;
  }
`;

const Title = styled.h1`
  color: ${(props) => props.theme.Colors.HeaderText};
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  font-weight: 700;
  font-size: 26px;
  padding: 20px 0 0 15px;
  @media ${(props) => props.theme.MediaQueries.l.query} {
    font-size: 36px;
    padding-top: 40px;
  }
`;

const Subtitle = styled.p`
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  font-weight: 500;
  font-size: 16px;
  color: ${(props) => props.theme.Colors.BodyText}; 
  line-height: 26px;
  padding: 0 0 0px 15px;
  margin-top: 5px !important;
`;

const Align = styled.div`
  margin: 0 auto;
  max-width: 300px;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    max-width: 740px;
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    max-width: 1400px;
  }
  &.button {
    text-align: center;
    padding: 20px 0;
  }
`;

const ProfileContainer = styled.div`
  background: ${(props) => props.theme.Colors.PageBg};
  border-radius: 20px;
  border: 1px solid ${(props) => props.theme.Colors.PlaceholderBorder};
  padding: ${(props) => (props.primary ? "0px" : "15px")};
  margin: 30px 15px;
  display: flex;
  flex-direction: column;
  flex-wrap: wrap;
  position: relative;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    padding: ${(props) => (props.primary ? "0px" : "30px")};
  }
`;

const Container = styled.div`
  display: flex;
  flex-direction: column;
  padding-top: 20px;
  @media ${(props) => props.theme.MediaQueries.s.query} {
    width: ${(props) => (props.width ? "30%" : "100%")};
  }
`;

const RightSection = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  @media ${(props) => props.theme.MediaQueries.l.query} {
    margin-right: 20px;
  }
`;

const MainCardWrapper = styled.div`
  text-align: center;
`;

const ProfileCoverImg = styled.div`
  position: relative;
  width: 100%;
  height: 150px;
  border-radius: 20px 20px 0 0;
  object-fit: cover;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    height: 300px;
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    height: 400px;
    padding: 0px;
  }
`;

const BackcoverImage = styled.img`
  position: relative;
  width: 100%;
  height: 150px;
  border-radius: 20px 20px 0 0;
  object-fit: cover;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    height: 300px;
    padding: 0px;
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    height: 400px;
  }
`;

const BackcoverIcon = styled.button`
  cursor: pointer;
  border: none;
  padding: 0;
  background-color: transparent;
  display: flex;
  align-items: center;
  position: absolute;
  top: 100%;
  left: 100%;
  transform: translate(-140%, -140%);
  background-color: #5dadec;
  padding: 5px;
  width: 25px;
  height: 25px;
  border-radius: 50%;
  box-shadow: 0px 31px 118px rgba(85, 158, 237, 0.31),
    0px 12.9511px 49.2976px rgba(85, 158, 237, 0.222845),
    0px 6.92426px 26.3568px rgba(85, 158, 237, 0.184793),
    0px 3.88168px 14.7754px rgba(85, 158, 237, 0.155),
    0px 2.06153px 7.84712px rgba(85, 158, 237, 0.125207),
    0px 0.85785px 3.26536px rgba(85, 158, 237, 0.0871551);
  & box-icon {
    fill: white;
  }
  @media ${(props) => props.theme.MediaQueries.m.query} {
    padding: 10px;
    width: 40px;
    height: 40px;
  }
`;

const PositionProfile = styled.div`
  display: flex;
  justify-content: center;
  margin-top: -56px;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    margin-top: -108px;
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    margin-top: -112px;
  }
`;

const Profile = styled.div`
  position: relative;
  z-index: 10;
  width: 100px;
  height: 100px;
  object-fit: cover;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    width: 180px;
    height: 180px;
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    width: 205px;
    height: 205px;
  }
`;

const ProfileImage = styled.img`
  width: 100%;
  height: auto;
  aspect-ratio: 1;
  object-fit: cover;
  border: 6px solid;
  border-color: ${(props) => props.theme.Colors.PageBg};
  border-radius: 50%;
  background: ${(props) => props.theme.Colors.PageBg};
`;

const PseudoProfileImage = styled.div`
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 35.2px;
  font-weight: 500;
  background: ${(props) => props.theme.Colors.PseudoProfile};
  color: white;
  z-index: 10;
  height: auto;
  aspect-ratio: 1;
  width: 100%;
  border: 6px solid;
  border-color: ${(props) => props.theme.Colors.PageBg};
  border-radius: 50%;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    font-size: 112px;
  }
`;

const Form = styled.div`
  margin: ${(props) => (props.primary ? "15px" : "0px")};
  @media ${(props) => props.theme.MediaQueries.m.query} {
    margin: ${(props) => (props.primary ? "30px" : "0px")};
  }
`;

const FormComponent = styled.div`
  display: flex;
  flex-direction: column;
  flex-wrap: wrap;

  @media ${(props) => props.theme.MediaQueries.m.query} {
    display: flex;
    flex-direction: row;
    gap: 22px;
  }
`;

const Icon = styled.button`
  cursor: pointer;
  border: none;
  padding: 0;
  background-color: transparent;
  display: flex;
  align-items: center;
  position: absolute;
  top: 62px;
  left: 62px;
  background-color: #5dadec;
  padding: 5px;
  width: 25px;
  height: 25px;
  border-radius: 50%;
  box-shadow: 0px 31px 118px rgba(85, 158, 237, 0.31),
    0px 12.9511px 49.2976px rgba(85, 158, 237, 0.222845),
    0px 6.92426px 26.3568px rgba(85, 158, 237, 0.184793),
    0px 3.88168px 14.7754px rgba(85, 158, 237, 0.155),
    0px 2.06153px 7.84712px rgba(85, 158, 237, 0.125207),
    0px 0.85785px 3.26536px rgba(85, 158, 237, 0.0871551);
  z-index: 10;
  & box-icon {
    fill: white;
  }
  @media ${(props) => props.theme.MediaQueries.m.query} {
    top: 155px;
    left: 135px;
    padding: 10px;
    width: 40px;
    height: 40px;
  }
`;

const Label = styled.label`
  color: ${(props) => props.theme.Colors.LabelText};
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  font-weight: 600;
  padding: 0 0 7px 0;
`;

const Input = styled.input`
  height: 50px;
  border: 0.7px solid ${(props) => props.theme.Colors.PlaceholderBorder};
  font-family: ${(props) => props.theme.Fonts.Inter};
  box-sizing: border-box;
  border-radius: 10px;
  cursor: ${(props) => (props.disabled ? "not-allowed" : "initial")};
  font-size: 16px;
  padding-left: 10px;
  color: ${(props) => props.theme.Colors.PlaceholderText};
  background-color: ${(props) => props.theme.Colors.PlaceholderBg};
  &:focus {
    outline: none;
  }
  @media ${(props) => props.theme.MediaQueries.s.query} {
    margin-right: 22px;
  }
`;

const FlexDiv = styled.div`
  width: 100%;
  display: flex;
  margin-bottom: 16px;
  justify-content: space-between;
  align-items: center;
`;

const FlexRow = styled.div`
  width: 100%;
  display: ${(props) => (props.flex ? "flex" : "block")};
  margin-top: ${(props) => (props.flex ? "10px" : "0")};
  justify-content: space-between;
  align-items: center;
  @media ${(props) => props.theme.MediaQueries.s.query} {
    display: flex;
    justify-content: ${(props) => (props.flex ? "flex-end" : "none")};
  }
`;

const Heading = styled.h1`
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  color: ${(props) => props.theme.Colors.HeaderText};
  font-size: ${(props) => (props.primary ? "18px" : "22px")};
  margin-top: ${(props) => (props.primary ? "32px" : "0")};
  width: 100%;
  /* display: flex;
  align-items: center;
  justify-content: space-between; */
  @media ${(props) => props.theme.MediaQueries.m.query} {
    font-size: 20px;
    font-size: ${(props) => (props.primary ? "18px" : "22px")};
  }
`;

const ButtonCircle = styled.button`
  cursor: pointer;
  border: 0.7px solid ${(props) => props.theme.Colors.PlaceholderBorder};
  width: max-content;
  border-radius: 40px;
  padding: 0;
  background-color: ${(props) => props.theme.Colors.PlaceholderBg};
  & box-icon {
    width: 20px;
    height: 20px;
    margin: 10px;
    fill: ${(props) => props.theme.Colors.BodyText} !important;
    background-color: ${(props) => (props.primary ? "#5DADEC" : "transparent")};
    @media ${(props) => props.theme.MediaQueries.m.query} {
      width: 24px !important;
      height: 24px !important;
    }
  }
`;

const CardContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  margin: 0 auto;
  justify-content: center;
  align-items: center;
  @media ${(props) => props.theme.MediaQueries.s.query} {
    margin: 0;
    justify-content: flex-start;
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    margin: 0;
  }
`;

const Image = styled.img`
  width: 220px;
  height: 200px;
  border-radius: 25px;
  object-fit: cover;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    width: 202px;
    height: 180px;
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    width: 220px;
    height: 200px;
  }
`;

const ImageContainer = styled.div`
  display: flex;
  gap: 20px;
  flex-wrap: wrap;
  justify-content: center;
  margin-bottom: 30px;
  margin-top: 15px;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    justify-content: flex-start;
  }
`;

const AddImage = styled.div`
  width: 220px;
  height: 200px;
  border: 0.7px solid ${(props) => props.theme.Colors.PlaceholderBorder};
  border-radius: 25px;
  display: flex;
  align-items: center;
  justify-content: center;
  & box-icon {
    width: 70px;
    height: 70px;
    fill: ${(props) => props.theme.Colors.BodyText}; 
  }
  @media ${(props) => props.theme.MediaQueries.m.query} {
    width: 202px;
    height: 180px;
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    width: 220px;
    height: 200px;
  }
`;

const ImageComponent = styled.div`
  display: flex;
  flex-direction: column;
`;

const RemoveImg = styled.button`
  position: relative;
  top: -210px;
  left: 200px;
  cursor: pointer;
  border: 0.7px solid ${(props) => props.theme.Colors.PlaceholderBorder};
  width: max-content;
  border-radius: 40px;
  padding: 0;
  background-color: ${(props) => props.theme.Colors.PlaceholderBg};
  & box-icon {
    width: 18px;
    height: 18px;
    margin: 5px;
    // fill: ${(props) => props.theme.Colors.BodyText} !important;
    fill: ${(props) => props.theme.Colors.BodyTextNav} !important;
    background-color: ${(props) => (props.primary ? "#5DADEC" : "transparent")};
  }
`;

const BtnClear = styled.button`
  height: 35px;
  width: 100px;
  cursor: pointer;
  border: 0.7px solid ${(props) => props.theme.Colors.PlaceholderBorder};
  border-radius: 40px;
  padding: 0;
  background-color: ${(props) => props.theme.Colors.PlaceholderBg};
  color: ${(props) => props.theme.Colors.BodyText}; 
  font-weight: 500;
  font-size: 14px;
  text-align: center;
`;

const Button = styled.button`
  cursor: pointer;
  border-radius: 10px;
  border: none;
  width: 100px;
  height: 45px;
  font-size: 18px;
  font-weight: 500;
  background-color: ${(props) => props.theme.Colors.YellowBtn};
  color: ${(props) => props.theme.Colors.White};
`;

const Dropdown = styled.select`
  padding: 5px 15px;
  height: 32px;
  border: 0.7px solid ${(props) => props.theme.Colors.PlaceholderBorder};
  color: ${(props) => props.theme.Colors.PlaceholderText};
  background-color: ${(props) => props.theme.Colors.PlaceholderBg};

  width: 150px;
  border-radius: 25px;
  appearance: none;
  background: url(${dropdown}) no-repeat right 15px center;
  outline: none;
  font-size: 12.8px;
  font-family: ${(props) => props.theme.Fonts.Inter};
  &:focus {
    outline: none;
  }

  @media ${(props) => props.theme.MediaQueries.s.query} {
    margin-right: 20px;
  }
`;

const Tab = styled.button`
  font-size: 16px;
  width: 100%;
  margin: 0 15px;
  border: none;
  background: ${(props) => props.theme.Colors.PageBg};
  color: ${(props) => props.theme.Colors.BodyText}; 
  font-family: ${(props) => props.theme.Fonts.Poppins};
  &:hover {
    color: ${(props) => props.theme.Colors.GithubBg};
  }
  &.active-tabs {
    color: ${(props) => props.theme.Colors.GithubBg};
  }
  @media ${(props) => props.theme.MediaQueries.m.query} {
    padding: 10px 20px 10px 0;
    width: fit-content;
    font-size: 18px;
    font-weight: 600;
    &.active-tabs::after {
      top: 55px;
    }
    &.tabs {
      padding: 15px;
    }
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    padding: 0 40px 10px 0;
    &.tabs {
      padding: 15px 15px 15px 0;
    }
  }
  &.active-tabs {
    border-bottom: 0 solid transparent;
  }
  &.tabs {
    padding: 15px 0;
    cursor: pointer;
    box-sizing: content-box;
    position: relative;
    outline: none;
  }
  &.active-tabs::after {
    content: "";
    position: absolute;
    top: 40px;
    left: 50%;
    transform: translateX(-50%);
    width: 45px;
    height: 2px;
    background: #83ccff; 
    border: 1px solid #83ccff;
    border-radius: 18px;
    @media ${(props) => props.theme.MediaQueries.m.query} {
      top: 50px;
    }
  }
`;

const Tabs = styled.div`
  width: 100%;
  display: flex;
  justify-content: space-evenly;
  padding-bottom: 10px;
  @media ${(props) => props.theme.MediaQueries.l.query} {
    justify-content: flex-start;
  }
`;

const Wrapper = styled.div`
  &.active-content {
    display: block;
  }
  &.content {
    display: none;
  }
`;

const Position = styled.div`
  position: relative;
  margin: 0 20px 20px 0;
`;

const OptionListDiv = styled.ul`
  cursor: pointer;
  background-color: none;
  width: 177px;
  z-index: 1;
  visibility: hidden;
  text-align: left;
  margin-left: -160px;
  transition: all 0.1s;
  box-shadow: ${(props) => props.theme.Colors.Shadow};
`;

const Options = styled.div`
  cursor: pointer;
  position: absolute;
  top: 10px;
  left: 149px;
  height: 24px;
  & box-icon {
    fill: ${(props) => props.theme.Colors.HeaderText};
    font-size: 12.8px;
  }
  &:hover ${OptionListDiv} {
    visibility: visible;
  }
`;

const OptionList = styled.li`
  position: relative;
  color: ${(props) => props.theme.Colors.HeaderText};
  background-color: ${(props) => props.theme.Colors.NavbarSideNavBg};
  font-family: ${(props) => props.theme.Fonts.Inter};
  font-size: 18px;
  padding: 10px;
  display: flex;
  justify-content: flex-start;
  align-items: center;
  cursor: pointer;
  &:hover {
    background-color: ${(props) => props.theme.Colors.PlaceholderBorder};
    color: ${(props) => props.theme.Colors.HeaderText};
  }
  & box-icon {
    height: 18px;
    fill: ${(props) => props.theme.Colors.LabelText};
  }
  &:hover box-icon {
    fill: ${(props) => props.theme.Colors.HeaderText};
  }
  &:active {
    color: ${(props) => props.theme.Colors.HeaderText};
  }
  &:active box-icon {
    fill: ${(props) => props.theme.Colors.HeaderText};
  }
  &.delete box-icon {
    fill: #ff5d61;
  }
`;

const OptionContent = styled.a`
  font-size: 12.8px;
  padding-left: 10px;
  &.delete {
    color: #ff5d61;
  }
`;

const DisplayPosition = styled.p`
  position: absolute;
  top: -5px;
  left: 17.5px;
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  font-weight: 500;
  font-size: 16px;
  color: ${(props) => props.theme.Colors.LabelText};
`;

const YearFlex = styled.div`
  width: 100%;
  @media ${(props) => props.theme.MediaQueries.s.query} {
    display: flex;
  }
`;

const YearSelect = styled.select`
  height: 50px;
  border: 0.7px solid ${(props) => props.theme.Colors.PlaceholderBorder};
  font-family: ${(props) => props.theme.Fonts.Inter};
  box-sizing: border-box;
  border-radius: 10px;
  cursor: ${(props) => (props.disabled ? "not-allowed" : "initial")};
  font-size: 16px;
  padding-left: 10px;
  color: ${(props) => props.theme.Colors.PlaceholderText};
  appearance: none;
  background: url(${dropdown}) no-repeat right 15px center;
  outline: none;
  background-color: ${(props) => props.theme.Colors.PlaceholderBg};
  &:focus {
    outline: none;
  }
  @media ${(props) => props.theme.MediaQueries.m.query} {
    margin-right: 22px;
  }
`;

const EditTeamProfile = () => {
  let form = new formData();
  const { slug } = useParams();
  const navigate = useNavigate();
  const userSlug = useSelector((state) => state.user.slug);

  const [teamMemberList, setTeamMemberList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [memberPop, setMemberPop] = useState(false);
  const [updatePop, setUpdatePop] = useState(false);
  const [deletePop, setDeletePop] = useState(false);
  const [enable, setEnable] = useState(false);
  const [i, setI] = useState(0);
  const [currentYear, setCurrentYear] = useState("");
  const [toggle, setToggle] = useState(true);
  const [toggleState, setToggleState] = useState(1);
  const [profileImages, setProfileImages] = useState([{ data_url: "" }]);
  const [oldProfileImage, setOldProfileImage] = useState();
  const [backcoverImages, setBackcoverImages] = useState([{ data_url: "" }]);
  const [oldBackcoverImage, setOldBackcoverImage] = useState();
  const [imageList, setImageList] = useState([{ data_url: "" }]);
  const [data, setData] = useState({
    teamName: "",
    body: null,
    year: "2020-21",
    socialProfile: {
      instagram: "",
      linkedin: "",
      facebook: "",
    },
    profile: "",
    backcover: "",
  });

  const onProfileChange = (profileImageList) => {
    let imageFile = profileImageList[0];
    if (imageValidation(imageFile).check) {
      toast.warn(imageValidation(imageFile).msg);
      return false
    }
    setProfileImages(profileImageList);
    if (profileImageList) {
      setData({ ...data, profile: imageFile.file });
    }
  };

  const onBackcoverChange = (backcoverImageList) => {
    let imageFile = backcoverImageList[0];
    if (imageValidation(imageFile).check) {
      toast.warn(imageValidation(imageFile).msg);
      return false
    }
    setBackcoverImages(backcoverImageList);
    if (backcoverImageList) {
      setData({ ...data, backcover: imageFile.file });
    }
  };

  const onGalleryChange = (galleryImageList) => {
    let checkSize = false, msg;
    let upload = galleryImageList.filter((item) => Object.keys(item).length === 2);
    if (upload.length > 5) {
      toast.warn("You can upload only 5 images at a time");
      return false;
    }
    for (let i = 0; i < upload.length; i++) {
      if (imageValidation(upload[i]).check) {
        checkSize = true;
        msg = imageValidation(upload[i]).msg;
        break;
      }
    }
    if (checkSize) {
      toast.warn(msg);
      return false;
    }
    setImageList(galleryImageList);
  };

  const deleteMember = () => {
    deleteTeamMember(teamMemberList[i].member._id, data.year, teamMemberList[i].position, slug)
      .then(() => {
        toast.success("Team Member Delete Successfully");
        setToggle(() => !toggle);
      })
      .catch((err) => {
        toast.warn(err.response.data.message);
      });
  };

  const handleChange = (name) => (e) => {
    if (name === "instagram" || name === "facebook" || name === "linkedin")
      setData({
        ...data,
        socialProfile: { ...data.socialProfile, [name]: e.target.value },
      });
    else setData({ ...data, [name]: e.target.value });
  };

  const update = () => {
    if (!data.body || data.body === "<p><br></p>" || data.body.slice(3, data.body.length - 4).trim().length === 0) {
      toast.warn("Please tell us something about your team");
      return false;
    }

    if (data.socialProfile.instagram) {
      if (
        !data.socialProfile.instagram.match(
          new RegExp(
            /(https?:\/\/)?(www\.)?instagram\.com\/[A-Za-z0-9_.]{1,30}\/?/g
          )
        )
      ) {
        toast.warn("Please provide valid Instagram link");
        return false;
      }
    }
    if (data.socialProfile.facebook) {
      if (
        !data.socialProfile.facebook.match(
          new RegExp(
            /^(http\/\/|https\/\/)?(?:www\.)?facebook\.com\/(?:(?:\w\.)*#!\/)?(?:pages\/)?(?:[\w]*\/)*([\w]*)/i
          )
        )
      ) {
        toast.warn("Please provide valid Facebook link");
        return false;
      }
    }
    if (data.socialProfile.linkedin) {
      if (
        !data.socialProfile.linkedin.match(
          new RegExp(
            /^(http(s)?:\/\/)?([\w]+\.)?linkedin\.com\/(pub|in|profile|company)/g
          )
        )
      ) {
        toast.warn("Please provide valid Linkedin link");
        return false;
      }
    }
    if (imageList.length > 20) {
      toast.warn("You can upload only 20 images in gallery");
      return false;
    }

    let temp = imageList.filter((item) => Object.keys(item).length === 1);

    let gallery = imageList.filter((item) => Object.keys(item).length === 2);
    console.log(temp,gallery,imageList);
    form.set("teamName", data.teamName);
    form.set("currentYear", currentYear);
    form.set("body", DOMPurify.sanitize(data.body));
    if (data.socialProfile.instagram)
      form.set("instagram", data.socialProfile.instagram);
    if (data.socialProfile.facebook)
      form.set("facebook", data.socialProfile.facebook);
    if (data.socialProfile.linkedin)
      form.set("linkedin", data.socialProfile.linkedin);
    form.set("profile", data.profile);
    form.set("oldProfile", oldProfileImage);
    form.set("backcover", data.backcover);
    form.set("oldBackcover", oldBackcoverImage);
    for (let i = 0; i < gallery.length; i++) {
      form.append("gallery", gallery[i].file);
    }
    let oldGalleryImage = [];
    for (let i = 0; i < temp.length; i++) {
      oldGalleryImage.push(temp[i].data_url);
    }
    form.set("oldGallery", JSON.stringify(oldGalleryImage));

    updateTeam(form, slug)
      .then((result) => {
        toast.success(result.data.message, { autoClose: 1000 });
        setTimeout(
          () =>
            navigate(`${ROUTES.EACHTEAM.split(":")[0]}${slug}`, {
              replace: false,
            }),
          1000
        );
      })
      .catch((err) => {
        toast.warn(err.response.data.message);
      });
  };

  useEffect(() => {
    setLoading(true);
    if (userSlug !== slug) {
      toast.warn("Not Authorized");
      navigate(-1, { replace: false });
      setLoading(false);
    }
    getTeam(slug, data.year)
      .then((result) => {
        document.title = `Profile | ${result.data.data.team.createdBy.name}`;
        setData({
          ...data,
          teamName: result.data.data.team.createdBy.name,
          body: result.data.data.team.body,
          socialProfile: {
            instagram: result.data.data.team.socialProfile.instagram,
            facebook: result.data.data.team.socialProfile.facebook,
            linkedin: result.data.data.team.socialProfile.linkedin,
          },
          profile: result.data.data.team.profile,
          backcover: result.data.data.team.backcover,
        });
        if (!data.body) setEnable(true);
        else setEnable(false);
        setCurrentYear(result.data.data.team.currentYear);
        setProfileImages([
          { data_url: result.data.data.team.createdBy.profile },
        ]);
        setOldProfileImage(result.data.data.team.createdBy.profile);
        setBackcoverImages([{ data_url: result.data.data.team.backcover }]);
        setOldBackcoverImage(result.data.data.team.backcover);
        setImageList(() => {
          let temporary = [];
          result.data.data.team.gallery.forEach((item) => {
            temporary.push({ data_url: item });
          });
          return temporary;
        });
        setTeamMemberList(result.data.data.team.teamMember);
        setLoading(false);
      })
      .catch((err) => {
        toast.warn(err.response.data.message);
        setLoading(false);
      });
  }, [data.year, toggle]);

  return (
    <>
      {loading && <Loader />}
      <MainWrapper>
        <Align>
          <Title>Create your Team</Title>
          <Subtitle>
            Manage your personal info and contact information.
          </Subtitle>
        </Align>
        <Tabs>
          <Tab
            className={toggleState === 1 ? "tabs active-tabs" : "tabs"}
            onClick={() => setToggleState(1)}
          >
            Basic Info
          </Tab>
          <Tab
            className={toggleState === 2 ? "tabs active-tabs" : "tabs"}
            onClick={() => setToggleState(2)}
          >
            Members
          </Tab>
        </Tabs>
        <Wrapper className={toggleState === 1 ? "active-content" : "content"}>
          <ProfileContainer primary>
            <RightSection>
              <MainCardWrapper>
                <ImageUploading
                  single
                  value={backcoverImages}
                  onChange={onBackcoverChange}
                  maxNumber={2}
                  dataURLKey="data_url"
                >
                  {({ imageList, onImageUpload, onImageRemove }) => (
                    <>
                      <ProfileCoverImg>
                        <>
                          <ImageComponent>
                            <BackcoverImage
                              src={imageList[0].data_url}
                              alt="backcover"
                            />
                          </ImageComponent>
                          <BackcoverIcon
                            primary
                            onClick={
                              (() => {
                                setOldBackcoverImage(data.backcover);
                                onImageRemove();
                              },
                                onImageUpload)
                            }
                          >
                            <box-icon type="solid" name="pencil"></box-icon>
                          </BackcoverIcon>
                        </>
                      </ProfileCoverImg>
                    </>
                  )}
                </ImageUploading>

                <PositionProfile>
                  <ImageUploading
                    single
                    value={profileImages}
                    onChange={onProfileChange}
                    maxNumber={2}
                    dataURLKey="data_url"
                  >
                    {({ imageList, onImageUpload, onImageRemove }) => (
                      <>
                        <Profile>
                          <>
                            <ImageComponent>
                              {imageList[0].data_url ? (
                                <ProfileImage
                                  src={imageList[0].data_url}
                                  alt="profile"
                                />
                              ) : (
                                <PseudoProfileImage
                                  dangerouslySetInnerHTML={{
                                    __html: data.teamName
                                      .toUpperCase()
                                      .split("")[0],
                                  }}
                                />
                              )}
                            </ImageComponent>
                            <Icon
                              primary
                              onClick={
                                (() => {
                                  setOldProfileImage(data.profile);
                                  onImageRemove();
                                },
                                  onImageUpload)
                              }
                            >
                              <box-icon type="solid" name="pencil"></box-icon>
                            </Icon>
                          </>
                        </Profile>
                      </>
                    )}
                  </ImageUploading>
                </PositionProfile>
              </MainCardWrapper>
            </RightSection>

            <Form primary>
              <FormComponent>
                <YearFlex>
                  <Container>
                    <Label>Team Name</Label>
                    <Input
                      type="text"
                      placeholder="Enter team name"
                      value={data.teamName}
                      disabled
                    />
                  </Container>
                  <Container width>
                    <Label>Current Year</Label>
                    <YearSelect
                      placeholder="Enter current year"
                      value={currentYear}
                      onChange={(e) => {
                        setCurrentYear(e.target.value);
                      }}
                    >
                      <option value="" selected disabled>
                        Current Year
                      </option>
                      <option value="2020-21">2020-21</option>
                      <option value="2021-22">2021-22</option>
                      <option value="2022-23">2022-23</option>
                      <option value="2023-24">2023-24</option>
                      <option value="2024-25">2024-25</option>
                    </YearSelect>
                  </Container>
                </YearFlex>
              </FormComponent>
              <FormComponent>
                <Container>
                  <Label>About Team</Label>
                  <TextEditor data={data} setData={setData} create={enable} />
                </Container>
              </FormComponent>
            </Form>
          </ProfileContainer>

          <ProfileContainer>
            <Heading>Social Profiles</Heading>
            <FormComponent>
              <Container>
                <Label>Instagram</Label>
                <Input
                  type="text"
                  placeholder="Enter Instagram url"
                  value={data.socialProfile.instagram}
                  onChange={handleChange("instagram")}
                />
              </Container>
              <Container>
                <Label>LinkedIn</Label>
                <Input
                  type="text"
                  placeholder="Enter LinkedIn url"
                  value={data.socialProfile.linkedin}
                  onChange={handleChange("linkedin")}
                />
              </Container>
              <Container>
                <Label>Facebook</Label>
                <Input
                  type="text"
                  placeholder="Enter Facebook url"
                  value={data.socialProfile.facebook}
                  onChange={handleChange("facebook")}
                />
              </Container>
            </FormComponent>
          </ProfileContainer>

          <ProfileContainer>
            <Heading>Gallery</Heading>

            <ImageUploading
              multiple
              value={imageList}
              onChange={onGalleryChange}
              maxNumber={20}
              dataURLKey="data_url"
            >
              {({
                imageList,
                onImageUpload,
                onImageRemove,
                onImageRemoveAll,
                isDragging,
                dragProps,
              }) => (
                <>
                  <ImageContainer>
                    {imageList.map((image, index) => (
                      <ImageComponent key={index}>
                        <Image src={image.data_url} alt="" />
                        <RemoveImg onClick={() => onImageRemove(index)}>
                          <box-icon name="x"></box-icon>
                        </RemoveImg>
                      </ImageComponent>
                    ))}
                    <AddImage
                      style={isDragging ? { color: "red" } : null}
                      onClick={onImageUpload}
                      {...dragProps}
                    >
                      <box-icon name="plus"></box-icon>
                    </AddImage>
                  </ImageContainer>
                  <Align>
                    <BtnClear onClick={onImageRemoveAll}>Clear All</BtnClear>
                  </Align>
                </>
              )}
            </ImageUploading>
            <Note />
          </ProfileContainer>
          <Align className="button">
            <Button type="button" onClick={update}>
              Save
            </Button>
          </Align>
        </Wrapper>
        <Wrapper className={toggleState === 2 ? "active-content" : "content"}>
          <ProfileContainer>
            <FlexDiv>
              <FlexRow>
                <Heading>Team Members </Heading>
                <FlexRow flex>
                  <Dropdown onChange={handleChange("year")}>
                    <option value="" selected disabled>
                      Select a year
                    </option>
                    {academicYear.map((item) => (
                      <option value={item} key={item}>
                        Team {item}
                      </option>
                    ))}
                  </Dropdown>
                  <ButtonCircle
                    type="button"
                    onClick={() => {
                      setMemberPop(true);
                    }}
                  >
                    <box-icon name="plus"></box-icon>
                  </ButtonCircle>
                </FlexRow>
              </FlexRow>
            </FlexDiv>
            <CardContainer>
              {teamMemberList.map((profile, index) => (
                <Position key={index}>
                  <Options>
                    <box-icon name="dots-vertical-rounded"></box-icon>
                    <OptionListDiv>
                      <OptionList
                        onClick={() => {
                          setUpdatePop(true);
                          setI(index);
                        }}
                      >
                        <box-icon type="solid" name="pencil"></box-icon>
                        <OptionContent>Edit member</OptionContent>
                      </OptionList>
                      <OptionList
                        onClick={() => {
                          setDeletePop(true);
                          setI(index);
                        }}
                        className="delete"
                      >
                        <box-icon type="solid" name="trash-alt"></box-icon>
                        <OptionContent className="delete">
                          Delete member
                        </OptionContent>
                      </OptionList>
                    </OptionListDiv>
                  </Options>
                  <ProfileCard
                    Name={profile.member.name}
                    RoleName={profile}
                    ProfileImage={profile.member}
                    SocialProfiles={profile.member.role.socialProfile}
                    email={profile.member.email}
                    slug={profile.member.role.slug}
                    isGstian
                  />
                  <DisplayPosition>{profile.displayPosition}</DisplayPosition>
                </Position>
              ))}
            </CardContainer>
          </ProfileContainer>
        </Wrapper>
      </MainWrapper>

      {memberPop && (
        <AddMember
          trigger={memberPop}
          setTrigger={setMemberPop}
          render={toggle}
          setRender={setToggle}
          year={data.year}
        />
      )}

      {updatePop && (
        <UpdateMember
          trigger={updatePop}
          setTrigger={setUpdatePop}
          render={toggle}
          setRender={setToggle}
          member={teamMemberList[i]}
        />
      )}

      {deletePop && (
        <Popup
          trigger={deletePop}
          setTrigger={setDeletePop}
          type="member"
          name={teamMemberList[i].member.name}
          deletes={deleteMember}
        />
      )}
    </>
  );
};

export default EditTeamProfile;
