import React, { useState } from 'react';
import { Container, Card, Tabs, Tab } from 'react-bootstrap';
import UserLookup from './UserLookup';
import ReturnItem from './ReturnItem';

const IssueItem = () => {
  const [key, setKey] = useState('issue');

  return (
    <Container className="py-4">
      <h2 className="mb-4">Issue / Return Items</h2>
      <Card>
        <Card.Body>
          <Tabs activeKey={key} onSelect={(k) => setKey(k)} className="mb-3">
            <Tab eventKey="issue" title="Issue Item">
              <UserLookup />
            </Tab>
            <Tab eventKey="return" title="Return Item">
              <ReturnItem />
            </Tab>
          </Tabs>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default IssueItem;
