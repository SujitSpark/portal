import React from "react";
import styled from "styled-components";

const Container = styled.main`
  background-repeat: no-repeat;
  background-size: cover;
  padding: 80px 0;
  max-width: unset;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    padding: 160px 0;
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    padding-left: 53px;
  }
`;

const Div = styled.div`
  max-width: 960px;
  margin: 50px 15px;
  background: rgba(0, 24, 37, 0.81);
  border-radius: 20px;
  text-align: center;
  padding: 50px 15px 10px 15px;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    padding-top: 70px;
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    margin: 50px auto;
  }
`;

const Title = styled.h1`
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  font-weight: bold;
  color: #bde7ff;
  font-size: 32px;
  padding-bottom: 16px;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    font-size: 50px;
    padding-bottom: 40px;
  }
`;

const Content = styled.p`
  font-family: ${(props) => props.theme.Fonts.Inter};
  font-weight: 500;
  color: #bde7ff;
  font-size: 14px;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    font-size: 16px;
  }
`;

const Text = styled.p`
  font-family: ${(props) => props.theme.Fonts.Poppins};
  font-weight: 600;
  color: #385e73;
  font-size: 18px;
  margin-top: 40px;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    font-size: 20px;
    padding-top: 40px;
  }
`;

const FormsThankyou = ({ title, content, bgimg }) => {
  return (
    <>
      <Container style={{ backgroundImage: `url(${bgimg}) ` }}>
        <Div>
          <Title>{title}</Title>
          <Content>{content}</Content>;
          <Text>GST Forms</Text>
        </Div>
      </Container>
    </>
  );
};

export default FormsThankyou;
