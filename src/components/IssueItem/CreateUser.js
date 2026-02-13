import React, { useState } from 'react';
import { Form, Button, Row, Col, Alert } from 'react-bootstrap';
import { USER_TYPES, BRANCHES, GENDER_OPTIONS } from '../../utils/constants';
import { validateRequired, validateMobile } from '../../utils/validators';
import userService from '../../services/userService';
import { toast } from 'react-toastify';

const CreateUser = ({ idNumber, onSuccess }) => {
  const [formData, setFormData] = useState({
    name: '', idNumber: idNumber || '', userType: '', branch: '', mobile: '', gender: ''
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const validate = () => {
    const newErrors = {};
    ['name', 'idNumber', 'userType', 'branch', 'gender'].forEach(field => {
      const error = validateRequired(formData[field], field);
      if (error) newErrors[field] = error;
    });
    const mobileError = validateMobile(formData.mobile);
    if (mobileError) newErrors.mobile = mobileError;
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      const newUser = await userService.createUser(formData);
      toast.success('User created successfully');
      onSuccess(newUser);
    } catch (error) {
      toast.error('Failed to create user');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mt-4">
      <Alert variant="info">Create New User Profile</Alert>
      <Form onSubmit={handleSubmit}>
        <Row>
          <Col md={6}>
            <Form.Group className="mb-3">
              <Form.Label>Name *</Form.Label>
              <Form.Control name="name" value={formData.name} onChange={handleChange} isInvalid={!!errors.name} />
              <Form.Control.Feedback type="invalid">{errors.name}</Form.Control.Feedback>
            </Form.Group>
          </Col>
          <Col md={6}>
            <Form.Group className="mb-3">
              <Form.Label>ID Number *</Form.Label>
              <Form.Control name="idNumber" value={formData.idNumber} onChange={handleChange} isInvalid={!!errors.idNumber} />
              <Form.Control.Feedback type="invalid">{errors.idNumber}</Form.Control.Feedback>
            </Form.Group>
          </Col>
          <Col md={6}>
            <Form.Group className="mb-3">
              <Form.Label>User Type *</Form.Label>
              <Form.Select name="userType" value={formData.userType} onChange={handleChange} isInvalid={!!errors.userType}>
                <option value="">Select Type</option>
                {Object.values(USER_TYPES).map(type => <option key={type} value={type}>{type}</option>)}
              </Form.Select>
              <Form.Control.Feedback type="invalid">{errors.userType}</Form.Control.Feedback>
            </Form.Group>
          </Col>
          <Col md={6}>
            <Form.Group className="mb-3">
              <Form.Label>Branch *</Form.Label>
              <Form.Select name="branch" value={formData.branch} onChange={handleChange} isInvalid={!!errors.branch}>
                <option value="">Select Branch</option>
                {BRANCHES.map(branch => <option key={branch} value={branch}>{branch}</option>)}
              </Form.Select>
              <Form.Control.Feedback type="invalid">{errors.branch}</Form.Control.Feedback>
            </Form.Group>
          </Col>
          <Col md={6}>
            <Form.Group className="mb-3">
              <Form.Label>Mobile Number *</Form.Label>
              <Form.Control name="mobile" value={formData.mobile} onChange={handleChange} isInvalid={!!errors.mobile} maxLength={10} />
              <Form.Control.Feedback type="invalid">{errors.mobile}</Form.Control.Feedback>
            </Form.Group>
          </Col>
          <Col md={6}>
            <Form.Group className="mb-3">
              <Form.Label>Gender *</Form.Label>
              <Form.Select name="gender" value={formData.gender} onChange={handleChange} isInvalid={!!errors.gender}>
                <option value="">Select Gender</option>
                {GENDER_OPTIONS.map(gender => <option key={gender} value={gender}>{gender}</option>)}
              </Form.Select>
              <Form.Control.Feedback type="invalid">{errors.gender}</Form.Control.Feedback>
            </Form.Group>
          </Col>
        </Row>
        <Button type="submit" disabled={loading}>{loading ? 'Creating...' : 'Create User'}</Button>
      </Form>
    </div>
  );
};

export default CreateUser;
