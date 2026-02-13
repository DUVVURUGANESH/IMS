import React, { useState, useEffect } from 'react';
import { Container, Form, Button, Card, Row, Col } from 'react-bootstrap';
import { validateRequired, validatePositiveNumber, validateDate } from '../../utils/validators';
import { formatDateForInput } from '../../utils/formatters';
import inventoryService from '../../services/inventoryService';
import stockService from '../../services/stockService';
import { toast } from 'react-toastify';

const StockReceived = () => {
  const [items, setItems] = useState([]);
  const [formData, setFormData] = useState({
    supplierName: '', companyName: '', billNumber: '', itemId: '',
    quantitySupplied: '', suppliedDate: formatDateForInput(new Date()), remarks: ''
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadItems();
  }, []);

  const loadItems = async () => {
    try {
      const data = await inventoryService.getAllItems();
      setItems(data);
    } catch (error) {
      toast.error('Failed to load items');
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const validate = () => {
    const newErrors = {};
    ['supplierName', 'companyName', 'billNumber', 'itemId'].forEach(field => {
      const error = validateRequired(formData[field], field);
      if (error) newErrors[field] = error;
    });
    const qtyError = validatePositiveNumber(formData.quantitySupplied, 'Quantity');
    if (qtyError) newErrors.quantitySupplied = qtyError;
    const dateError = validateDate(formData.suppliedDate, 'Supplied Date');
    if (dateError) newErrors.suppliedDate = dateError;
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      await stockService.addStockReceived(formData);
      toast.success('Stock received recorded successfully');
      setFormData({
        supplierName: '', companyName: '', billNumber: '', itemId: '',
        quantitySupplied: '', suppliedDate: formatDateForInput(new Date()), remarks: ''
      });
    } catch (error) {
      toast.error('Failed to record stock');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container className="py-4">
      <h2 className="mb-4">Enter Stock Received</h2>
      <Card>
        <Card.Body>
          <Form onSubmit={handleSubmit}>
            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Supplier Name *</Form.Label>
                  <Form.Control name="supplierName" value={formData.supplierName} onChange={handleChange} isInvalid={!!errors.supplierName} />
                  <Form.Control.Feedback type="invalid">{errors.supplierName}</Form.Control.Feedback>
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Company Name *</Form.Label>
                  <Form.Control name="companyName" value={formData.companyName} onChange={handleChange} isInvalid={!!errors.companyName} />
                  <Form.Control.Feedback type="invalid">{errors.companyName}</Form.Control.Feedback>
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Label>Bill Number *</Form.Label>
                <Form.Control name="billNumber" value={formData.billNumber} onChange={handleChange} isInvalid={!!errors.billNumber} />
                <Form.Control.Feedback type="invalid">{errors.billNumber}</Form.Control.Feedback>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Item *</Form.Label>
                  <Form.Select name="itemId" value={formData.itemId} onChange={handleChange} isInvalid={!!errors.itemId}>
                    <option value="">Select Item</option>
                    {items.map(item => <option key={item.id} value={item.id}>{item.itemName} - {item.itemCode}</option>)}
                  </Form.Select>
                  <Form.Control.Feedback type="invalid">{errors.itemId}</Form.Control.Feedback>
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Quantity Supplied *</Form.Label>
                  <Form.Control type="number" name="quantitySupplied" value={formData.quantitySupplied} onChange={handleChange} isInvalid={!!errors.quantitySupplied} />
                  <Form.Control.Feedback type="invalid">{errors.quantitySupplied}</Form.Control.Feedback>
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Supplied Date *</Form.Label>
                  <Form.Control type="date" name="suppliedDate" value={formData.suppliedDate} onChange={handleChange} isInvalid={!!errors.suppliedDate} />
                  <Form.Control.Feedback type="invalid">{errors.suppliedDate}</Form.Control.Feedback>
                </Form.Group>
              </Col>
              <Col md={12}>
                <Form.Group className="mb-3">
                  <Form.Label>Remarks</Form.Label>
                  <Form.Control as="textarea" rows={3} name="remarks" value={formData.remarks} onChange={handleChange} placeholder="Low quality / damaged etc." />
                </Form.Group>
              </Col>
            </Row>
            <Button type="submit" disabled={loading}>{loading ? 'Saving...' : 'Save Stock Received'}</Button>
          </Form>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default StockReceived;
