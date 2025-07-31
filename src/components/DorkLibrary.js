import React from 'react';
import { Accordion, Button } from 'react-bootstrap';

const DorkLibrary = ({ onSelectDork }) => {
  const predefinedDorks = {
    'General': [
      { label: 'Find PDF files', dorks: [{ type: 'filetype:', value: 'pdf' }] },
      { label: 'Find Excel files', dorks: [{ type: 'filetype:', value: 'xls | xlsx' }] },
      { label: 'Find specific text in URL', dorks: [{ type: 'inurl:', value: 'admin' }] },
      { label: 'Find specific text in title', dorks: [{ type: 'intitle:', value: 'index of' }] },
      { label: 'Find specific text in text', dorks: [{ type: 'intext:', value: 'confidential' }] },
      { label: 'Find specific site', dorks: [{ type: 'site:', value: 'example.com' }] },
      { label: 'Find cached pages', dorks: [{ type: 'cache:', value: 'example.com' }] },
      { label: 'Find related sites', dorks: [{ type: 'related:', value: 'example.com' }] },
    ],
    'Advisories and Vulnerabilities': [
      { label: 'CVEs in text', dorks: [{ type: 'intext:', value: 'CVE-' }] },
      { label: 'Exploits in title', dorks: [{ type: 'intitle:', value: 'exploit' }] },
      { label: 'Security advisories (PDF)', dorks: [{ type: 'filetype:', value: 'pdf' }, { type: 'intext:', value: 'advisory' }] },
      { label: 'Vulnerability reports', dorks: [{ type: 'intext:', value: 'vulnerability report' }] },
      { label: 'Bug bounty programs', dorks: [{ type: 'intext:', value: 'bug bounty program' }] },
    ],
    'Error Messages': [
      { label: 'SQL errors', dorks: [{ type: 'intext:', value: 'SQL syntax error | mysql_fetch_array' }] },
      { label: 'PHP errors', dorks: [{ type: 'intext:', value: 'PHP Warning | PHP Error | Fatal error' }] },
      { label: 'ASP errors', dorks: [{ type: 'intext:', value: 'ASP error | Microsoft JET Database Engine error' }] },
      { label: 'Java errors', dorks: [{ type: 'intext:', value: 'java.lang.NullPointerException | stack trace' }] },
      { label: 'Index of / errors', dorks: [{ type: 'intitle:', value: 'index of /' }] },
    ],
    'Files Containing Juicy Info': [
      { label: 'Database files', dorks: [{ type: 'filetype:', value: 'sql | db | mdb' }] },
      { label: 'Configuration files', dorks: [{ type: 'filetype:', value: 'config | cfg | conf | ini | env' }] },
      { label: 'Backup files', dorks: [{ type: 'filetype:', value: 'bak | old | temp | zip | rar | 7z' }] },
      { label: 'Log files', dorks: [{ type: 'filetype:', value: 'log' }] },
      { label: 'JSON/XML files', dorks: [{ type: 'filetype:', value: 'json | xml' }] },
      { label: 'API keys', dorks: [{ type: 'intext:', value: 'api_key | client_secret' }] },
      { label: 'Credentials', dorks: [{ type: 'intext:', value: 'username | password | credentials' }] },
    ],
    'Files Containing Passwords': [
      { label: 'Password files (txt)', dorks: [{ type: 'filetype:', value: 'txt' }, { type: 'intext:', value: 'password' }] },
      { label: 'Password files (xls)', dorks: [{ type: 'filetype:', value: 'xls | xlsx' }, { type: 'intext:', value: 'password' }] },
      { label: 'Password files (doc)', dorks: [{ type: 'filetype:', value: 'doc | docx' }, { type: 'intext:', value: 'password' }] },
      { label: 'Password in logs', dorks: [{ type: 'filetype:', value: 'log' }, { type: 'intext:', value: 'password' }] },
      { label: 'Default passwords', dorks: [{ type: 'intext:', value: 'default password' }] },
    ],
    'Files Containing Usernames': [
      { label: 'Username files (txt)', dorks: [{ type: 'filetype:', value: 'txt' }, { type: 'intext:', value: 'username' }] },
      { label: 'Username files (csv)', dorks: [{ type: 'filetype:', value: 'csv' }, { type: 'intext:', value: 'username' }] },
      { label: 'User lists', dorks: [{ type: 'intext:', value: 'userlist | users.txt' }] },
    ],
    'Footholds': [
      { label: 'Admin login pages', dorks: [{ type: 'inurl:', value: 'admin | login | panel' }] },
      { label: 'phpMyAdmin', dorks: [{ type: 'inurl:', value: 'phpmyadmin' }] },
      { label: 'cPanel', dorks: [{ type: 'inurl:', value: 'cpanel' }] },
      { label: 'WordPress admin', dorks: [{ type: 'inurl:', value: 'wp-admin' }] },
      { label: 'Test pages', dorks: [{ type: 'inurl:', value: 'test | debug' }] },
    ],
    'Network or Vulnerability Data': [
      { label: 'Network diagrams', dorks: [{ type: 'filetype:', value: 'pdf | doc | xls' }, { type: 'intext:', value: 'network diagram' }] },
      { label: 'IP addresses', dorks: [{ type: 'intext:', value: 'ip address | subnet' }] },
      { label: 'Vulnerability scans', dorks: [{ type: 'intext:', value: 'vulnerability scan report' }] },
      { label: 'Port scans', dorks: [{ type: 'intext:', value: 'port scan results' }] },
    ],
    'Pages Containing Login Portals': [
      { label: 'Login pages', dorks: [{ type: 'inurl:', value: 'login | signin | user_login' }] },
      { label: 'Admin panels', dorks: [{ type: 'inurl:', value: 'admin | dashboard | controlpanel' }] },
      { label: 'Webmail logins', dorks: [{ type: 'inurl:', value: 'webmail | roundcube | horde' }] },
    ],
    'Sensitive Directories': [
      { label: 'Index of admin', dorks: [{ type: 'intitle:', value: 'index of /admin' }] },
      { label: 'Index of backup', dorks: [{ type: 'intitle:', value: 'index of /backup' }] },
      { label: 'Index of private', dorks: [{ type: 'intitle:', value: 'index of /private' }] },
      { label: 'Index of logs', dorks: [{ type: 'intitle:', value: 'index of /logs' }] },
      { label: 'Index of uploads', dorks: [{ type: 'intitle:', value: 'index of /uploads' }] },
    ],
    'Sensitive Online Shopping Info': [
      { label: 'Checkout pages', dorks: [{ type: 'inurl:', value: 'checkout | payment' }] },
      { label: 'Credit card info', dorks: [{ type: 'intext:', value: 'credit card number | CVV' }] },
      { label: 'Order details', dorks: [{ type: 'intext:', value: 'order id | transaction id' }] },
      { label: 'Customer data', dorks: [{ type: 'intext:', value: 'customer name | shipping address' }] },
    ],
    'Various Online Devices': [
      { label: 'Webcams', dorks: [{ type: 'intitle:', value: 'webcam | ip camera' }] },
      { label: 'DVRs', dorks: [{ type: 'intitle:', value: 'DVR | network video recorder' }] },
      { label: 'Routers', dorks: [{ type: 'intitle:', value: 'router setup | router login' }] },
      { label: 'Printers', dorks: [{ type: 'intitle:', value: 'printer status | printer configuration' }] },
      { label: 'IoT devices', dorks: [{ type: 'intitle:', value: 'IoT device | smart home' }] },
    ],
    'Vulnerable Files': [
      { label: 'SQL dump files', dorks: [{ type: 'filetype:', value: 'sql' }, { type: 'intext:', value: 'dump | backup' }] },
      { label: 'Config files with passwords', dorks: [{ type: 'filetype:', value: 'config | conf' }, { type: 'intext:', value: 'password' }] },
      { label: 'Sensitive log files', dorks: [{ type: 'filetype:', value: 'log' }, { type: 'intext:', value: 'error | debug | sensitive' }] },
      { label: 'Backup files (common extensions)', dorks: [{ type: 'filetype:', value: 'bak | old | temp | zip | rar | 7z' }] },
    ],
    'Vulnerable Servers': [
      { label: 'Apache versions', dorks: [{ type: 'intitle:', value: 'Apache/2.4.x | Apache/2.2.x' }] },
      { label: 'Nginx versions', dorks: [{ type: 'intitle:', value: 'nginx/1.x.x' }] },
      { label: 'IIS versions', dorks: [{ type: 'intitle:', value: 'IIS/x.x' }] },
      { label: 'Tomcat versions', dorks: [{ type: 'intitle:', value: 'Apache Tomcat/x.x' }] },
      { label: 'Vulnerable server keywords', dorks: [{ type: 'intext:', value: 'vulnerable server | outdated server' }] },
    ],
    'Web Server Detection': [
      { label: 'Apache detection', dorks: [{ type: 'intitle:', value: 'Apache' }] },
      { label: 'Nginx detection', dorks: [{ type: 'intitle:', value: 'nginx' }] },
      { label: 'IIS detection', dorks: [{ type: 'intitle:', value: 'IIS' }] },
      { label: 'Tomcat detection', dorks: [{ type: 'intitle:', value: 'Tomcat' }] },
      { label: 'LiteSpeed detection', dorks: [{ type: 'intitle:', value: 'LiteSpeed' }] },
      { label: 'Cherokee detection', dorks: [{ type: 'intitle:', value: 'Cherokee' }] },
    ],
  };

  return (
    <div className="mt-5">
      <h2>Dork Library</h2>
      <p className="lead">Select from a collection of pre-defined dorks.</p>
      <hr />
      <Accordion defaultActiveKey="0">
        {Object.entries(predefinedDorks).map(([category, dorks], index) => (
          <Accordion.Item eventKey={String(index)} key={index}>
            <Accordion.Header>{category}</Accordion.Header>
            <Accordion.Body>
              <ul className="list-group">
                {dorks.map((dork, dorkIndex) => (
                  <li key={dorkIndex} className="list-group-item d-flex justify-content-between align-items-center">
                    {dork.label}
                    <Button
                      variant="success"
                      size="sm"
                      onClick={() => onSelectDork(dork.dorks)}
                    >
                      Add to Builder
                    </Button>
                  </li>
                ))}
              </ul>
            </Accordion.Body>
          </Accordion.Item>
        ))}
      </Accordion>
    </div>
  );
};

export default DorkLibrary;