import React, { useState, useEffect } from "react";
import styled from "styled-components";
import Loader from "../Components/CommonComponents/Loader";
import AnnounceImg from "../Images/blogs-background.png";
import { toast } from "react-toastify";
import { useParams, useNavigate } from "react-router-dom";
import { getRequestById, approveRequest, rejectRequest } from "../Services/permission"

const ContentWrapper = styled.div`
  max-width: 1200px;
  margin: 0 auto;
`;

const Container = styled.main`
  max-width: unset;
  padding-right: 0;
  padding-left: 0;
  @media ${(props) => props.theme.MediaQueries.l.query} {
    padding-left: 53px;
  }
`;

const Div = styled.div`
  margin-right: 15px;
  display: flex;
  flex-direction: column;
  justify-content: space-around;
  @media ${(props) => props.theme.MediaQueries.xl.query} {
    margin-right: 30px;
  }
`;

const Page = styled.div``;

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

const HeadingBody = styled.p`
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  color: #ffffff;
  font-size: 12.8px;
  font-weight: 700;
  text-align: center;
  padding: 0 32px 0;
  margin-bottom: 30px;
  margin-top: 10px;
  @media ${(props) => props.theme.MediaQueries.s.query} {
    font-size: 16px;
    padding: 0 56px 0;
  }
  @media ${(props) => props.theme.MediaQueries.m.query} {
    font-size: 18px;
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    font-size: 22px;
    padding: 0 80px 0;
    margin-bottom: 50px;
  }
`;


const Form = styled.form`
  flex-direction: row;
  display: flex;
  justify-content: center;
  padding: 0 16px 0;
`;

const Button = styled.button`
  cursor: pointer;
  color: ${(props) => props.theme.Colors.White};
  border-radius: 40px;
  padding: 0.3;
  border: none;
  max-width: 160px;
  width: 112px;
  height: 54.4px;
  font-size: 16px;
  font-weight: 500;
  background-color: #ff9f0f;
  & box-icon {
    fill: ${(props) => props.theme.Colors.White};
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

const MainWrapper = styled.section`
  padding: 15px 15px 0 15px;
  margin: 0 auto;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    max-width: 740px;
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    max-width: 1400px;
  }
`;

const Card = styled.div`
  background-color: #F9F9F9;
  border: 1px solid #C8CBD7;
  width: 100%;
  display: flex;
  flex-direction: column;
  padding: 20px 10px;
  border-radius: 40px;
`

const StatusTag = styled.div`
  width: 200px;
  height: 35px;
  border-radius: 35px;
  background-color: #D7E8FD;
  color: #1E45A7;
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  text-align: center;
  font-size: 20px;
  font-weight: 700;
  padding: 5px;
`
const Parameter = styled.h1`
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  font-weight: 700;
  font-size: 20px;
  color: #8C8C8C;
  text-transform: uppercase;
  margin-bottom: 5px;
`

const ParameterText = styled.h2`
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  font-weight: 700;
  font-size: 18px;
  color: #000;
`

const EventPurpose = styled.div`
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  font-weight: 600;
  font-size: 18px;
  color: #404040;
  border: 1px solid #D6D5D5;
  border-radius: 20px;
  padding: 16px 8px;
  width: 480px;
`
const FlowCard = styled.div`
  background-color: #F9F9F9;
  border: 1px solid #C8CBD7;
  width: 100%;
  margin: 150px 0 50px 0;
  display: flex;
  flex-direction: column;
  padding: 20px;
  border-radius: 40px;
`

const CheckedIcon = styled.div`
  width: 75px;
  height: 75px;
  border-radius: 50%;
  background-color: #51CC57;
  display: flex;
  align-items:center;
  justify-content:center;
  color: #fff;
`

const ReviewIcon = styled.div`
  width: 75px;
  height: 75px;
  border: 4px solid #D3E3EA;
  border-radius: 50%;
  background-color: #050e486b;
  display:flex;
  justify-content:center;
  align-items:center;
;
`

const FlowIcon = styled.div`
  width: 75px;
  height: 75px;
  border: 4px solid #D9D9D9;
  border-radius: 50%;
  background-color: #FFFFFF;
  color: #969696;
  font-family: ${(props) => props.theme.Fonts.Inter};
  font-weight: 700;
  font-size: 30px;
  text-align:center;
  display: flex;
  flex-direction: column;
  justify-content: center;
`

const StageFlow = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items:center;
  gap: 5px;
  margin:10px;
`

const BaseTag = styled.div`
  width: 100%;
  padding: 8px;
  text-align: center;
  border-radius: 20px;
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  font-weight: 600;
  font-size: 16px;
`;

const ApprovedTag = styled(BaseTag)`
  background-color: #BBFCBB;
  color: #0AA704;
`;

const ReviewTag = styled(BaseTag)`
  background-color: #BBE0FC;
  color: #125ABF;
`;

const StageText = styled.div`
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  font-weight: 700;
`
const FlexDiv = styled.div`
  display: flex;
  justify-content: ${(props) => (props.center ? "center" : "space-between")};
  flex-direction: ${(props) => (props.column ? "column" : "row")};
  margin-bottom: 25px;
`;

const BaseButton = styled.button`
  width: 250px;
  height: 50px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap:5px;
  border-radius: 15px;
  font-size: 18px;
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  font-weight: 700;
  cursor: pointer;
  box-shadow: 0px 0px 12px 0px #00000040;
`;

const RejectButton = styled(BaseButton)`
  border: 4px solid #DC3B3B;
  background: transparent;
  color: #F24822;
`;

const ApproveButton = styled(BaseButton)`
  border: none;
  background-color: #1BA822;
  color: #ffffff;
`;

const InputHeading = styled(ParameterText)`
  color: ${(props) => props.theme.Colors.GithubBg};
`


const PermissionApproval = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [requestDetails, setRequestDetails] = useState(null);
  const [remark, setRemark] = useState("");
  const [loading, setLoading] = useState(false);

  const formatDate = (isoDate) => {
    if(!isoDate) return '-';
    const date = new Date(isoDate);
    return date.toLocaleDateString('en-GB',{
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    })
  }

  const handleApprove = async () => {
    try {
      setLoading(true);
      const res = await approveRequest(id, remark);
      if (res.data.success) {
        toast.success('Permission approved successfully');
        navigate('/permission/requests/admin');
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to approve');
    } finally {
      setLoading(false);
    }
  }

  const handleReject = async () => {
    if (!remark.trim()) {
      toast.warn('Please add a remark for rejection');
      return;
    }
    try {
      setLoading(true);
      const res = await rejectRequest(id, remark);
      if (res.data.success) {
        toast.success('Permission rejected successfully');
        navigate('/permission/requests/admin');
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to reject');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    document.title = "Approve Request";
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
      })
    }
  }, [id]);

  return (
    <>
      {loading && <Loader />}
      <Container>
        <JumbotronContainer
          style={{
            backgroundImage: `url(${AnnounceImg})`
          }}
        >
          <JumbotronContent>
            <HeadingLabel>Approve/Deny Request</HeadingLabel>
          </JumbotronContent>
          <ContentWrapper>
          <Card>
            <div>
              <div style={{display:'flex', justifyContent:'flex-start', marginLeft: '50px'}}>
              <StatusTag>Pending Approval</StatusTag>
            </div>
            <div   style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                columnGap: "40px",
                rowGap: "20px"
              }}>
              <div style={{display: 'flex',flexDirection:'column', justifyContent: 'center', gap:'20px', margin:'15px 15px 0', gridColumn: '1'}}>
              <div style={{margin: '0 10px'}}>
                <Parameter>
                Team Name
                </Parameter>
                <ParameterText style={{display:'flex', gap:'5px'}}>
                  <svg width="47" height="47" style={{display:'block'}} viewBox="0 0 47 47" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect width="47" height="47" fill="url(#pattern0_2132_7354)"/>
                  <defs>
                  <pattern id="pattern0_2132_7354" patternContentUnits="objectBoundingBox" width="1" height="1">
                  <use xlinkHref="#image0_2132_7354" transform="scale(0.01)"/>
                  </pattern>
                  <image id="image0_2132_7354" width="65" height="65" preserveAspectRatio="none" xlinkHref="data:image/png;base64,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"/>
                  </defs>
                  </svg>
                    {requestDetails?.teamName}
                  </ParameterText>
              </div>
              <div style={{margin: '0 10px'}}>
                <Parameter>Requested By</Parameter>
                
                <ParameterText style={{display:'flex', gap:'5px'}}>
                <svg width="35" height="39" viewBox="0 0 35 39" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="35" height="39" fill="url(#pattern0_2132_7353)"/>
                <defs>
                <pattern id="pattern0_2132_7353" patternContentUnits="objectBoundingBox" width="1" height="1">
                <use xlinkHref="#image0_2132_7353" transform="matrix(0.01 0 0 0.00897436 0 0.0512821)"/>
                </pattern>
                <image id="image0_2132_7353" width="50" height="50" preserveAspectRatio="none" xlinkHref="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGQAAABkCAYAAABw4pVUAAAACXBIWXMAAAsTAAALEwEAmpwYAAADIElEQVR4nO2aTYhOURjHf+NjGI2PNIlEStGIohQ1YsEOyykrS1tLW0vZWdrKylaxmLKgiLIgUkQjkXzma4yveXXr3Hpp3nPvnfeee55z5/+rZ/Muzn3O+d1zz8fzghBCCCGEEEIIIYQQQoh20FFgKaInoEBCOoYjegIK/EJEs0iIMSTEGBJiDAkxhoQYQ0KMISHGkJDUhQw2n2NrGaxDyBNgPHyurecQ8LAOIfnv14Bd4fNuHduAqyXGt7KQLP4AF4B14fuRPCPAOeB3hfGtLCSPr8BpYCh8v5JcJ04Cn3rd5vYr5H6PhrOYBI4BA+H7aZ4BNxaTnvHKxrJvIQuA48Brz4PuAPuYv+wGbnjG552bNYvqPIcMu8/U9x4PnQEuAZuYP6wHzru1dbYx+enWkZUhD4Yb3MI+0yOJKeAMsIL2sgw4BXzxzIrLwOYSbfUtJGcPcNOT0CvgBLCQdq0T48BzT7/vAvsrtFmbkO4EJwsSPED67AVuefr5co4vYK1C/p/Cn2uYwtbYWPCJ/uY+0cvn2H4QIVUXuVXYZ7ihTUxQId3bwOue2fLesw2MTZlt/m1grKbnNSIk5yjw1NOxR8AR7HAQuOfJ94WTVedBuFEhZa4SspgAdhCPre7z0ym4Kloa4NmNCym6bMvjl1t/1tAcq92C/KNHTvll6tqAOUQTkjMKXPG8jR/djm1JwBwWuy3qW08eWblhJ+GJLqS7YPPAMyCPAxXGYj3XvJDuN/VNA2/qaMHM/NDAzDQvpIlv+YjBtcu8kJwtJXc7QzXu7rYTF9NC6joPZOefZwXnn8PYIAkhVQpjYxVuCHyFolgkIyQnK+6cBaY9d0oXXfS6AJx2bfgKRbFITkjZW9dUb5mTFVK2MJZaHSZ5IUWFsbkWimLRCiGz1ban+iwUxaJVQrr/eJFFirRSSMpIiDEkxBgSYgwJMYaEGENCjCEhxpAQY0iIMSTEGBJiDAkxhoQYQ0KMISHGkBBjSIgxJMQYEmIMCTGGhBhDQowhIcaQkNSEKIga0RNQICEdwxE9AQX/ChFCCCGEEEIIIYQQQghB4vwFcV6lCu3wDJoAAAAASUVORK5CYII="/>
                </defs>
                </svg>
                {requestDetails?.requestedBy.email}</ParameterText>
              </div> 
              <div style={{margin: '0 10px'}}>
                <Parameter>Resource Type</Parameter>
                <ParameterText style={{display:'flex', gap:'5px'}}>
                <svg width="43" height="43" style={{display:'block'}} viewBox="0 0 43 43" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="43" height="43" fill="url(#pattern0_2132_7358)"/>
                <defs>
                <pattern id="pattern0_2132_7358" patternContentUnits="objectBoundingBox" width="1" height="1">
                <use xlinkHref="#image0_2132_7358" transform="scale(0.01)"/>
                </pattern>
                <image id="image0_2132_7358" width="60" height="60" preserveAspectRatio="none" xlinkHref="data:image/png;base64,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"/>
                </defs>
                </svg>

                {requestDetails?.resourceType}{requestDetails?.venue ? ` - ${requestDetails.venue}` : ''}
                </ParameterText>
              </div>             
            </div>
            <div style={{display: 'flex',flexDirection:'column', justifyContent: 'flex-start', alignItems:'flex-start', gap:'20px', margin:'5px 15px'}}>
              <div style={{margin: '10px 10px 0', alignSelf:'start'}}>
                <Parameter>Date & Time</Parameter>
                <ParameterText>{formatDate(requestDetails?.dateRequestedFor)}</ParameterText>
                <Parameter style={{fontSize:'18px'}}>{requestDetails?.startTime} - {requestDetails?.endTime}</Parameter>
              </div>
              <div style={{margin: '0 10px'}}>
                <Parameter>Event Purpose</Parameter>
                <EventPurpose>
                  {requestDetails?.purpose} 
                </EventPurpose>
              </div>
            </div>
            </div>
            </div>
            
            {/* Remarks Section */}
            <div style={{padding: '20px', borderTop: '1px solid #C8CBD7', marginTop: '20px'}}>
              <div style={{display:'flex', marginBottom: '10px', flexWrap: 'wrap'}}>
                <InputHeading style={{color: '#333'}}>Add Remarks</InputHeading>
                <StageText style={{fontSize:'14px',color:'#666', margin:'0 5px'}}>(Optional for approval, required for rejection)</StageText>
              </div>
              <textarea 
                placeholder="Enter any specific instructions or reasons for rejection....." 
                value={remark}
                onChange={(e) => setRemark(e.target.value)}
                style={{
                  width: '100%', 
                  minHeight: '100px',
                  padding: '12px',
                  fontSize: '14px',
                  borderRadius: '10px',
                  border: '2px solid #C8CBD7',
                  backgroundColor: '#ffffff',
                  color: '#333',
                  resize: 'vertical',
                  fontFamily: 'inherit',
                  marginBottom: '20px',
                  boxSizing: 'border-box'
                }}
              />
              <div style={{display: 'flex', justifyContent: 'space-around', flexWrap: 'wrap', gap: '15px'}}>
                <RejectButton onClick={handleReject}>
                  <box-icon
                    name="x"
                    color="#DC3B3B"
                    size="md">
                  </box-icon>
                  Reject Request
                </RejectButton>
                <ApproveButton onClick={handleApprove}>
                  <box-icon
                    name="check"
                    color="#ffffff"
                    size="md">
                  </box-icon>
                  Approve Request
                </ApproveButton>
              </div>
            </div>
            
          </Card>            
          </ContentWrapper>
        </JumbotronContainer>

      </Container>
    </>
  );
};

export default PermissionApproval;