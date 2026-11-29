import React, { useEffect, useState, useRef } from "react";
import styled from "styled-components";
import Jumbotron from "../Components/CommonComponents/Jumbotron";
import Loader from "../Components/CommonComponents/Loader";
import { getApprovedRequests } from "../Services/permission";
import { toast } from "react-toastify";
import empty from "../Images/CommonComponents/Empty.svg";
import { useNavigate } from "react-router-dom";
import { useReactToPrint } from "react-to-print";

const Div = styled.main`
  max-width: unset;
  padding-right: 0;
  padding-bottom: 20px !important;
  @media ${(props) => props.theme.MediaQueries.l.query} {
    padding-left: 53px;
  }
`;

const ContentWrapper = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
`;

const BackButton = styled.button`
  background: transparent;
  border: 2px solid ${(props) => props.theme.Colors.HeaderText};
  color: ${(props) => props.theme.Colors.HeaderText};
  border-radius: 40px;
  padding: 12px 24px;
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  font-weight: 600;
  font-size: 14px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 20px;
  
  &:hover {
    background: ${(props) => props.theme.Colors.HeaderText};
    color: white;
  }
`;

const PermissionsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 24px;
  margin-top: 20px;
`;

const PermissionCard = styled.div`
  background: ${(props) => props.theme.Colors.CardBg};
  border-radius: 16px;
  padding: 24px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  border: 1px solid ${(props) => props.theme.Colors.PlaceholderBorder};
`;

const CardHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 16px;
`;

const EventName = styled.h3`
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  font-weight: 700;
  font-size: 18px;
  color: ${(props) => props.theme.Colors.HeaderText};
  margin: 0;
`;

const ApprovedBadge = styled.span`
  background: #E8F5E9;
  color: #2E7D32;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 600;
  font-family: ${(props) => props.theme.Fonts.Quicksand};
`;

const CardInfo = styled.div`
  margin-bottom: 16px;
`;

const InfoRow = styled.div`
  display: flex;
  justify-content: space-between;
  padding: 8px 0;
  border-bottom: 1px solid ${(props) => props.theme.Colors.PlaceholderBorder};
  
  &:last-child {
    border-bottom: none;
  }
`;

const InfoLabel = styled.span`
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  font-size: 13px;
  color: ${(props) => props.theme.Colors.LabelText};
`;

const InfoValue = styled.span`
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  font-size: 13px;
  font-weight: 600;
  color: ${(props) => props.theme.Colors.HeaderText};
`;

const DownloadButton = styled.button`
  width: 100%;
  background: linear-gradient(135deg, #1BA822 0%, #148A1A 100%);
  color: white;
  border: none;
  border-radius: 12px;
  padding: 14px 24px;
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  font-weight: 700;
  font-size: 14px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  transition: transform 0.2s, box-shadow 0.2s;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(27, 168, 34, 0.4);
  }
`;

const Empty = styled.div`
  margin: 60px auto;
  text-align: center;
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
  margin-top: 16px;
`;

// Print Letter Styles
const PrintWrapper = styled.div`
  display: none;
`;

const LetterContainer = styled.div`
  width: 210mm;
  min-height: 297mm;
  padding: 20mm;
  background: white;
  font-family: 'Times New Roman', Times, serif;
  color: #000;
  position: relative;
  
  @media print {
    display: block;
  }
`;

const LetterHeader = styled.div`
  text-align: center;
  border-bottom: 3px double #1a237e;
  padding-bottom: 15px;
  margin-bottom: 30px;
`;

const CollegeName = styled.h1`
  font-size: 24px;
  font-weight: bold;
  color: #1a237e;
  margin: 0 0 5px 0;
  letter-spacing: 1px;
`;

const CollegeAddress = styled.p`
  font-size: 12px;
  color: #333;
  margin: 0;
`;

const LetterTitle = styled.h2`
  text-align: center;
  font-size: 18px;
  text-decoration: underline;
  margin: 30px 0;
  color: #000;
`;

const RefNoSection = styled.div`
  display: flex;
  justify-content: space-between;
  margin-bottom: 25px;
  font-size: 13px;
`;

const LetterBody = styled.div`
  font-size: 14px;
  line-height: 1.8;
  text-align: justify;
`;

const Paragraph = styled.p`
  margin-bottom: 15px;
  text-indent: 40px;
`;

const DetailsTable = styled.table`
  width: 100%;
  margin: 20px 0;
  border-collapse: collapse;
`;

const TableRow = styled.tr``;

const TableLabel = styled.td`
  padding: 8px 0;
  font-weight: bold;
  width: 180px;
  vertical-align: top;
`;

const TableValue = styled.td`
  padding: 8px 0;
`;

const SignatureSection = styled.div`
  margin-top: 60px;
  display: flex;
  justify-content: space-between;
`;

const SignatureBlock = styled.div`
  text-align: center;
  width: 200px;
`;

const SignatureLine = styled.div`
  border-top: 1px solid #000;
  margin-top: 50px;
  padding-top: 5px;
  font-size: 12px;
`;

const OfficialStamp = styled.div`
  position: absolute;
  bottom: 80mm;
  right: 30mm;
  width: 80px;
  height: 80px;
  border: 2px dashed #999;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 10px;
  color: #999;
  text-align: center;
`;

const Footer = styled.div`
  position: absolute;
  bottom: 20mm;
  left: 20mm;
  right: 20mm;
  text-align: center;
  font-size: 10px;
  color: #666;
  border-top: 1px solid #ccc;
  padding-top: 10px;
`;


const ApprovedPermissions = () => {
  const navigate = useNavigate();
  const [permissions, setPermissions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchData, setSearchData] = useState("");
  const [selectedPermission, setSelectedPermission] = useState(null);
  const printRef = useRef();

  const handlePrint = useReactToPrint({
    content: () => printRef.current,
    documentTitle: `Permission_Letter_${selectedPermission?.eventName || 'Document'}`,
  });

  useEffect(() => {
    document.title = "Approved Permissions";
    setLoading(true);
    getApprovedRequests()
      .then((result) => {
        setPermissions(result.data.data || []);
        setLoading(false);
      })
      .catch((err) => {
        setPermissions([]);
        setLoading(false);
        toast.warn(err.response?.data?.message || 'Failed to fetch approved permissions');
      });
  }, []);

  const formatDate = (isoDate) => {
    if (!isoDate) return "-";
    const date = new Date(isoDate);
    return date.toLocaleDateString("en-GB", {
      day: '2-digit',
      month: 'long',
      year: 'numeric'
    });
  };

  const formatDateShort = (isoDate) => {
    if (!isoDate) return "-";
    const date = new Date(isoDate);
    return date.toLocaleDateString("en-GB", {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  };

  const handleDownload = (permission) => {
    setSelectedPermission(permission);
    setTimeout(() => {
      handlePrint();
    }, 100);
  };

  const filteredPermissions = searchData 
    ? permissions.filter(p => 
        p.eventName?.toLowerCase().includes(searchData.toLowerCase())
      )
    : permissions;

  const generateRefNo = (permission) => {
    const date = new Date(permission.createdAt);
    return `SIESGST/${date.getFullYear()}/${String(date.getMonth() + 1).padStart(2, '0')}/${permission._id?.slice(-6).toUpperCase() || 'XXXXX'}`;
  };

  return (
    <>
      {loading && <Loader />}
      <Div>
        <Jumbotron
          label="Approved Permissions"
          searchField="title"
          placeholder="Search for approved requests"
          setSearch={setSearchData}
          blogs
        />
        <ContentWrapper>
          <BackButton onClick={() => navigate('/permission/requests')}>
            <box-icon name='arrow-back' size='sm'></box-icon>
            Back to Requests
          </BackButton>
          
          {filteredPermissions.length > 0 ? (
            <PermissionsGrid>
              {filteredPermissions.map((permission) => (
                <PermissionCard key={permission._id}>
                  <CardHeader>
                    <EventName>{permission.eventName}</EventName>
                    <ApprovedBadge>✓ Approved</ApprovedBadge>
                  </CardHeader>
                  <CardInfo>
                    <InfoRow>
                      <InfoLabel>Team</InfoLabel>
                      <InfoValue>{permission.teamName}</InfoValue>
                    </InfoRow>
                    <InfoRow>
                      <InfoLabel>Date</InfoLabel>
                      <InfoValue>{formatDateShort(permission.dateRequestedFor)}</InfoValue>
                    </InfoRow>
                    <InfoRow>
                      <InfoLabel>Time</InfoLabel>
                      <InfoValue>{permission.startTime} - {permission.endTime}</InfoValue>
                    </InfoRow>
                    <InfoRow>
                      <InfoLabel>Resource</InfoLabel>
                      <InfoValue>{permission.resourceType}</InfoValue>
                    </InfoRow>
                    <InfoRow>
                      <InfoLabel>Approved On</InfoLabel>
                      <InfoValue>{formatDateShort(permission.updatedAt)}</InfoValue>
                    </InfoRow>
                  </CardInfo>
                  <DownloadButton onClick={() => handleDownload(permission)}>
                    <box-icon name='download' color='#fff'></box-icon>
                    Download Permission Letter
                  </DownloadButton>
                </PermissionCard>
              ))}
            </PermissionsGrid>
          ) : (
            <Empty>
              <EmptyImg>
                <img src={empty} alt="Empty" />
              </EmptyImg>
              <EmptyMsg>No approved permissions found</EmptyMsg>
            </Empty>
          )}
        </ContentWrapper>
      </Div>

      {/* Print Template - Hidden */}
      <PrintWrapper>
        <div ref={printRef}>
          {selectedPermission && (
            <LetterContainer>
              <LetterHeader>
                <CollegeName>SIES GRADUATE SCHOOL OF TECHNOLOGY</CollegeName>
                <CollegeAddress>
                  Nerul ,Nai Mumbai - 400022, Maharashtra, India
                </CollegeAddress>
                <CollegeAddress style={{marginTop: '3px'}}>
                  Tel: +91-22-24072924 | Email: siesgst@sies.edu.in
                </CollegeAddress>
              </LetterHeader>

              <RefNoSection>
                <span><strong>Ref No:</strong> {generateRefNo(selectedPermission)}</span>
                <span><strong>Date:</strong> {formatDate(new Date())}</span>
              </RefNoSection>

              <LetterTitle>PERMISSION LETTER</LetterTitle>

              <LetterBody>
                <Paragraph>
                  This is to certify that <strong>{selectedPermission.teamName}</strong> has been granted 
                  permission to utilize the college resources for the event/activity mentioned below. 
                  This permission has been duly approved through the official Faculty Approval System 
                  after review by all designated faculty authorities.
                </Paragraph>

                <DetailsTable>
                  <tbody>
                    <TableRow>
                      <TableLabel>Event/Activity Name:</TableLabel>
                      <TableValue>{selectedPermission.eventName}</TableValue>
                    </TableRow>
                    <TableRow>
                      <TableLabel>Organizing Team:</TableLabel>
                      <TableValue>{selectedPermission.teamName}</TableValue>
                    </TableRow>
                    <TableRow>
                      <TableLabel>Requested Resource:</TableLabel>
                      <TableValue>{selectedPermission.resourceType}</TableValue>
                    </TableRow>
                    <TableRow>
                      <TableLabel>Date of Event:</TableLabel>
                      <TableValue>{formatDate(selectedPermission.dateRequestedFor)}</TableValue>
                    </TableRow>
                    <TableRow>
                      <TableLabel>Time Slot:</TableLabel>
                      <TableValue>{selectedPermission.startTime} - {selectedPermission.endTime}</TableValue>
                    </TableRow>
                    <TableRow>
                      <TableLabel>Purpose:</TableLabel>
                      <TableValue>{selectedPermission.purpose}</TableValue>
                    </TableRow>
                    <TableRow>
                      <TableLabel>Request Submitted On:</TableLabel>
                      <TableValue>{formatDate(selectedPermission.createdAt)}</TableValue>
                    </TableRow>
                    <TableRow>
                      <TableLabel>Approval Completed On:</TableLabel>
                      <TableValue>{formatDate(selectedPermission.updatedAt)}</TableValue>
                    </TableRow>
                  </tbody>
                </DetailsTable>

                <Paragraph>
                  The organizing team is expected to adhere to all college rules and regulations 
                  during the use of the allocated resource. Any damage or misuse of the facility 
                  will be the responsibility of the organizing team.
                </Paragraph>

                <Paragraph>
                  This permission letter serves as official documentation and proof of approval 
                  for the above-mentioned event/activity.
                </Paragraph>
              </LetterBody>

              <SignatureSection>
                <SignatureBlock>
                  <SignatureLine>Faculty Coordinator</SignatureLine>
                </SignatureBlock>
                <SignatureBlock>
                  <SignatureLine>Administrative Officer</SignatureLine>
                </SignatureBlock>
              </SignatureSection>

              <OfficialStamp>
                Official<br />Stamp
              </OfficialStamp>

              <Footer>
                This is a system-generated document from SIES GST Permission Portal. 
                For verification, please contact the college administration.
                <br />
                Document ID: {selectedPermission._id}
              </Footer>
            </LetterContainer>
          )}
        </div>
      </PrintWrapper>
    </>
  );
};

export default ApprovedPermissions;
