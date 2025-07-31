
import React from 'react';
import { Modal, Button } from 'react-bootstrap';

const HelpOperatorsModal = ({ show, handleClose, dorkOperatorExplanations }) => {
  return (
    <Modal show={show} onHide={handleClose} size="lg">
      <Modal.Header closeButton>
        <Modal.Title>Google Dork Operators Explained</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <table className="table table-bordered">
          <thead>
            <tr>
              <th>Operator</th>
              <th>Explanation</th>
            </tr>
          </thead>
          <tbody>
            {Object.entries(dorkOperatorExplanations).map(([operator, explanation]) => (
              <tr key={operator}>
                <td><code>{operator}</code></td>
                <td>{explanation}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={handleClose}>
          Close
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default HelpOperatorsModal;
