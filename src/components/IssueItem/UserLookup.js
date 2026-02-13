import React, { useState } from 'react';
import { Form, Button, Table, Badge, Alert } from 'react-bootstrap';
import { FiSearch } from 'react-icons/fi';
import userService from '../../services/userService';
import stockService from '../../services/stockService';
import CreateUser from './CreateUser';
import IssueForm from './IssueForm';
import { formatDate } from '../../utils/formatters';

const UserLookup = () => {
  const [idNumber, setIdNumber] = useState('');
  const [user, setUser] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [notFound, setNotFound] = useState(false);
  const [showCreateUser, setShowCreateUser] = useState(false);
  const [showIssueForm, setShowIssueForm] = useState(false);

  const handleSearch = async () => {
    if (!idNumber) return;
    setLoading(true);
    setNotFound(false);
    try {
      const userData = await userService.getUserByIdNumber(idNumber);
      setUser(userData);
      const userHistory = await stockService.getUserHistory(idNumber);
      setHistory(userHistory);
      setShowIssueForm(true);
    } catch (error) {
      if (error.response?.status === 404) {
        setNotFound(true);
        setShowCreateUser(true);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <Form.Group className="mb-3">
        <Form.Label>Enter ID Number</Form.Label>
        <div className="d-flex gap-2">
          <Form.Control value={idNumber} onChange={(e) => setIdNumber(e.target.value)} placeholder="Enter student/faculty ID" />
          <Button onClick={handleSearch} disabled={loading}>
            <FiSearch /> {loading ? 'Searching...' : 'Search'}
          </Button>
        </div>
      </Form.Group>

      {notFound && <Alert variant="warning">User not found. Please create a new user profile.</Alert>}
      
      {showCreateUser && notFound && <CreateUser idNumber={idNumber} onSuccess={(newUser) => {
        setUser(newUser);
        setShowCreateUser(false);
        setNotFound(false);
        setShowIssueForm(true);
      }} />}

      {user && !notFound && (
        <div>
          <h5 className="mt-4">User Details</h5>
          <Table bordered>
            <tbody>
              <tr><td><strong>Name:</strong></td><td>{user.name}</td></tr>
              <tr><td><strong>ID:</strong></td><td>{user.idNumber}</td></tr>
              <tr><td><strong>Type:</strong></td><td>{user.userType}</td></tr>
              <tr><td><strong>Branch:</strong></td><td>{user.branch}</td></tr>
              <tr><td><strong>Mobile:</strong></td><td>{user.mobile}</td></tr>
              <tr><td><strong>Gender:</strong></td><td>{user.gender}</td></tr>
            </tbody>
          </Table>

          {history.length > 0 && (
            <>
              <h5 className="mt-4">Issue History</h5>
              <Table striped bordered hover responsive>
                <thead>
                  <tr>
                    <th>Item</th>
                    <th>Quantity</th>
                    <th>Issue Date</th>
                    <th>Expected Return</th>
                    <th>Status</th>
                    <th>Return Date</th>
                  </tr>
                </thead>
                <tbody>
                  {history.map(h => (
                    <tr key={h.id}>
                      <td>{h.itemName}</td>
                      <td>{h.quantity}</td>
                      <td>{formatDate(h.issueDate)}</td>
                      <td>{formatDate(h.expectedReturnDate)}</td>
                      <td><Badge bg={h.returned ? 'success' : 'warning'}>{h.returned ? 'Returned' : 'Pending'}</Badge></td>
                      <td>{h.returnDate ? formatDate(h.returnDate) : '-'}</td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </>
          )}

          {showIssueForm && <IssueForm user={user} onSuccess={() => handleSearch()} />}
        </div>
      )}
    </div>
  );
};

export default UserLookup;
