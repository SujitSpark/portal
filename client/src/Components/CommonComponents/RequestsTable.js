import styled from "styled-components";
import { toast } from "react-toastify";
import { useNavigate } from 'react-router-dom';
import { getRequestById } from "../../Services/permission";


const Wrapper = styled.div`
  overflow-x: auto;
  margin-bottom: 32px;
  @media ${(props) => props.theme.MediaQueries.m.query} {
    /* padding-left: 10px; */
  }
  @media ${(props) => props.theme.MediaQueries.l.query} {
    /* padding-left: 52px; */
  }
  @media (max-width: 768px) {
    padding: 0 12px;
  }
`;

const MainTable = styled.table`
  max-width: 900px;
  margin: 0 auto;
  border: 1px solid ${(props) => props.theme.Colors.PlaceholderBorder};
  border-collapse: separate; /* ⬅ important */
  border-spacing: 0 8px; /* ⬅ vertical row gap */
`;


const RequestsHeader = styled.th`
  color: ${(props) => props.theme.Colors.Blackwhite};
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  border-bottom: 1px solid ${(props) => props.theme.Colors.Blackwhite};
  text-align: ${(props) => (props.center ? "center" : "left")};
  height: 56px; 
  font-size: 14px;
  padding: 0 20px; 
  font-weight: 600;
  min-width: ${({ divwidth }) => {
    if (divwidth === "Event Name") return "200px";
    else if (divwidth === "Organizing Team") return "300px";
    else if (divwidth === "Request Date") return "180px";
    else if (divwidth === "Booking Date") return "180px";
    else if (divwidth === "Time Slot") return "180px";
    else if (divwidth === "Status") return "120px";
    else if (divwidth === "Report Link") return "180px";
  }};
`;

const RequestsData = styled.td`
  padding: 0 20px; 
  color: ${(props) => props.theme.Colors.HeaderText};
  font-family: ${(props) => props.theme.Fonts.Quicksand};
  height: 56px; 
  font-size: 14px;
  font-weight: 400;
  overflow: hidden;
  text-overflow: ellipsis;
  text-align: ${(props) => (props.center ? "center" : "left")};
  max-width: 320px;
`;


const LinkTag = styled.a`
  /* color: ${(props) => props.theme.Colors.HeaderText}; */
  color: #4198ff;
  font-size: 14px;
  padding: 8px 16px;
  /* border: 1px solid ${(props) => props.theme.Colors.HeaderText}; */
  border: 1px solid #4198ff;
  cursor: pointer;
  border-radius: 5px;

  &.hidden {
    display: none;
  }
`;

const Delete = styled.a`
  cursor: pointer;
  & box-icon {
    height: 19.2px;
    fill: ${(props) => props.theme.Colors.LabelText};
  }

  &.delete box-icon {
    fill: #ff5d61;
  }
`;

const StatusText = styled.span`
  color: ${({ status }) =>
    status.toLowerCase() === "approved"
      ? "#00C013"
      : status.toLowerCase() === 'rejected'
      ? "#FE5D5D"
      : "orange"};
`;

const TableRow = styled.tr`
  cursor: pointer;
  transition: background-color 0.2s ease;

  &:hover {
    background-color: ${(props) => props.theme.Colors.LoadBg};
  }
`;



const RequestsTable = ({
  requests = [],
  isAdmin = true
}) => {
  const navigate = useNavigate();

  const handleRowClick = async (id) => {
    try {
      const res = await getRequestById(id);
      const requestData = res.data.data;
      
      // If admin (faculty), go to approval page
      // If team, go to details page
      if (isAdmin) {
        const path = `/permission/requests/admin/${id}`
        navigate(path, {state: {requestData}})
      } else {
        // For teams - show permission details with approval flow
        const path = `/permission/details/${id}`
        navigate(path, {state: {requestData}})
      }
    } catch(error) {
      toast.error(error.response?.data?.message || 'Failed to fetch details')
    }
  }
  return(
    <Wrapper>
        <MainTable>
            <tbody>
                <tr>
                    <RequestsHeader divwidth="Event Name" pad>
                        Event Name
                    </RequestsHeader>
                    {isAdmin && (<RequestsHeader divwidth="Organizing Team">Organizing Team</RequestsHeader>)}
                    <RequestsHeader divwidth="Request Date">Date</RequestsHeader>
                    {isAdmin && (<RequestsHeader divwidth="Booking Date">Booking Date</RequestsHeader>)}
                    <RequestsHeader divwidth="Time Slot" center>Time Slot</RequestsHeader>
                    {!isAdmin && (<RequestsHeader divwidth="Current Stage">Current Stage</RequestsHeader>)}
                    <RequestsHeader divwidth="Status">Status</RequestsHeader>
                    {!isAdmin && (<RequestsHeader divwidth="Remarks">Remarks</RequestsHeader>)}
                    {isAdmin && (<RequestsHeader divwidth="Report Link" center>Action</RequestsHeader>)}
                </tr>
                {requests.map((req, index) => (
                    <TableRow key={req._id} onClick={() => handleRowClick(req._id)}>
                    <RequestsData pad>{req.eventName}</RequestsData>
                    {isAdmin && (<RequestsData>{req.organizingTeam}</RequestsData>)}
                    <RequestsData>{req.requestDate}</RequestsData>
                    {isAdmin && (<RequestsData>{req.bookingDate}</RequestsData>)}
                    <RequestsData center>{req.timeSlot}</RequestsData>
                    {!isAdmin && (<RequestsData>{req.currentStage || '-'}</RequestsData>)}
                    <RequestsData>
                        <StatusText status={req.status}>{req.status}</StatusText>
                    </RequestsData>
                    {!isAdmin && (
                      <RequestsData style={{maxWidth: '200px', fontSize: '12px'}}>
                        {req.remarks || '-'}
                      </RequestsData>
                    )}
                    {isAdmin && (<RequestsData center>
                      <LinkTag>View</LinkTag>
                    </RequestsData>)}

                    </TableRow>
                ))}
            </tbody>
        </MainTable>
    </Wrapper>
  )
}

export default RequestsTable;