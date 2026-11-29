import React, { useState, useEffect } from "react";
import styled from "styled-components";
import Loader from "../Components/CommonComponents/Loader";
import AnnounceImg from "../Images/blogs-background.png";
import { toast } from "react-toastify";
import { useParams, useNavigate } from "react-router-dom";
import { getRequestById } from "../Services/permission";

const Container = styled.main`
  max-width: unset;
  padding-right: 0;
  padding-left: 0;
  @media ${(props) => props.theme.MediaQueries.l.query} {
    padding-left: 53px;
  }
`;

const ContentWrapper = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
`;

const JumbotronContainer = styled.div`
  position: relative;
  margin-bottom: 50px;
  width: 100%;
  background-repeat: no-repeat;
  background-size: cover;
  border-radius: 0 0 16px 16px;
  padding-bottom: 60px;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    height: 360px;
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    height: 408px;
    border-radius: 0 0 32px 32px;
  }
`;

const JumbotronContent = styled.div`
  padding: 48px 0 48px;
  text-align: center;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    padding-top: 128px;
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    padding-top: 112px;
  }
`;

const HeadingLabel = styled.h1`
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  color: ${(props) => props.theme.Colors.White};
  font-size: 22.4px;
  font-weight: 700;
  text-align: center;
  padding: 0 24px 0;
  margin-bottom: 40px;
  @media ${(props) => props.theme.MediaQueries.s.query} {
    font-size: 25.6px;
  }
  @media ${(props) => props.theme.MediaQueries.m.query} {
    font-size: 28.8px;
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    font-size: 45px;
  }
`;

const Card = styled.div`
  background-color: ${(props) => props.theme.Colors.NavbarSideNavBg};
  border: 1px solid ${(props) => props.theme.Colors.PlaceholderBorder};
  width: 100%;
  display: flex;
  flex-direction: column;
  padding: 20px;
  border-radius: 20px;
  margin-bottom: 30px;
`;

const StatusTag = styled.div`
  padding: 8px 20px;
  border-radius: 35px;
  background-color: ${({ status }) =>
    status === "approved" ? "#BBFCBB" :
    status === "rejected" ? "#FCBBBB" : "#D7E8FD"};
  color: ${({ status }) =>
    status === "approved" ? "#0AA704" :
    status === "rejected" ? "#DC3B3B" : "#1E45A7"};
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  text-align: center;
  font-size: 16px;
  font-weight: 700;
  text-transform: capitalize;
  display: inline-block;
`;

const Parameter = styled.h3`
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  font-weight: 700;
  font-size: 14px;
  color: ${(props) => props.theme.Colors.LabelText};
  text-transform: uppercase;
  margin-bottom: 5px;
`;

const ParameterText = styled.p`
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  font-weight: 600;
  font-size: 18px;
  color: ${(props) => props.theme.Colors.HeaderText};
`;

const FlowCard = styled.div`
  background-color: ${(props) => props.theme.Colors.NavbarSideNavBg};
  border: 1px solid ${(props) => props.theme.Colors.PlaceholderBorder};
  width: 100%;
  display: flex;
  flex-direction: column;
  padding: 30px 20px;
  border-radius: 20px;
  margin-bottom: 30px;
`;

const FlowTitle = styled.h2`
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  font-weight: 700;
  font-size: 24px;
  color: ${(props) => props.theme.Colors.HeaderText};
  margin-bottom: 30px;
  text-align: center;
`;

const StageContainer = styled.div`
  display: flex;
  justify-content: space-evenly;
  flex-wrap: wrap;
  gap: 20px;
`;

const StageFlow = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  min-width: 120px;
`;

const CheckedIcon = styled.div`
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background-color: #51CC57;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
`;

const RejectedIcon = styled.div`
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background-color: #DC3B3B;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
`;

const ReviewIcon = styled.div`
  width: 60px;
  height: 60px;
  border: 4px solid #4198ff;
  border-radius: 50%;
  background-color: #4198ff33;
  display: flex;
  justify-content: center;
  align-items: center;
`;

const PendingIcon = styled.div`
  width: 60px;
  height: 60px;
  border: 4px solid #D9D9D9;
  border-radius: 50%;
  background-color: #FFFFFF;
  color: #969696;
  font-family: ${(props) => props.theme.Fonts.Inter};
  font-weight: 700;
  font-size: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const StageName = styled.p`
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  font-weight: 700;
  font-size: 14px;
  color: ${(props) => props.theme.Colors.HeaderText};
  text-align: center;
`;

const StageStatus = styled.span`
  font-size: 12px;
  padding: 4px 12px;
  border-radius: 20px;
  font-weight: 600;
  background-color: ${({ status }) =>
    status === "approved" ? "#BBFCBB" :
    status === "rejected" ? "#FCBBBB" :
    status === "reviewing" ? "#BBE0FC" : "#F0F0F0"};
  color: ${({ status }) =>
    status === "approved" ? "#0AA704" :
    status === "rejected" ? "#DC3B3B" :
    status === "reviewing" ? "#125ABF" : "#969696"};
`;

const RemarksCard = styled.div`
  background-color: ${(props) => props.theme.Colors.NavbarSideNavBg};
  border: 1px solid ${(props) => props.theme.Colors.PlaceholderBorder};
  padding: 20px;
  border-radius: 20px;
  margin-bottom: 30px;
`;

const RemarkItem = styled.div`
  padding: 15px;
  border-bottom: 1px solid ${(props) => props.theme.Colors.PlaceholderBorder};
  &:last-child {
    border-bottom: none;
  }
`;

const BackButton = styled.button`
  background-color: ${(props) => props.theme.Colors.YellowBtn};
  color: white;
  border: none;
  padding: 12px 30px;
  border-radius: 25px;
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  font-weight: 700;
  cursor: pointer;
  margin-bottom: 20px;
  &:hover {
    background-color: ${(props) => props.theme.Colors.YellowBtnHover};
  }
`;

const GridContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const approvalStages = [
  { stage: "stage1", name: "Vilas Sir", number: 1 },
  { stage: "stage2", name: "Smita Ma'am", number: 2 },
  { stage: "stage3", name: "Viji Ma'am", number: 3 },
  { stage: "stage4", name: "Principal", number: 4 },
];

const TeamPermissionDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [requestDetails, setRequestDetails] = useState(null);
  const [loading, setLoading] = useState(false);

  const formatDate = (isoDate) => {
    if (!isoDate) return '-';
    const date = new Date(isoDate);
    return date.toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  };

  const getStageStatus = (stageName) => {
    if (!requestDetails) return "pending";
    
    const { currentStage, currentStatus, approvalHistory } = requestDetails;
    
    // Check if this stage was approved
    const approvedAtStage = approvalHistory?.find(
      h => h.stage === stageName && h.action === "approved"
    );
    if (approvedAtStage) return "approved";
    
    // Check if this stage was rejected
    const rejectedAtStage = approvalHistory?.find(
      h => h.stage === stageName && h.action === "rejected"
    );
    if (rejectedAtStage) return "rejected";
    
    // Check if currently at this stage
    if (currentStage === stageName && currentStatus === "pending") {
      return "reviewing";
    }
    
    return "pending";
  };

  const renderStageIcon = (status, number) => {
    if (status === "approved") {
      return (
        <CheckedIcon>
          <box-icon name="check" color="#ffffff" size="md"></box-icon>
        </CheckedIcon>
      );
    }
    if (status === "rejected") {
      return (
        <RejectedIcon>
          <box-icon name="x" color="#ffffff" size="md"></box-icon>
        </RejectedIcon>
      );
    }
    if (status === "reviewing") {
      return (
        <ReviewIcon>
          <box-icon name="loader-alt" color="#4198ff" size="md" animation="spin"></box-icon>
        </ReviewIcon>
      );
    }
    return <PendingIcon>{number}</PendingIcon>;
  };

  useEffect(() => {
    document.title = "Permission Details";
    if (id) {
      setLoading(true);
      getRequestById(id)
        .then((res) => {
          setRequestDetails(res.data.data);
          setLoading(false);
        })
        .catch((err) => {
          toast.error('Failed to fetch request details');
          setLoading(false);
        });
    }
  }, [id]);

  return (
    <>
      {loading && <Loader />}
      <Container>
        <JumbotronContainer style={{ backgroundImage: `url(${AnnounceImg})` }}>
          <JumbotronContent>
            <HeadingLabel>Permission Details</HeadingLabel>
          </JumbotronContent>
        </JumbotronContainer>

        <ContentWrapper>
          <BackButton onClick={() => navigate('/permission/requests')}>
            ← Back to Requests
          </BackButton>

          {requestDetails && (
            <>
              {/* Request Details Card */}
              <Card>
                <div style={{ marginBottom: '20px' }}>
                  <StatusTag status={requestDetails.currentStatus}>
                    {requestDetails.currentStatus}
                  </StatusTag>
                </div>
                
                <GridContainer>
                  <div>
                    <Parameter>Event Name</Parameter>
                    <ParameterText>{requestDetails.eventName}</ParameterText>
                  </div>
                  <div>
                    <Parameter>Resource Type</Parameter>
                    <ParameterText style={{textTransform: 'capitalize'}}>{requestDetails.resourceType}</ParameterText>
                  </div>
                  <div>
                    <Parameter>Date</Parameter>
                    <ParameterText>{formatDate(requestDetails.dateRequestedFor)}</ParameterText>
                  </div>
                  <div>
                    <Parameter>Time</Parameter>
                    <ParameterText>{requestDetails.startTime} - {requestDetails.endTime}</ParameterText>
                  </div>
                  <div style={{ gridColumn: '1 / -1' }}>
                    <Parameter>Purpose</Parameter>
                    <ParameterText>{requestDetails.purpose}</ParameterText>
                  </div>
                </GridContainer>
              </Card>

              {/* Approval Flow Card */}
              <FlowCard>
                <FlowTitle>Approval Flow</FlowTitle>
                <StageContainer>
                  {approvalStages.map((stage) => {
                    const status = getStageStatus(stage.stage);
                    return (
                      <StageFlow key={stage.stage}>
                        {renderStageIcon(status, stage.number)}
                        <StageName>{stage.name}</StageName>
                        <StageStatus status={status}>
                          {status === "reviewing" ? "Reviewing" : 
                           status === "approved" ? "Approved" :
                           status === "rejected" ? "Rejected" : "Pending"}
                        </StageStatus>
                      </StageFlow>
                    );
                  })}
                </StageContainer>
              </FlowCard>

              {/* Remarks History */}
              {requestDetails.approvalHistory?.length > 0 && (
                <RemarksCard>
                  <FlowTitle style={{ textAlign: 'left', fontSize: '20px', marginBottom: '15px' }}>
                    Approval History & Remarks
                  </FlowTitle>
                  {requestDetails.approvalHistory.map((history, index) => (
                    <RemarkItem key={index}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                        <StageName style={{ margin: 0 }}>
                          {approvalStages.find(s => s.stage === history.stage)?.name || history.stage}
                        </StageName>
                        <StageStatus status={history.action}>
                          {history.action}
                        </StageStatus>
                      </div>
                      {history.remarks && (
                        <ParameterText style={{ fontSize: '14px', color: '#666' }}>
                          "{history.remarks}"
                        </ParameterText>
                      )}
                      <Parameter style={{ marginTop: '8px', fontSize: '12px' }}>
                        {formatDate(history.timestamp)}
                      </Parameter>
                    </RemarkItem>
                  ))}
                </RemarksCard>
              )}
            </>
          )}
        </ContentWrapper>
      </Container>
    </>
  );
};

export default TeamPermissionDetails;
