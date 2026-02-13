import React, { useState, useEffect } from 'react';
import { Table, Button, Badge } from 'react-bootstrap';
import stockService from '../../services/stockService';
import { formatDate } from '../../utils/formatters';
import { toast } from 'react-toastify';
import LoadingSpinner from '../Common/LoadingSpinner';

const ReturnItem = () => {
  const [pendingReturns, setPendingReturns] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadPendingReturns();
  }, []);

  const loadPendingReturns = async () => {
    try {
      const data = await stockService.getPendingReturns();
      setPendingReturns(data);
    } catch (error) {
      toast.error('Failed to load pending returns');
    } finally {
      setLoading(false);
    }
  };

  const handleReturn = async (issueId) => {
    try {
      await stockService.returnItem(issueId, { returnDate: new Date().toISOString() });
      toast.success('Item returned successfully');
      loadPendingReturns();
    } catch (error) {
      toast.error('Failed to mark as returned');
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div>
      <h5 className="mb-3">Pending Returns</h5>
      {pendingReturns.length === 0 ? (
        <p className="text-muted">No pending returns</p>
      ) : (
        <Table striped bordered hover responsive>
          <thead>
            <tr>
              <th>User</th>
              <th>ID Number</th>
              <th>Item</th>
              <th>Quantity</th>
              <th>Issue Date</th>
              <th>Expected Return</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {pendingReturns.map(issue => (
              <tr key={issue.id}>
                <td>{issue.userName}</td>
                <td>{issue.userIdNumber}</td>
                <td>{issue.itemName}</td>
                <td>{issue.quantity}</td>
                <td>{formatDate(issue.issueDate)}</td>
                <td>{formatDate(issue.expectedReturnDate)}</td>
                <td>
                  <Button size="sm" onClick={() => handleReturn(issue.id)}>
                    Mark as Returned
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}
    </div>
  );
};

export default ReturnItem;
