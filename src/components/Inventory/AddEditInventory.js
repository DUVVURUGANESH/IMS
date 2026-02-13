import React, { useState, useEffect } from 'react';
import { Modal, Form, Button } from 'react-bootstrap';
import { CATEGORIES } from '../../utils/constants';
import { validateRequired, validatePositiveNumber } from '../../utils/validators';
import inventoryService from '../../services/inventoryService';
import { toast } from 'react-toastify';

const AddEditInventory = ({ show, onHide, item, onSuccess }) => {
  const [formData, setFormData] = useState({
    itemName: '', itemCode: '', category: '', quantity: '', minThreshold: ''
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (item) {
      setFormData(item);
    }
  }, [item]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const validate = () => {
    const newErrors = {};
    ['itemName', 'itemCode', 'category'].forEach(field => {
      const error = validateRequired(formData[field], field);
      if (error) newErrors[field] = error;
    });
    ['quantity', 'minThreshold'].forEach(field => {
      const error = validatePositiveNumber(formData[field], field);
      if (error) newErrors[field] = error;
    });
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      if (item) {
        await inventoryService.updateItem(item.id, formData);
        toast.success('Item updated successfully');
      } else {
        await inventoryService.createItem(formData);
        toast.success('Item added successfully');
      }
      onSuccess();
      onHide();
    } catch (error) {
      toast.error('Operation failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal show={show} onHide={onHide} centered>
      <Modal.Header closeButton>
        <Modal.Title>{item ? 'Edit' : 'Add'} Inventory Item</Modal.Title>
      </Modal.Header>
      <Form onSubmit={handleSubmit}>
        <Modal.Body>
          <Form.Group className="mb-3">
            <Form.Label>Item Name *</Form.Label>
            <Form.Control name="itemName" value={formData.itemName} onChange={handleChange} isInvalid={!!errors.itemName} />
            <Form.Control.Feedback type="invalid">{errors.itemName}</Form.Control.Feedback>
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Item Code *</Form.Label>
            <Form.Control name="itemCode" value={formData.itemCode} onChange={handleChange} isInvalid={!!errors.itemCode} />
            <Form.Control.Feedback type="invalid">{errors.itemCode}</Form.Control.Feedback>
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Category *</Form.Label>
            <Form.Select name="category" value={formData.category} onChange={handleChange} isInvalid={!!errors.category}>
              <option value="">Select Category</option>
              {CATEGORIES.map(cat => <option key={cat} value={cat}>{cat}</option>)}
            </Form.Select>
            <Form.Control.Feedback type="invalid">{errors.category}</Form.Control.Feedback>
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Quantity *</Form.Label>
            <Form.Control type="number" name="quantity" value={formData.quantity} onChange={handleChange} isInvalid={!!errors.quantity} />
            <Form.Control.Feedback type="invalid">{errors.quantity}</Form.Control.Feedback>
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Minimum Threshold *</Form.Label>
            <Form.Control type="number" name="minThreshold" value={formData.minThreshold} onChange={handleChange} isInvalid={!!errors.minThreshold} />
            <Form.Control.Feedback type="invalid">{errors.minThreshold}</Form.Control.Feedback>
          </Form.Group>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={onHide}>Cancel</Button>
          <Button variant="primary" type="submit" disabled={loading}>
            {loading ? 'Saving...' : 'Save'}
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
};

export default AddEditInventory;
