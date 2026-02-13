import React, { useState, useEffect } from 'react';
import { Container, Table, Button, Badge, Form, InputGroup } from 'react-bootstrap';
import { FiPlus, FiEdit, FiTrash2, FiSearch } from 'react-icons/fi';
import inventoryService from '../../services/inventoryService';
import { getStockStatus, getStatusBadgeVariant } from '../../utils/formatters';
import LoadingSpinner from '../Common/LoadingSpinner';
import ConfirmModal from '../Common/ConfirmModal';
import AddEditInventory from './AddEditInventory';
import { toast } from 'react-toastify';

const InventoryList = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [itemToDelete, setItemToDelete] = useState(null);

  useEffect(() => {
    loadItems();
  }, []);

  const loadItems = async () => {
    try {
      const data = await inventoryService.getAllItems();
      setItems(data);
    } catch (error) {
      toast.error('Failed to load inventory');
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (item) => {
    setSelectedItem(item);
    setShowModal(true);
  };

  const handleDelete = async () => {
    try {
      await inventoryService.deleteItem(itemToDelete.id);
      toast.success('Item deleted successfully');
      loadItems();
    } catch (error) {
      toast.error('Failed to delete item');
    } finally {
      setShowDeleteModal(false);
      setItemToDelete(null);
    }
  };

  const filteredItems = items.filter(item =>
    item.itemName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.itemCode.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) return <LoadingSpinner />;

  return (
    <Container className="py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Inventory Management</h2>
        <Button onClick={() => { setSelectedItem(null); setShowModal(true); }}>
          <FiPlus /> Add Item
        </Button>
      </div>
      <InputGroup className="mb-4">
        <InputGroup.Text><FiSearch /></InputGroup.Text>
        <Form.Control
          placeholder="Search by name or code..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </InputGroup>
      <Table responsive striped bordered hover>
        <thead>
          <tr>
            <th>Item Code</th>
            <th>Item Name</th>
            <th>Category</th>
            <th>Quantity</th>
            <th>Min Threshold</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredItems.map(item => {
            const status = getStockStatus(item.quantity, item.minThreshold);
            return (
              <tr key={item.id}>
                <td>{item.itemCode}</td>
                <td>{item.itemName}</td>
                <td>{item.category}</td>
                <td>{item.quantity}</td>
                <td>{item.minThreshold}</td>
                <td><Badge bg={getStatusBadgeVariant(status)}>{status}</Badge></td>
                <td>
                  <Button size="sm" variant="outline-primary" className="me-2" onClick={() => handleEdit(item)}>
                    <FiEdit />
                  </Button>
                  <Button size="sm" variant="outline-danger" onClick={() => { setItemToDelete(item); setShowDeleteModal(true); }}>
                    <FiTrash2 />
                  </Button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </Table>
      {showModal && (
        <AddEditInventory
          show={showModal}
          onHide={() => setShowModal(false)}
          item={selectedItem}
          onSuccess={loadItems}
        />
      )}
      <ConfirmModal
        show={showDeleteModal}
        onHide={() => setShowDeleteModal(false)}
        onConfirm={handleDelete}
        title="Delete Item"
        message={`Are you sure you want to delete "${itemToDelete?.itemName}"?`}
      />
    </Container>
  );
};

export default InventoryList;
