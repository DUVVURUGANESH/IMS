import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Table, Button } from 'react-bootstrap';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, LineElement, PointElement, Title, Tooltip, Legend, ArcElement } from 'chart.js';
import { Bar, Line, Doughnut } from 'react-chartjs-2';
import { FiDownload } from 'react-icons/fi';
import analyticsService from '../../services/analyticsService';
import { exportToCSV, formatNumber } from '../../utils/formatters';
import { CHART_COLORS } from '../../utils/constants';
import LoadingSpinner from '../Common/LoadingSpinner';

ChartJS.register(CategoryScale, LinearScale, BarElement, LineElement, PointElement, Title, Tooltip, Legend, ArcElement);

const Analytics = () => {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState(null);

  useEffect(() => {
    loadAnalytics();
  }, []);

  const loadAnalytics = async () => {
    try {
      const analyticsData = await analyticsService.getOverview();
      const lowStock = await analyticsService.getLowStockItems();
      const mostIssued = await analyticsService.getMostIssuedItems();
      const monthlyData = await analyticsService.getMonthlyStockData();
      const userCategory = await analyticsService.getUserCategoryUsage();
      const reorder = await analyticsService.getReorderRecommendations();
      setData({ overview: analyticsData, lowStock, mostIssued, monthlyData, userCategory, reorder });
    } catch (error) {
      console.error('Failed to load analytics', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingSpinner />;

  const monthlyChartData = {
    labels: data?.monthlyData?.map(d => d.month) || [],
    datasets: [{
      label: 'Stock Received',
      data: data?.monthlyData?.map(d => d.stockReceived) || [],
      backgroundColor: CHART_COLORS.primary,
    }]
  };

  const mostIssuedChartData = {
    labels: data?.mostIssued?.map(d => d.itemName) || [],
    datasets: [{
      label: 'Times Issued',
      data: data?.mostIssued?.map(d => d.issueCount) || [],
      backgroundColor: CHART_COLORS.success,
    }]
  };

  const userCategoryData = {
    labels: ['Students', 'Faculty'],
    datasets: [{
      data: [data?.userCategory?.students || 0, data?.userCategory?.faculty || 0],
      backgroundColor: [CHART_COLORS.info, CHART_COLORS.warning],
    }]
  };

  const handleExportLowStock = () => {
    exportToCSV(data.lowStock, 'low_stock_items');
  };

  const handleExportReorder = () => {
    exportToCSV(data.reorder, 'reorder_recommendations');
  };

  return (
    <Container className="py-4">
      <h2 className="mb-4">Analytics Dashboard</h2>
      
      <Row className="mb-4">
        <Col md={6} lg={3}>
          <Card className="text-center p-3">
            <h6 className="text-muted">Total Items</h6>
            <h3>{formatNumber(data?.overview?.totalItems)}</h3>
          </Card>
        </Col>
        <Col md={6} lg={3}>
          <Card className="text-center p-3">
            <h6 className="text-muted">Low Stock Items</h6>
            <h3 className="text-warning">{formatNumber(data?.overview?.lowStockItems)}</h3>
          </Card>
        </Col>
        <Col md={6} lg={3}>
          <Card className="text-center p-3">
            <h6 className="text-muted">Total Issues</h6>
            <h3 className="text-success">{formatNumber(data?.overview?.totalIssues)}</h3>
          </Card>
        </Col>
        <Col md={6} lg={3}>
          <Card className="text-center p-3">
            <h6 className="text-muted">Pending Returns</h6>
            <h3 className="text-danger">{formatNumber(data?.overview?.pendingReturns)}</h3>
          </Card>
        </Col>
      </Row>

      <Row className="mb-4">
        <Col lg={8}>
          <Card>
            <Card.Header>Monthly Stock Received</Card.Header>
            <Card.Body>
              <Line data={monthlyChartData} options={{ responsive: true, maintainAspectRatio: true }} />
            </Card.Body>
          </Card>
        </Col>
        <Col lg={4}>
          <Card>
            <Card.Header>User Category Usage</Card.Header>
            <Card.Body>
              <Doughnut data={userCategoryData} />
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row className="mb-4">
        <Col lg={12}>
          <Card>
            <Card.Header>Most Issued Items</Card.Header>
            <Card.Body>
              <Bar data={mostIssuedChartData} options={{ responsive: true, maintainAspectRatio: true }} />
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row className="mb-4">
        <Col lg={6}>
          <Card>
            <Card.Header className="d-flex justify-content-between align-items-center">
              <span>Low Stock Items</span>
              <Button size="sm" onClick={handleExportLowStock}><FiDownload /> Export CSV</Button>
            </Card.Header>
            <Card.Body>
              <Table striped bordered hover responsive>
                <thead>
                  <tr>
                    <th>Item</th>
                    <th>Current</th>
                    <th>Threshold</th>
                  </tr>
                </thead>
                <tbody>
                  {data?.lowStock?.map(item => (
                    <tr key={item.id}>
                      <td>{item.itemName}</td>
                      <td>{item.quantity}</td>
                      <td>{item.minThreshold}</td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </Card.Body>
          </Card>
        </Col>
        <Col lg={6}>
          <Card>
            <Card.Header className="d-flex justify-content-between align-items-center">
              <span>Reorder Recommendations</span>
              <Button size="sm" onClick={handleExportReorder}><FiDownload /> Export CSV</Button>
            </Card.Header>
            <Card.Body>
              <Table striped bordered hover responsive>
                <thead>
                  <tr>
                    <th>Item</th>
                    <th>Current</th>
                    <th>Suggested Order</th>
                  </tr>
                </thead>
                <tbody>
                  {data?.reorder?.map(item => (
                    <tr key={item.id}>
                      <td>{item.itemName}</td>
                      <td>{item.quantity}</td>
                      <td className="text-danger">{item.suggestedOrder}</td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Analytics;
