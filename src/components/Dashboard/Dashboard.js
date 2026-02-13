import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import { FiPackage, FiAlertTriangle, FiTrendingUp, FiUsers } from 'react-icons/fi';
import analyticsService from '../../services/analyticsService';
import LoadingSpinner from '../Common/LoadingSpinner';
import { formatNumber } from '../../utils/formatters';

const Dashboard = () => {
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalItems: 0,
    lowStockItems: 0,
    totalIssues: 0,
    pendingReturns: 0,
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const data = await analyticsService.getOverview();
      setStats(data);
    } catch (error) {
      console.error('Error loading dashboard:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingSpinner />;

  const cards = [
    { title: 'Total Items', value: stats.totalItems, icon: FiPackage, color: 'primary' },
    { title: 'Low Stock Items', value: stats.lowStockItems, icon: FiAlertTriangle, color: 'warning' },
    { title: 'Total Issues', value: stats.totalIssues, icon: FiTrendingUp, color: 'success' },
    { title: 'Pending Returns', value: stats.pendingReturns, icon: FiUsers, color: 'danger' },
  ];

  return (
    <Container className="py-4">
      <h2 className="mb-4">Dashboard</h2>
      <Row>
        {cards.map((card, idx) => (
          <Col key={idx} md={6} lg={3} className="mb-4">
            <Card className={`border-${card.color} shadow-sm`}>
              <Card.Body>
                <div className="d-flex justify-content-between align-items-center">
                  <div>
                    <p className="text-muted mb-1">{card.title}</p>
                    <h3 className="mb-0">{formatNumber(card.value)}</h3>
                  </div>
                  <card.icon size={40} className={`text-${card.color}`} />
                </div>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default Dashboard;
