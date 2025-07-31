import React, { useState, useEffect } from 'react';

const DorkBuilder = ({ dorks, setDorks, onSearch, onSaveDork, onShowHelpModal, dorkOptions, commonScenarios, targetUrl, setTargetUrl, onFormatDorkString, showToastNotification }) => {
  const [liveDorkString, setLiveDorkString] = useState('');

  useEffect(() => {
    setLiveDorkString(onFormatDorkString(dorks, targetUrl));
  }, [dorks, targetUrl, onFormatDorkString]);

  const handleScenarioChange = (event) => {
    const scenarioKey = event.target.value;
    let newDorks = [];
    if (scenarioKey && commonScenarios[scenarioKey]) {
      newDorks = [...commonScenarios[scenarioKey]];
    } else {
      newDorks = [{ type: 'site:', value: '' }];
    }

    if (targetUrl) {
      const siteDork = { type: 'site:', value: targetUrl };
      const existingSiteDorkIndex = newDorks.findIndex(d => d.type === 'site:');
      if (existingSiteDorkIndex > -1) {
        newDorks[existingSiteDorkIndex] = siteDork;
      } else {
        newDorks.unshift(siteDork);
      }
    }
    setDorks(newDorks);
  };

  const handleTargetUrlChange = (event) => {
    setTargetUrl(event.target.value);
    const newUrl = event.target.value;
    setDorks(prevDorks => {
      const existingSiteDorkIndex = prevDorks.findIndex(d => d.type === 'site:');
      if (newUrl) {
        const siteDork = { type: 'site:', value: newUrl };
        if (existingSiteDorkIndex > -1) {
          const updatedDorks = [...prevDorks];
          updatedDorks[existingSiteDorkIndex] = siteDork;
          return updatedDorks;
        } else {
          return [siteDork, ...prevDorks];
        }
      } else {
        if (existingSiteDorkIndex > -1) {
          return prevDorks.filter((_, i) => i !== existingSiteDorkIndex);
        }
        return prevDorks;
      }
    });
  };

  const handleTypeChange = (index, event) => {
    const newDorks = [...dorks];
    newDorks[index].type = event.target.value;
    setDorks(newDorks);
  };

  const handleValueChange = (index, event) => {
    const newDorks = [...dorks];
    newDorks[index].value = event.target.value;
    setDorks(newDorks);
  };

  const handleAddDork = () => {
    setDorks([...dorks, { type: 'site:', value: '' }]);
  };

  const handleRemoveDork = (index) => {
    const newDorks = dorks.filter((_, i) => i !== index);
    setDorks(newDorks);
  };

  const handleSearch = () => {
    const fullDork = onFormatDorkString(dorks, targetUrl);

    if (!fullDork.trim()) {
      alert("Please build a dork before searching.");
      return;
    }

    onSearch(fullDork);
  };

  const handleClearBuilder = () => {
    setDorks([{ type: 'site:', value: '' }]);
    setTargetUrl('');
  };

  const handleCopyDork = () => {
    if (liveDorkString) {
      navigator.clipboard.writeText(liveDorkString)
        .then(() => {
          showToastNotification("Dork copied to clipboard!", "success");
        })
        .catch(err => {
          console.error('Failed to copy dork: ', err);
          showToastNotification("Failed to copy dork.", "danger");
        });
    } else {
      showToastNotification("No dork to copy.", "warning");
    }
  };

  return (
    <div className="jumbotron">
      <button className="btn btn-primary mb-3" type="button" onClick={handleSearch}>
        Search
      </button>

      <div className="form-group mt-3">
        <label htmlFor="targetUrlInput">Target URL/Domain:</label>
        <input
          type="text"
          className="form-control mb-3"
          id="targetUrlInput"
          placeholder="e.g., example.com or sub.example.com"
          value={targetUrl}
          onChange={handleTargetUrlChange}
        />
      </div>

      <div className="form-group mb-3">
        <label htmlFor="scenarioSelect">Choose a common scenario:</label>
        <select
          className="form-control mb-3"
          id="scenarioSelect"
          onChange={handleScenarioChange}
        >
          {Object.entries(commonScenarios).map(([key, value]) => (
            <option key={key} value={key}>
              {typeof value === 'string' ? value : key.replace(/_/g, ' ').toUpperCase()}
            </option>
          ))}
        </select>
      </div>

      <div className="form-group mb-3 p-3 border rounded bg-light">
        <label className="fw-bold">Live Dork Preview:</label>
        <code className="form-control bg-white text-muted">{liveDorkString || 'Start building your dork...'}</code>
      </div>

      <h4 className="mt-4 mb-3">Build Your Dork:</h4>
      {
        dorks.map((dork, index) => (
          <div key={index} className="input-group mb-3 d-flex align-items-center">
            <div className="input-group-prepend d-flex align-items-center">
              <select
                className="form-control"
                value={dork.type}
                onChange={(e) => handleTypeChange(index, e)}
              >
                {dorkOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
            <input
              type="text"
              className="form-control"
              placeholder="Enter your search term..."
              value={dork.value}
              onChange={(e) => handleValueChange(index, e)}
            />
            <div className="input-group-append d-flex align-items-center">
              {dorks.length > 1 && (
                <button
                  className="btn btn-outline-danger btn-sm"
                  type="button"
                  onClick={() => handleRemoveDork(index)}
                >
                  <i class="bi bi-dash-circle"></i>
                </button>
              )}
            </div>
          </div>
        ))
      }
      <div className="d-flex justify-content-start mt-3">
        <button className="btn btn-secondary me-2" onClick={handleAddDork}>
          Add Dork
        </button>
        <button className="btn btn-danger me-2" onClick={handleClearBuilder}>
          Clear
        </button>
        <button className="btn btn-success me-2" type="button" onClick={() => onSaveDork(onFormatDorkString(dorks, targetUrl))}>
          Save Current Dork
        </button>
        <button className="btn btn-info" type="button" onClick={onShowHelpModal}>
          Help (Operators)
        </button>
      </div>
    </div>
  );
};

export default DorkBuilder;