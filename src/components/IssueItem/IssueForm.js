import React, { useState, useEffect } from 'react';
import { Form, Button, Row, Col, Alert } from 'react-bootstrap';
import { validateRequired, validatePositiveNumber, validateFutureDate, validateQuantityAgainstStock } from '../../utils/validators';
import { formatDateForInput } from '../../utils/formatters';
import inventoryService from '../../services/inventoryService';
import stockService from '../../services/stockService';
import { toast } from 'react-toastify';

const IssueForm = ({ user, onSuccess }) => {
  const [items, setItems] = useState([]);
  const [formData, setFormData] = useState({
    userId: user.id, itemId: '', quantity: '', issueDate: formatDateForInput(new Date()),
    expectedReturnDate: ''
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);

  useEffect(() => {
    loadItems();
  }, []);

  const loadItems = async () => {
    const data = await inventoryService.getAllItems();
    setItems(data.filter(item => item.quantity > 0));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setErrors(prev => ({ ...prev, [name]: '' }));
    if (name === 'itemId') {
      const item = items.find(i => i.id === parseInt(value));
      setSelectedItem(item);
    }
  };

  const validate = () => {
    const newErrors = {};
    ['itemId', 'expectedReturnDate'].forEach(field => {
      const error = validateRequired(formData[field], field);
      if (error) newErrors[field] = error;
    });
    if (selectedItem) {
      const qtyError = validateQuantityAgainstStock(formData.quantity, selectedItem.quantity, 'Quantity');
      if (qtyError) newErrors.quantity = qtyError;
    }
    const dateError = validateFutureDate(formData.expectedReturnDate, 'Expected Return Date');
    if (dateError) newErrors.expectedReturnDate = dateError;
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      await stockService.issueItem(formData);
      toast.success('Item issued successfully');
      setFormData({
        userId: user.id, itemId: '', quantity: '', issueDate: formatDateForInput(new Date()),
        expectedReturnDate: ''
      });
      onSuccess();
    } catch (error) {
      toast.error('Failed to issue item');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mt-4">
      <Alert variant="success">Issue Item to {user.name}</Alert>
      <Form onSubmit={handleSubmit}>
        <Row>
          <Col md={6}>
            <Form.Group className="mb-3">
              <Form.Label>Item *</Form.Label>
              <Form.Select name="itemId" value={formData.itemId} onChange={handleChange} isInvalid={!!errors.itemId}>
                <option value="">Select Item</option>
                {items.map(item => <option key={item.id} value={item.id}>{item.itemName} (Available: {item.quantity})</option>)}
              </Form.Select>
              <Form.Control.Feedback type="invalid">{errors.itemId}</Form.Control.Feedback>
            </Form.Group>
          </Col>
          <Col md={6}>
            <Form.Group className="mb-3">
              <Form.Label>Quantity *</Form.Label>
              <Form.Control type="number" name="quantity" value={formData.quantity} onChange={handleChange} isInvalid={!!errors.quantity} />
              <Form.Control.Feedback type="invalid">{errors.quantity}</Form.Control.Feedback>
            </Form.Group>
          </Col>
          <Col md={6}>
            <Form.Group className="mb-3">
              <Form.Label>Issue Date</Form.Label>
              <Form.Control type="date" name="issueDate" value={formData.issueDate} onChange={handleChange} disabled />
            </Form.Group>
          </Col>
          <Col md={6}>
            <Form.Group className="mb-3">
              <Form.Label>Expected Return Date *</Form.Label>
              <Form.Control type="date" name="expectedReturnDate" value={formData.expectedReturnDate} onChange={handleChange} isInvalid={!!errors.expectedReturnDate} />
              <Form.Control.Feedback type="invalid">{errors.expectedReturnDate}</Form.Control.Feedback>
            </Form.Group>
          </Col>
        </Row>
        <Button type="submit" disabled={loading}>{loading ? 'Issuing...' : 'Issue Item'}</Button>
      </Form>
    </div>
  );
};

export default IssueForm;
