import React, { useState, useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Navbar, Nav, Container, Toast, ToastContainer } from 'react-bootstrap';
import Header from './components/Header';
import DorkBuilder from './components/DorkBuilder';
import DorkLibrary from './components/DorkLibrary';
import Footer from './components/Footer';
import SearchHistoryModal from './components/SearchHistoryModal';
import SavedDorksModal from './components/SavedDorksModal';
import HelpOperatorsModal from './components/HelpOperatorsModal';
import './App.css';

function App() {
  const [currentDorks, setCurrentDorks] = useState([{ type: 'site:', value: '' }]);
  const [targetUrl, setTargetUrl] = useState('');
  const [searchHistory, setSearchHistory] = useState(() => {
    try {
      const storedHistory = localStorage.getItem('dorkSearchHistory');
      return storedHistory ? JSON.parse(storedHistory) : [];
    } catch (error) {
      console.error("Error parsing search history from localStorage", error);
      return [];
    }
  });
  const [savedDorks, setSavedDorks] = useState(() => {
    try {
      const storedSavedDorks = localStorage.getItem('dorkSavedDorks');
      return storedSavedDorks ? JSON.parse(storedSavedDorks) : [];
    } catch (error) {
      console.error("Error parsing saved dorks from localStorage", error);
      return [];
    }
  });
  const [showHistoryModal, setShowHistoryModal] = useState(false);
  const [showSavedDorksModal, setShowSavedDorksModal] = useState(false);
  const [showHelpModal, setShowHelpModal] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [toastVariant, setToastVariant] = useState('success');

  const showToastNotification = (message, variant = 'success') => {
    setToastMessage(message);
    setToastVariant(variant);
    setShowToast(true);
  };

  useEffect(() => {
    localStorage.setItem('dorkSearchHistory', JSON.stringify(searchHistory));
  }, [searchHistory]);

  useEffect(() => {
    localStorage.setItem('dorkSavedDorks', JSON.stringify(savedDorks));
  }, [savedDorks]);

  const dorkOptions = [
    { label: 'site:', value: 'site:' },
    { label: 'inurl:', value: 'inurl:' },
    { label: 'intitle:', value: 'intitle:' },
    { label: 'filetype:', value: 'filetype:' },
    { label: 'intext:', value: 'intext:' },
    { label: 'link:', value: 'link:' },
    { label: 'cache:', value: 'cache:' },
    { label: 'related:', value: 'related:' },
    { label: 'info:', value: 'info:' },
    { label: 'allintext:', value: 'allintext:' },
    { label: 'allintitle:', value: 'allintitle:' },
    { label: 'allinurl:', value: 'allinurl:' },
    { label: 'define:', value: 'define:' },
    { label: 'ext:', value: 'ext:' },
    { label: 'inanchor:', value: 'inanchor:' },
    { label: 'inposttitle:', value: 'inposttitle:' },
    { label: 'inpostauthor:', value: 'inpostauthor:' },
    { label: 'loc:', value: 'loc:' },
    { label: 'location:', value: 'location:' },
    { label: 'movie:', value: 'movie:' },
    { label: 'weather:', value: 'weather:' },
    { label: 'map:', value: 'map:' },
    { label: 'book:', value: 'book:' },
    { label: 'stocks:', value: 'stocks:' },
    { label: 'source:', value: 'source:' },
    { label: 'id:', value: 'id:' },
    { label: 'related:', value: 'related:' },
    { label: 'AROUND(X)', value: 'AROUND(X)' },
    { label: 'OR', value: 'OR' },
    { label: 'AND', value: 'AND' },
    { label: '-', value: '-' },
    { label: '"', value: '"' },
    { label: '*', value: '*' },
    { label: '..', value: '..' },
    { label: 'numrange:', value: 'numrange:' },
    { label: 'daterange:', value: 'daterange:' },
    { label: 'author:', value: 'author:' },
    { label: 'group:', value: 'group:' },
    { label: 'insubject:', value: 'insubject:' },
    { label: 'msgid:', value: 'msgid:' },
    { label: '+ ', value: '+ ' },
    { label: '- ', value: '- ' },
    { label: '" "', value: '" "' },
    { label: '. ', value: '. ' },
    { label: '* ', value: '* ' },
    { label: '| ', value: '| ' },
    { label: 'filetype:pdf', value: 'filetype:pdf' },
    { label: 'filetype:doc', value: 'filetype:doc' },
    { label: 'filetype:docx', value: 'filetype:docx' },
    { label: 'filetype:csv', value: 'filetype:csv' },
    { label: 'filetype:xls', value: 'filetype:xls' },
    { label: 'filetype:xlsx', value: 'filetype:xlsx' },
    { label: 'filetype:txt', value: 'filetype:txt' },
    { label: 'filetype:rtf', value: 'filetype:rtf' },
    { label: 'filetype:odt', value: 'filetype:odt' },
    { label: 'filetype:ppt', value: 'filetype:ppt' },
    { label: 'filetype:pptx', value: 'filetype:pptx' },
    { label: 'filetype:pptm', value: 'filetype:pptm' },
    { label: 'filetype:xml', value: 'filetype:xml' },
    { label: 'filetype:klm', value: 'filetype:klm' },
    { label: 'filetype:php', value: 'filetype:php' },
    { label: 'filetype:sql', value: 'filetype:sql' },
    { label: 'filetype:sqlite', value: 'filetype:sqlite' },
    { label: 'filetype:pdb', value: 'filetype:pdb' },
    { label: 'filetype:idb', value: 'filetype:idb' },
    { label: 'filetype:cdb', value: 'filetype:cdb' },
    { label: 'filetype:sis', value: 'filetype:sis' },
    { label: 'filetype:odb', value: 'filetype:odb' },
    { label: 'filetype:env', value: 'filetype:env' },
    { label: 'filetype:cfg', value: 'filetype:cfg' },
    { label: 'filetype:conf', value: 'filetype:conf' },
    { label: 'filetype:config', value: 'filetype:config' },
    { label: 'filetype:cfm', value: 'filetype:cfm' },
    { label: 'filetype:log', value: 'filetype:log' },
    { label: 'filetype:inf', value: 'filetype:inf' },
  ];

  const commonScenarios = {
    '': 'Select a scenario',
    'advisories_vulnerabilities': [
      { type: 'intext:', value: 'advisory' },
      { type: 'intext:', value: 'vulnerability' },
      { type: 'filetype:', value: 'pdf' },
      { type: 'OR', value: 'exploit' },
      { type: 'inurl:', value: 'security' },
      { type: 'intitle:', value: 'CVE' },
    ],
    'error_messages': [
      { type: 'intext:', value: 'error' },
      { type: 'intext:', value: 'warning' },
      { type: 'intext:', value: 'fatal error' },
      { type: 'intext:', value: 'syntax error' },
      { type: 'intext:', value: 'exception' },
      { type: 'intext:', value: 'stack trace' },
      { type: 'filetype:', value: 'log' },
    ],
    'files_containing_juicy_info': [
      { type: 'filetype:', value: 'sql | db | config | env | bak | old | zip | rar | 7z | json | xml | yml | yaml | ini | conf | txt | csv' },
      { type: 'intext:', value: 'password' },
      { type: 'intext:', value: 'username' },
      { type: 'intext:', value: 'api_key' },
      { type: 'intext:', value: 'secret' },
      { type: 'intext:', value: 'private_key' },
      { type: 'intext:', value: 'credentials' },
    ],
    'files_containing_passwords': [
      { type: 'filetype:', value: 'log | txt | csv | xls | xlsx | doc | docx | pdf | bak | old' },
      { type: 'intext:', value: 'password' },
      { type: 'inurl:', value: 'password.txt' },
      { type: 'intitle:', value: 'password list' },
      { type: 'intext:', value: 'passwords.txt' },
      { type: 'intext:', value: 'passwd' },
      { type: 'intext:', value: 'pwd' },
    ],
    'files_containing_usernames': [
      { type: 'filetype:', value: 'txt | csv | xls | xlsx | doc | docx | pdf | bak | old' },
      { type: 'intext:', value: 'username' },
      { type: 'intext:', value: 'userlist' },
      { type: 'intext:', value: 'users.txt' },
      { type: 'intext:', value: 'user_list' },
    ],
    'footholds': [
      { type: 'inurl:', value: 'login' },
      { type: 'inurl:', value: 'admin' },
      { type: 'inurl:', value: 'panel' },
      { type: 'intitle:', value: 'dashboard' },
      { type: 'inurl:', value: 'wp-admin' },
      { type: 'inurl:', value: 'phpmyadmin' },
      { type: 'inurl:', value: 'cpanel' },
    ],
    'network_vulnerability_data': [
      { type: 'intext:', value: 'network config' },
      { type: 'intext:', value: 'vulnerability report' },
      { type: 'filetype:', value: 'pdf' },
      { type: 'filetype:', value: 'csv' },
      { type: 'intext:', value: 'network diagram' },
      { type: 'intext:', value: 'ip address' },
      { type: 'intext:', value: 'subnet' },
    ],
    'pages_containing_login_portals': [
      { type: 'inurl:', value: 'login' },
      { type: 'inurl:', value: 'admin' },
      { type: 'intitle:', value: 'login' },
      { type: 'intitle:', value: 'admin panel' },
      { type: 'inurl:', value: 'signin' },
      { type: 'inurl:', value: 'user_login' },
    ],
    'sensitive_directories': [
      { type: 'intitle:', value: 'index of /admin' },
      { type: 'intitle:', value: 'index of /backup' },
      { type: 'intitle:', value: 'index of /config' },
      { type: 'intitle:', value: 'index of /private' },
      { type: 'intitle:', value: 'index of /uploads' },
      { type: 'intitle:', value: 'index of /logs' },
    ],
    'sensitive_online_shopping_info': [
      { type: 'inurl:', value: 'checkout' },
      { type: 'intext:', value: 'credit card' },
      { type: 'intext:', value: 'payment info' },
      { type: 'filetype:', value: 'log' },
      { type: 'intext:', value: 'card number' },
      { type: 'intext:', value: 'CVV' },
      { type: 'intext:', value: 'transaction id' },
    ],
    'various_online_devices': [
      { type: 'intitle:', value: 'webcam' },
      { type: 'intitle:', value: 'DVR' },
      { type: 'intitle:', value: 'router' },
      { type: 'intitle:', value: 'printer' },
      { type: 'intitle:', value: 'IP camera' },
      { type: 'intitle:', value: 'network device' },
    ],
    'vulnerable_files': [
      { type: 'filetype:', value: 'bak | old | temp | zip | rar | 7z | sql | db | config | env' },
      { type: 'intext:', value: 'vulnerable' },
      { type: 'intext:', value: 'exploit' },
      { type: 'intext:', value: 'debug' },
      { type: 'intext:', value: 'test' },
    ],
    'vulnerable_servers': [
      { type: 'intitle:', value: 'Apache/2.4.x' },
      { type: 'intitle:', value: 'nginx/1.x.x' },
      { type: 'intitle:', value: 'IIS/x.x' },
      { type: 'intext:', value: 'vulnerable server' },
      { type: 'intitle:', value: 'Tomcat' },
      { type: 'intitle:', value: 'JBoss' },
      { type: 'intitle:', value: 'WebLogic' },
    ],
    'web_server_detection': [
      { type: 'intitle:', value: 'Apache' },
      { type: 'intitle:', value: 'nginx' },
      { type: 'intitle:', value: 'IIS' },
      { type: 'intitle:', value: 'Tomcat' },
      { type: 'intitle:', value: 'LiteSpeed' },
      { type: 'intitle:', value: 'Cherokee' },
    ],
    'open_ports': [
      { type: 'inurl:', value: 'port' },
      { type: 'intitle:', value: 'index of /' },
      { type: 'intext:', value: 'open port' },
      { type: 'filetype:', value: 'log' },
      { type: 'intext:', value: 'listening on port' },
      { type: 'intext:', value: 'port scan' },
    ],
    'vulnerabilities': [
      { type: 'inurl:', value: 'vulnerability' },
      { type: 'intitle:', value: 'exploit' },
      { type: 'intext:', value: 'CVE-' },
      { type: 'filetype:', value: 'pdf' },
      { type: 'OR', value: 'bug bounty' },
      { type: 'intext:', value: 'security flaw' },
      { type: 'intext:', value: 'patch' },
    ],
    'sql_injection': [
      { type: 'inurl:', value: 'php?id=' },
      { type: 'intext:', value: 'You have an error in your SQL syntax' },
      { type: 'filetype:', value: 'sql' },
      { type: 'intext:', value: 'mysql_fetch_array' },
      { type: 'intext:', value: 'union select' },
      { type: 'intext:', value: 'sql error' },
    ],
    'exposed_files': [
      { type: 'intitle:', value: 'index of /admin' },
      { type: 'filetype:', value: 'env' },
      { type: 'filetype:', value: 'bak' },
      { type: 'filetype:', value: 'log' },
      { type: 'filetype:', value: 'conf' },
      { type: 'filetype:', value: 'git' },
      { type: 'filetype:', value: 'svn' },
    ],
  };

  const dorkOperatorExplanations = {
    'site:': 'Restricts your search to a specific website or domain. Example: site:example.com',
    'inurl:': 'Finds pages with a specific word in the URL. Example: inurl:admin',
    'intitle:': 'Finds pages with a specific word in the title. Example: intitle:index of',
    'filetype:': 'Searches for specific file types. Example: filetype:pdf',
    'intext:': 'Searches for a specific word or phrase within the text of a page. Example: intext:password',
    'link:': 'Finds pages that link to a specific URL. Example: link:example.com',
    'cache:': 'Shows the cached version of a page. Example: cache:example.com',
    'related:': 'Finds websites that are similar to a given URL. Example: related:example.com',
    'info:': 'Displays information about a specific URL. Example: info:example.com',
    'allintext:': 'Searches for all the specified words within the text of a page. Example: allintext:admin panel login',
    'allintitle:': 'Searches for all the specified words within the title of a page. Example: allintitle:index of /backup',
    'allinurl:': 'Searches for all the specified words within the URL. Example: allinurl:view user profile',
    'define:': 'Provides the definition of a word or phrase. Example: define:dork',
    'ext:': 'Similar to filetype:, searches for specific file extensions. Example: ext:log',
    'inanchor:': 'Searches for text in the anchor text of links. Example: inanchor:download',
    'inposttitle:': 'Searches for text in the title of blog posts. Example: inposttitle:vulnerability report',
    'inpostauthor:': 'Searches for text in the author of blog posts. Example: inpostauthor:admin',
    'loc:': 'Searches for results from a specific location. Example: loc:new york',
    'location:': 'Similar to loc:, searches for results from a specific location. Example: location:london',
    'movie:': 'Searches for information about movies. Example: movie:inception',
    'weather:': 'Gets weather information for a location. Example: weather:london',
    'map:': 'Searches for maps of a location. Example: map:paris',
    'book:': 'Searches for books. Example: book:harry potter',
    'stocks:': 'Gets stock information. Example: stocks:GOOG',
    'source:': 'Searches for news from a specific source. Example: source:nytimes',
    'id:': 'Searches for specific document IDs. (Less common in general dorking)',
    'AROUND(X)': 'Finds pages where two words or phrases are within X words of each other. Example: password AROUND(5) admin',
    'OR': 'Combines search terms, finding pages that contain either one or the other. Example: password OR passwd',
    'AND': 'Combines search terms, finding pages that contain both. (Usually implied by spaces, but explicit AND can be used). Example: admin AND login',
    '-': 'Excludes a word or phrase from the search results. Example: vulnerable -patch',
    '"': 'Searches for an exact phrase. Example: "index of /admin"',
    '*': 'Wildcard, matches any word. Example: index of /*.bak',
    '..': 'Searches for a range of numbers. Example: 2000..2020',
  };

  const handleSearch = (fullDork) => {
    if (fullDork) {
      const searchUrl = `https://www.google.com/search?q=${encodeURIComponent(fullDork)}`;
      window.open(searchUrl, '_blank');
      setSearchHistory(prevHistory => {
        const newHistory = [{ dork: fullDork, timestamp: new Date().toISOString() }, ...prevHistory];
        return newHistory.slice(0, 10); // Keep only the last 10 searches
      });
    }
  };

  const formatDorkArrayToString = (dorksArray, url) => {
    let finalDorks = [...dorksArray];
    if (url) {
      const siteDork = { type: 'site:', value: url };
      const existingSiteDorkIndex = finalDorks.findIndex(d => d.type === 'site:');
      if (existingSiteDorkIndex > -1) {
        finalDorks[existingSiteDorkIndex] = siteDork;
      } else {
        finalDorks.unshift(siteDork);
      }
    }

    return finalDorks
      .map((d) => {
        if (['OR', 'AND', '-', '*', '..'].includes(d.type.trim())) {
          return `${d.type.trim()} ${d.value}`.trim();
        } else if (d.type.trim() === '"') {
          return `"${d.value}"`;
        } else if (d.type.trim() === '+ ') {
          return `+${d.value}`;
        } else if (d.type.trim() === '- ') {
          return `-${d.value}`;
        } else if (d.type.trim() === '. ') {
          return `.${d.value}`;
        } else if (d.type.trim() === '| ') {
          return `|${d.value}`;
        } else if (d.type.trim() === '" "') {
          return `"${d.value}"`;
        } 
        return `${d.type}${d.value}`;
      })
      .filter((d) => d.trim() !== '')
      .join(' ');
  };

  const handleSaveDork = () => {
    const fullDork = formatDorkArrayToString(currentDorks, targetUrl);
    if (fullDork && !savedDorks.some(sd => sd.dork === fullDork)) {
      setSavedDorks(prevSavedDorks => [...prevSavedDorks, { dork: fullDork, timestamp: new Date().toISOString() }]);
      showToastNotification("Dork saved successfully!", "success");
    } else if (fullDork) {
      showToastNotification("Dork already exists in saved dorks.", "warning");
    } else {
      showToastNotification("Cannot save empty dork.", "danger");
    }
  };

  const handleReRunSearch = (dorkToRun) => {
    const searchUrl = `https://www.google.com/search?q=${encodeURIComponent(dorkToRun)}`;
    window.open(searchUrl, '_blank');
  };

  const handleClearHistory = () => {
    setSearchHistory([]);
  };

  const parseDorkString = (dorkString) => {
    const parsedDorks = [];
    const regex = /(site:|inurl:|intitle:|filetype:|intext:|link:|cache:|related:|info:|allintext:|allintitle:|allinurl:|define:|ext:|inanchor:|inposttitle:|inpostauthor:|loc:|location:|movie:|weather:|map:|book:|stocks:|source:|id:|AROUND\(\d+\)|OR|AND|-|"|\*|\.\.)("[^"]*"|[^\\s]+)/g;
    let match;
    let lastIndex = 0;

    while ((match = regex.exec(dorkString)) !== null) {
      const operator = match[1];
      let value = match[2];

      if (['OR', 'AND', '-', '"', '*', '..'].includes(operator.trim())) {
        parsedDorks.push({ type: operator.trim(), value: '' });
        if (value && value.startsWith('"') && value.endsWith('"')) {
          value = value.substring(1, value.length - 1);
        }
        if (value) {
          parsedDorks.push({ type: '', value: value });
        }
      } else {
        if (value && value.startsWith('"') && value.endsWith('"')) {
          value = value.substring(1, value.length - 1);
        }
        parsedDorks.push({ type: operator, value: value });
      }
      lastIndex = regex.lastIndex;
    }

    const remainingText = dorkString.substring(lastIndex).trim();
    if (remainingText) {
      const parts = remainingText.match(/"[^"]*"|\S+/g);
      if (parts) {
        parts.forEach(part => {
          let value = part;
          if (value.startsWith('"') && value.endsWith('"')) {
            value = value.substring(1, value.length - 1);
          }
          parsedDorks.push({ type: '', value: value });
        });
      }
    }

    return parsedDorks;
  };

  const handleLoadSavedDork = (dorkToLoad) => {
    const parsedDorks = parseDorkString(dorkToLoad);
    setCurrentDorks(parsedDorks.length > 0 ? parsedDorks : [{ type: 'site:', value: '' }]);
    setShowSavedDorksModal(false);
  };

  const handleDeleteSavedDork = (index) => {
    setSavedDorks(prevSavedDorks => prevSavedDorks.filter((_, i) => i !== index));
  };

  const handleExportSavedDorks = () => {
    if (savedDorks.length === 0) {
      showToastNotification("No dorks to export.", "warning");
      return;
    }
    const filename = 'saved_dorks.json';
    const jsonStr = JSON.stringify(savedDorks, null, 2);
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const href = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = href;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(href);
    showToastNotification("Dorks exported successfully!", "success");
  };

  const handleImportSavedDorks = (importedDorks) => {
    setSavedDorks(prevSavedDorks => {
      const newSavedDorks = [...prevSavedDorks];
      let importedCount = 0;
      importedDorks.forEach(dork => {
        if (!newSavedDorks.some(sd => sd.dork === dork.dork)) {
          newSavedDorks.push(dork);
          importedCount++;
        }
      });
      if (importedCount > 0) {
        showToastNotification(`${importedCount} dork(s) imported successfully!`, "success");
      } else {
        showToastNotification("No new dorks to import or invalid format.", "warning");
      }
      return newSavedDorks;
    });
  };

  const handleSelectDorkFromLibrary = (selectedDorks) => {
    setCurrentDorks(selectedDorks);
  };

  const handleShowHistoryModal = () => setShowHistoryModal(true);
  const handleCloseHistoryModal = () => setShowHistoryModal(false);

  const handleShowSavedDorksModal = () => setShowSavedDorksModal(true);
  const handleCloseSavedDorksModal = () => setShowSavedDorksModal(false);

  const handleShowHelpModal = () => setShowHelpModal(true);
  const handleCloseHelpModal = () => setShowHelpModal(false);

  return (
    <div className="App">
      <Header />
      <Navbar bg="dark" variant="dark" expand="lg">
        <Container>
          <Navbar.Brand href="#home">Dork Tools</Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="me-auto">
              <Nav.Link onClick={handleShowHistoryModal}>Search History</Nav.Link>
              <Nav.Link onClick={handleShowSavedDorksModal}>Saved Dorks</Nav.Link>
              <Nav.Link onClick={handleShowHelpModal}>Help (Operators)</Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      <div className="container mt-4">
        <DorkBuilder
          dorks={currentDorks}
          setDorks={setCurrentDorks}
          onSearch={handleSearch}
          onSaveDork={() => handleSaveDork()}
          onShowHelpModal={handleShowHelpModal}
          dorkOptions={dorkOptions}
          commonScenarios={commonScenarios}
          targetUrl={targetUrl}
          setTargetUrl={setTargetUrl}
          onFormatDorkString={formatDorkArrayToString}
        />
        <DorkLibrary onSelectDork={handleSelectDorkFromLibrary} />
      </div>
      <Footer />

      <SearchHistoryModal
        show={showHistoryModal}
        handleClose={handleCloseHistoryModal}
        searchHistory={searchHistory}
        onReRunSearch={handleReRunSearch}
        onClearHistory={handleClearHistory}
      />

      <SavedDorksModal
        show={showSavedDorksModal}
        handleClose={handleCloseSavedDorksModal}
        savedDorks={savedDorks}
        onLoadSavedDork={handleLoadSavedDork}
        onDeleteSavedDork={handleDeleteSavedDork}
        onExportSavedDorks={handleExportSavedDorks}
        onImportSavedDorks={handleImportSavedDorks}
      />

      <HelpOperatorsModal
        show={showHelpModal}
        handleClose={handleCloseHelpModal}
        dorkOperatorExplanations={dorkOperatorExplanations}
      />

      <ToastContainer position="bottom-end" className="p-3">
        <Toast onClose={() => setShowToast(false)} show={showToast} delay={3000} autohide bg={toastVariant}>
          <Toast.Header>
            <strong className="me-auto">Notification</strong>
          </Toast.Header>
          <Toast.Body className={toastVariant === 'danger' ? 'text-white' : ''}>
            {toastMessage}
          </Toast.Body>
        </Toast>
      </ToastContainer>
    </div>
  );
}

export default App;
