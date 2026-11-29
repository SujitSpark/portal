import React, { useState } from "react";
import styled from "styled-components";
import { toast } from "react-toastify";
import { useParams } from "react-router-dom";
import { updatePayment } from "../Services/tml";
const Modal = styled.div`
  width: 100vw;
  height: 100vh;
  background: #0000008a;
  position: fixed;
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1;
  @media ${(props) => props.theme.MediaQueries.l.query} {
    padding: 64px 0 0 52px;
  }
`;

const ModalContainer = styled.div`
  width: 700px;
  padding: 15px;
  border-radius: 20px;
  background: black;
  display: flex;
  border: 0.7px solid #404040;
  flex-direction: column;
  max-width: 300px;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    max-width: 740px;
    padding: 30px;
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    max-width: 1400px;
  }
`;
const Title = styled.h1`
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  font-size: 18px;
  color: white;
  font-size: ${(props) => (props.primary ? "18px" : "20px")};
  margin-top: ${(props) => (props.primary ? "32px" : "0")};
  margin-bottom: 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    font-size: 24px;
    font-size: ${(props) => (props.primary ? "18px" : "24px")};
  }
`;

const Label = styled.label`
  color: #009CD6;
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  font-weight: 600;
  padding: 10px 0 7px 0;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    padding: 20px 0 7px 0;
  }
`;

const Input = styled.input`
  height: 50px;
  border: 0.7px solid #404040;
  font-family: ${(props) => props.theme.Fonts.Inter};
  box-sizing: border-box;
  border-radius: 10px;
  font-size: 16px;
  padding-left: 10px;
  margin-bottom: 20px;
  color: white;
  background-color: transparent;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    margin-right: 22px;
  }
`;

const BtnGroup = styled.div`
  @media ${(props) => props.theme.MediaQueries.m.query} {
    margin-top: 10px;
  }
`;

const Icon = styled.button`
  cursor: pointer;
  border: 0.7px solid #404040;
  /* width: max-content; */
  border-radius: 40px;
  padding: 0;
  background-color: transparent;
  display: flex;
  align-items: center;
  & box-icon {
    width: 20px;
    height: 20px;
    margin: 10px;
    fill: #ababab !important;
    background-color: ${(props) => (props.primary ? "#1B1B1B" : "transparent")};
    @media ${(props) => props.theme.MediaQueries.m.query} {
      width: 24px !important;
      height: 24px !important;
    }
  }
`;

const Button = styled.button`
  cursor: pointer;
  float: right;
  border-radius: 10px;
  border: none;
  width: 100%;
  height: 40px;
  font-size: 18px;
  font-weight: 500;
  background-color: #5DADEC;
  color: white;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    width: 100px;
    height: 45px;
    margin-right: 20px;
  }
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
`;

const Info = styled.p`
  font-family: ${(props) => props.theme.Fonts.Inter};
  box-sizing: border-box;
  border-radius: 10px;
  font-size: 16px;
  margin: 5px 0;
  color: white;
  background-color: transparent;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    margin-right: 22px;
  }
`;

const TmlPopup = ({
  heading,
  placeholder,
  ButtonTxt,
  showModal,
  setShowModal,
  OnChange,
  handleClick,
  name,
  Amount,
  toggle,
  setToggle,
  id,
}) => {
  const [value, setValue] = useState(false);
  const [amount, setAmount] = useState({
    amount: "",
  });

  const payment = (id) => {
    if (!amount.amount) {
      toast.warn("Please enter a valid payment amount");
      return false;
    }
    // form.set("paidAmount", amount.amount);
    updatePayment(id, amount)
      .then((result) => {
        setAmount({ amount: "" });
        setShowModal(false);
        toast.success(result.data.message);
        setToggle(!toggle);
      })
      .catch((err) => {
        toast.warn(err.response.data.message);
      });
  };

  return (
    <>
      {showModal ? (
        <Modal>
          <ModalContainer>
            <Title>
              Update Payment
              <Icon
                onClick={() => {
                  setShowModal(false);
                }}
              >
                <box-icon name="x"></box-icon>
              </Icon>
            </Title>
            <Form>
              <Label>Participant Name</Label>
              <Info>{name}</Info>
              <Label>Amount</Label>
              <Input
                type="text"
                placeholder="Enter amount paid"
                value={amount.amount}
                onChange={(e) => {
                  setAmount({ ...amount, amount: e.target.value });
                }}
              />
              <BtnGroup>
                <Button
                  onClick={() => {
                    payment(id);
                    setShowModal(false);
                    setValue(false);
                  }}
                >
                  Update
                </Button>
              </BtnGroup>
            </Form>
          </ModalContainer>
        </Modal>
      ) : null}
    </>
  );
};

export default TmlPopup;
