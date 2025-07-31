import React from 'react';
import { Modal, Button } from 'react-bootstrap';

const SavedDorksModal = ({ show, handleClose, savedDorks, onLoadSavedDork, onDeleteSavedDork, onExportSavedDorks, onImportSavedDorks }) => {
  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const importedDorks = JSON.parse(e.target.result);
          if (Array.isArray(importedDorks)) {
            onImportSavedDorks(importedDorks);
          } else {
            alert("Invalid JSON format. Please select a file containing an array of dorks.");
          }
        } catch (error) {
          alert("Error parsing JSON file. Please ensure it's a valid JSON.");
          console.error("Error parsing imported dorks:", error);
        }
      };
      reader.readAsText(file);
    }
  };

  return (
    <Modal show={show} onHide={handleClose} size="lg">
      <Modal.Header closeButton>
        <Modal.Title>Saved Dorks</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        {savedDorks.length === 0 ? (
          <p>No saved dorks yet.</p>
        ) : (
          <ul className="list-group">
            {savedDorks.map((item, idx) => (
              <li key={idx} className="list-group-item d-flex justify-content-between align-items-center">
                <code>{item.dork}</code>
                <div>
                  <button
                    className="btn btn-info btn-sm mr-2"
                    onClick={() => onLoadSavedDork(item.dork)}
                  >
                    Load
                  </button>
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => onDeleteSavedDork(idx)}
                  >
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </Modal.Body>
      <Modal.Footer>
        <input
          type="file"
          accept=".json"
          onChange={handleFileChange}
          style={{ display: 'none' }}
          id="importFile"
        />
        <label htmlFor="importFile" className="btn btn-primary me-2">
          Import Dorks
        </label>
        <Button variant="success" onClick={onExportSavedDorks} className="me-2">
          Export Dorks
        </Button>
        <Button variant="secondary" onClick={handleClose}>
          Close
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default SavedDorksModal;