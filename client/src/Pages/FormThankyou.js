import React from "react";
import { useLocation } from 'react-router-dom';
import FormsThankyou from "../Components/CommonComponents/FormsThankyou";
import BgThankyou from "../Images/BgThankyou.png";

const FormThankyou = () => {
  const location = useLocation();
  let {message,title} = location.state;
  let content=message
  return (
    <>
      <FormsThankyou
        title={title}
        content={content}
        bgimg={BgThankyou}
      />
    </>
  );
};

export default FormThankyou;
