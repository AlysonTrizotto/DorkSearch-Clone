
import React from 'react';
import { Modal, Button } from 'react-bootstrap';

const SearchHistoryModal = ({ show, handleClose, searchHistory, onReRunSearch, onClearHistory }) => {
  return (
    <Modal show={show} onHide={handleClose} size="lg">
      <Modal.Header closeButton>
        <Modal.Title>Search History</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        {searchHistory.length === 0 ? (
          <p>No search history yet.</p>
        ) : (
          <ul className="list-group">
            {searchHistory.map((item, idx) => (
              <li key={idx} className="list-group-item d-flex justify-content-between align-items-center">
                <code>{item.dork}</code>
                <div>
                  <button
                    className="btn btn-info btn-sm mr-2"
                    onClick={() => onReRunSearch(item.dork)}
                  >
                    Re-run
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </Modal.Body>
      <Modal.Footer>
        {searchHistory.length > 0 && (
          <Button variant="danger" onClick={onClearHistory}>
            Clear History
          </Button>
        )}
        <Button variant="secondary" onClick={handleClose}>
          Close
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default SearchHistoryModal;
