import React, { useState, useEffect, useCallback } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useNavigate, Navigate } from 'react-router-dom';
import { Shield, Trash2, HardDrive, User, CreditCard, BookOpen, Home, LogIn, LogOut, Eye, EyeOff, Zap, CheckCircle, AlertCircle, RefreshCw } from 'lucide-react';

const ZeroTrash = () => {
  const [user, setUser] = useState(null);
  const [disks, setDisks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [wipeProgress, setWipeProgress] = useState({});
  const [status, setStatus] = useState('');
  const [subscription, setSubscription] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);

  // Mock authentication check
  useEffect(() => {
    const checkAuth = async () => {
      // Simulate loading delay
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const token = localStorage.getItem('zerotrash_token');
      if (token) {
        setUser({ name: 'John Doe', email: 'john@example.com' });
        setSubscription({ plan: 'professional', status: 'active' });
      }
      setAuthLoading(false);
    };

    checkAuth();
  }, []);

  const handleLogin = (email, password) => {
    // Mock login - in a real app, you'd validate the password
    if (email && password) {
      localStorage.setItem('zerotrash_token', 'mock_token_123');
      setUser({ name: email.split('@')[0], email });
      setSubscription({ plan: 'professional', status: 'active' });
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('zerotrash_token');
    setUser(null);
    setSubscription(null);
  };

  const fetchDisks = useCallback(async () => {
    if (loading) return;
    
    setLoading(true);
    try {
      // Simulate API call with mock data
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const mockDisks = [
        {
          device: '/dev/sda1',
          name: 'System Drive',
          mountpoint: '/',
          size_human: '500 GB',
          free_human: '250 GB'
        },
        {
          device: '/dev/sdb1',
          name: 'External USB',
          mountpoint: '/media/usb',
          size_human: '1 TB',
          free_human: '800 GB'
        }
      ];
      
      setDisks(mockDisks);
      setStatus('');
    } catch (error) {
      setStatus('Error loading disks. Please check your connection.');
      console.error(error);
    } finally {
      setLoading(false);
    }
  }, [loading]);

  const handleWipe = async (mountpoint) => {
    if (!window.confirm(`⚠ WARNING: This will securely wipe free space on ${mountpoint}. This action cannot be undone. Continue?`)) {
      return;
    }

    setWipeProgress(prev => ({ ...prev, [mountpoint]: 0 }));
    setStatus(`Starting secure wipe for ${mountpoint}...`);

    try {
      // Simulate progress updates
      let progress = 0;
      const progressInterval = setInterval(() => {
        progress += Math.random() * 15;
        if (progress >= 100) {
          progress = 100;
          clearInterval(progressInterval);
          setStatus(`✅ Secure wipe completed for ${mountpoint}`);
          setTimeout(() => {
            setWipeProgress(prev => {
              const updated = { ...prev };
              delete updated[mountpoint];
              return updated;
            });
            setStatus('');
          }, 3000);
        }
        setWipeProgress(prev => ({ ...prev, [mountpoint]: Math.min(progress, 100) }));
      }, 1000);

    } catch (error) {
      setStatus(`❌ Error wiping ${mountpoint}: ${error.message}`);
      setWipeProgress(prev => {
        const updated = { ...prev };
        delete updated[mountpoint];
        return updated;
      });
      console.error(error);
    }
  };

  const ZeroTrashLogo = () => (
    <div className="flex items-center space-x-2">
      <div className="relative">
        <Trash2 className="h-8 w-8 text-green-600" />
        <Shield className="absolute -top-1 -right-1 h-4 w-4 text-blue-600" />
      </div>
      <span className="text-xl font-bold text-gray-800">ZeroTrash</span>
    </div>
  );

  const Navigation = () => {
    const navigate = useNavigate();
    
    return (
      <nav className="bg-white shadow-lg border-b-2 border-green-100">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex justify-between items-center h-16">
            <Link to="/" className="flex items-center">
              <ZeroTrashLogo />
            </Link>
            
            <div className="hidden md:flex space-x-6">
              <Link 
                to="/" 
                className="flex items-center space-x-1 px-3 py-2 rounded-md text-gray-600 hover:bg-green-50 hover:text-green-600 transition-colors"
              >
                <Home className="h-4 w-4" />
                <span>Home</span>
              </Link>
              
              {user && (
                <Link 
                  to="/wipe" 
                  className="flex items-center space-x-1 px-3 py-2 rounded-md text-gray-600 hover:bg-green-50 hover:text-green-600 transition-colors"
                >
                  <HardDrive className="h-4 w-4" />
                  <span>Wipe Data</span>
                </Link>
              )}
              
              <Link 
                to="/pricing" 
                className="flex items-center space-x-1 px-3 py-2 rounded-md text-gray-600 hover:bg-green-50 hover:text-green-600 transition-colors"
              >
                <Zap className="h-4 w-4" />
                <span>Pricing</span>
              </Link>
              
              <Link 
                to="/how-it-works" 
                className="flex items-center space-x-1 px-3 py-2 rounded-md text-gray-600 hover:bg-green-50 hover:text-green-600 transition-colors"
              >
                <BookOpen className="h-4 w-4" />
                <span>How It Works</span>
              </Link>
            </div>

            <div>
              {user ? (
                <div className="flex items-center space-x-4">
                  <Link 
                    to="/profile" 
                    className="flex items-center space-x-2 text-gray-600 hover:text-green-600 transition-colors"
                  >
                    <User className="h-4 w-4" />
                    <span className="hidden sm:block">{user.name}</span>
                  </Link>
                  <button 
                    onClick={() => {
                      handleLogout();
                      navigate('/');
                    }} 
                    className="flex items-center space-x-1 bg-red-100 hover:bg-red-200 px-4 py-2 rounded-md text-red-700 transition-colors"
                  >
                    <LogOut className="h-4 w-4" />
                    <span>Logout</span>
                  </button>
                </div>
              ) : (
                <Link 
                  to="/login" 
                  className="flex items-center space-x-1 bg-green-600 hover:bg-green-700 px-4 py-2 rounded-md text-white transition-colors"
                >
                  <LogIn className="h-4 w-4" />
                  <span>Login</span>
                </Link>
              )}
            </div>
          </div>
        </div>
      </nav>
    );
  };

  const HomePage = () => {
    const navigate = useNavigate();
    
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50">
        {/* Hero Section */}
        <div className="max-w-6xl mx-auto px-4 py-16">
          <div className="text-center mb-16">
            <div className="mb-8">
              <ZeroTrashLogo />
            </div>
            <h1 className="text-5xl font-bold text-gray-800 mb-6">
              Secure. Compliant. Tamper-Proof Data Erasure.
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              NIST SP 800-88 compliant data wiping solution with tamper-proof certificates. 
              Universal wiping engine for HDDs, SSDs, USBs, and encrypted volumes.
            </p>
            <div className="flex justify-center space-x-4">
              {!user ? (
                <>
                  <button 
                    onClick={() => navigate('/login')} 
                    className="bg-green-600 hover:bg-green-700 px-8 py-4 rounded-lg text-white font-semibold text-lg shadow-lg transition-all hover:shadow-xl"
                  >
                    Try Demo
                  </button>
                  <button 
                    onClick={() => navigate('/pricing')} 
                    className="bg-blue-600 hover:bg-blue-700 px-8 py-4 rounded-lg text-white font-semibold text-lg shadow-lg transition-all hover:shadow-xl"
                  >
                    Generate Wipe Certificate
                  </button>
                </>
              ) : (
                <button 
                  onClick={() => navigate('/wipe')} 
                  className="bg-green-600 hover:bg-green-700 px-8 py-4 rounded-lg text-white font-semibold text-lg shadow-lg transition-all hover:shadow-xl"
                >
                  Start Secure Wiping
                </button>
              )}
            </div>
          </div>

          {/* Problem Statement */}
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-4">
                <AlertCircle className="h-6 w-6 text-red-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Security Risk</h3>
              <p className="text-gray-600">Data breaches from improperly wiped devices cost organizations millions and damage reputation.</p>
            </div>
            
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center mb-4">
                <BookOpen className="h-6 w-6 text-yellow-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Compliance Gap</h3>
              <p className="text-gray-600">Organizations struggle to meet NIST, GDPR, and e-waste regulations without proper documentation.</p>
            </div>
            
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                <Trash2 className="h-6 w-6 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">E-Waste Challenge</h3>
              <p className="text-gray-600">Growing e-waste requires secure disposal solutions that encourage recycling and reuse.</p>
            </div>
          </div>

          {/* Features */}
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">ZeroTrash Solution</h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">Cross-platform tool that securely erases data to NIST SP 800-88 standards with verifiable certificates.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <Shield className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Universal Wiping Engine</h3>
              <p className="text-gray-600">Supports HDDs, SSDs, USBs, mobiles, and encrypted volumes with device-specific erasure techniques.</p>
            </div>
            
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                <CheckCircle className="h-6 w-6 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Tamper-Proof Certificates</h3>
              <p className="text-gray-600">JSON & PDF certificates digitally signed with cryptographic verification for audit trails.</p>
            </div>
            
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                <Zap className="h-6 w-6 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">One-Click Interface</h3>
              <p className="text-gray-600">Simple UI for non-technical users with real-time progress tracking and detailed reports.</p>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const HowItWorksPage = () => (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">How ZeroTrash Works</h1>
          <p className="text-xl text-gray-600">Secure data erasure process with verification and certification</p>
        </div>
        
        <div className="space-y-12">
          {[
            {
              step: 1,
              title: "User Action",
              description: "User selects device and initiates wipe process",
              icon: <User className="h-8 w-8 text-blue-600" />,
              color: "blue"
            },
            {
              step: 2,
              title: "Wiping Engine",
              description: "Device-specific erasure techniques (HDD, SSD, USB, encrypted volumes)",
              icon: <HardDrive className="h-8 w-8 text-green-600" />,
              color: "green"
            },
            {
              step: 3,
              title: "Verification",
              description: "Confirms wiping in HPA/DCO, SSD sectors, encrypted volumes",
              icon: <CheckCircle className="h-8 w-8 text-purple-600" />,
              color: "purple"
            },
            {
              step: 4,
              title: "Certificate Generation",
              description: "JSON + PDF signed with private key for tamper-proof verification",
              icon: <Shield className="h-8 w-8 text-red-600" />,
              color: "red"
            },
            {
              step: 5,
              title: "Audit Logs",
              description: "Logs stored securely (future: blockchain-based for immutability)",
              icon: <BookOpen className="h-8 w-8 text-yellow-600" />,
              color: "yellow"
            }
          ].map((item, index) => (
            <div key={index} className="flex items-center space-x-8">
              <div className={`w-16 h-16 bg-${item.color}-100 rounded-full flex items-center justify-center flex-shrink-0`}>
                {item.icon}
              </div>
              <div className="flex-1">
                <div className="flex items-center space-x-4 mb-2">
                  <div className={`w-8 h-8 bg-${item.color}-600 text-white rounded-full flex items-center justify-center font-bold`}>
                    {item.step}
                  </div>
                  <h3 className="text-2xl font-bold text-gray-800">{item.title}</h3>
                </div>
                <p className="text-gray-600 text-lg">{item.description}</p>
              </div>
              {index < 4 && (
                <div className="w-px h-16 bg-gray-300 absolute left-8 mt-16"></div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  

const WipePage = () => {
  // State management
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [disks, setDisks] = useState([]);
  const [selectedDisk, setSelectedDisk] = useState(null);
  const [wipeMethod, setWipeMethod] = useState('SinglePass');
  const [acknowledgeRisks, setAcknowledgeRisks] = useState(false);
  const [statusMessage, setStatusMessage] = useState('Select a disk to begin.');
  const [showWipeOptions, setShowWipeOptions] = useState(false);
  const [showProgress, setShowProgress] = useState(false);
  const [showCertificate, setShowCertificate] = useState(false);
  const [progress, setProgress] = useState({
    progress_percent: 0,
    current_stage: 'Initializing...',
    speed: 'N/A',
    time_remaining: 'Calculating...'
  });
  const [certificate, setCertificate] = useState(null);
  const [methodExplanation, setMethodExplanation] = useState('');
  const [expertSummary, setExpertSummary] = useState('');
  const [vhdPath, setVhdPath] = useState('');
  const [wipeStartTime, setWipeStartTime] = useState(null);

  useEffect(() => {
    // Check for existing auth token
    const token = localStorage.getItem('auth-token');
    if (token) {
      setIsLoggedIn(true);
      refreshDisks();
    }
  }, []);

  const handleLogin = async () => {
    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });
      
      if (response.ok) {
        const data = await response.json();
        localStorage.setItem('auth-token', data.token);
        setIsLoggedIn(true);
        refreshDisks();
      } else {
        alert('Login failed. Check your credentials.');
      }
    } catch (error) {
      alert('Login failed. Network error.');
    }
  };

  const refreshDisks = async () => {
    try {
      setStatusMessage('Refreshing disk list...');
      setShowWipeOptions(false);
      setShowCertificate(false);
      
      const response = await fetch('/api/disks');
      if (response.ok) {
        const diskData = await response.json();
        setDisks(diskData);
        setStatusMessage('Disk list updated.');
      } else {
        setStatusMessage('Failed to load disks.');
      }
    } catch (error) {
      console.error('Failed to fetch disks:', error);
      setStatusMessage('Failed to connect to server. Is the application running?');
    }
  };

  const attachVhd = async () => {
    if (!vhdPath) {
      alert('Please enter a VHD file path.');
      return;
    }

    try {
      const response = await fetch('/api/vhd/attach', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ vhd_path: vhdPath })
      });

      if (response.ok) {
        const result = await response.json();
        alert(result.message);
        refreshDisks();
      } else {
        const error = await response.json();
        alert(`Failed to attach VHD: ${error.message || response.statusText}`);
      }
    } catch (error) {
      console.error('Network error during VHD attachment:', error);
      alert('Network error. Could not connect to the server.');
    }
  };

  const selectDisk = async (disk) => {
    setSelectedDisk(disk);
    setShowWipeOptions(true);
    setShowProgress(false);
    setShowCertificate(false);
    setAcknowledgeRisks(false);
    setStatusMessage(`Disk "${disk.name}" selected. Please choose a wipe method.`);
    
    // Load method explanation
    await loadMethodExplanation(wipeMethod);
  };

  const loadMethodExplanation = async (method) => {
    try {
      setMethodExplanation('Generating explanation...');
      const response = await fetch('/api/gemini/explain-method', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ method })
      });
      
      if (response.ok) {
        const data = await response.json();
        setMethodExplanation(data.explanation);
      } else {
        setMethodExplanation('Failed to load explanation.');
      }
    } catch (error) {
      setMethodExplanation('Failed to load explanation.');
    }
  };

  const handleMethodChange = (method) => {
    setWipeMethod(method);
    if (selectedDisk) {
      loadMethodExplanation(method);
    }
  };

  const startWipe = async () => {
    if (!selectedDisk || !acknowledgeRisks) {
      alert('Please select a disk and acknowledge the risks.');
      return;
    }

    setWipeStartTime(Date.now());
    setShowWipeOptions(false);
    setShowProgress(true);
    setProgress({
      progress_percent: 0,
      current_stage: 'Initiating wipe...',
      speed: 'N/A',
      time_remaining: 'ETA: Calculating...'
    });

    const confirmationToken = 'secure123';

    try {
      const response = await fetch('/api/wipe/start', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          device_id: selectedDisk.id,
          method: wipeMethod,
          confirmation_token: confirmationToken,
          user_acknowledged_risks: true
        })
      });

      if (response.ok) {
        const progressData = await response.json();
        setStatusMessage(`Wipe operation started. Operation ID: ${progressData.operation_id}`);
        pollWipeStatus(progressData.operation_id);
      } else {
        const error = await response.json();
        setStatusMessage(`Failed to start wipe: ${error.message || response.statusText}`);
        setShowProgress(false);
      }
    } catch (error) {
      console.error('Network error during wipe:', error);
      setStatusMessage('Network error. Could not connect to the server.');
      setShowProgress(false);
    }
  };

  const pollWipeStatus = (operationId) => {
    const interval = setInterval(async () => {
      try {
        const response = await fetch(`/api/wipe/status/${operationId}`);
        if (response.ok) {
          const progressData = await response.json();
          updateProgressUI(progressData);
          
          if (progressData.status === 'Completed') {
            clearInterval(interval);
            showCertificateData(operationId);
          } else if (progressData.status === 'Failed' || progressData.status === 'Cancelled') {
            clearInterval(interval);
            setStatusMessage(`Wipe operation ${progressData.status.toLowerCase()}. Error: ${progressData.error || 'N/A'}`);
            setShowProgress(false);
            refreshDisks();
          }
        } else {
          clearInterval(interval);
          setStatusMessage(`Failed to get status for operation ${operationId}.`);
          setShowProgress(false);
          refreshDisks();
        }
      } catch (error) {
        clearInterval(interval);
        console.error('Network error while polling status:', error);
        setStatusMessage('Network error during status check.');
        setShowProgress(false);
        refreshDisks();
      }
    }, 1000);
  };

  const updateProgressUI = (progressData) => {
    const updatedProgress = {
      progress_percent: progressData.progress_percent,
      current_stage: progressData.current_stage,
      speed: 'N/A',
      time_remaining: 'ETA: Calculating...'
    };

    if (progressData.progress_percent > 0 && wipeStartTime) {
      const elapsedSeconds = (Date.now() - wipeStartTime) / 1000;
      if (elapsedSeconds > 0) {
        const rateBps = progressData.bytes_processed / elapsedSeconds;
        const rateMBps = rateBps / (1024 * 1024);
        updatedProgress.speed = `${rateMBps.toFixed(2)} MB/s`;

        if (progressData.estimated_time_remaining !== null) {
          updatedProgress.time_remaining = `ETA: ${formatTime(progressData.estimated_time_remaining)}`;
        }
      }
    }

    setProgress(updatedProgress);
  };

  const showCertificateData = async (operationId) => {
    setShowProgress(false);
    try {
      const response = await fetch(`/api/certificate/${operationId}`);
      if (response.ok) {
        const certData = await response.json();
        setCertificate(certData);
        setStatusMessage('Wipe operation completed. Certificate generated.');
        setShowCertificate(true);

        // Get expert summary
        const summaryPayload = {
          method: certData.method,
          device_size: certData.bytes_processed,
          passes_completed: certData.passes_completed,
          verification_hash: certData.verification_hash
        };
        
        const summaryResponse = await fetch('/api/gemini/expert-summary', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(summaryPayload)
        });
        
        if (summaryResponse.ok) {
          const summaryData = await summaryResponse.json();
          setExpertSummary(summaryData.summary);
        } else {
          setExpertSummary('Failed to generate expert summary.');
        }
      } else {
        setStatusMessage('Wipe completed, but failed to retrieve certificate.');
        refreshDisks();
      }
    } catch (error) {
      console.error('Failed to fetch certificate:', error);
      setStatusMessage('Wipe completed, but network error occurred fetching certificate.');
      refreshDisks();
    }
  };

  const downloadCertificate = () => {
    if (!certificate) return;
    const certJson = JSON.stringify(certificate, null, 2);
    const blob = new Blob([certJson], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'wipe-certificate.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const printCertificate = () => {
    if (!certificate) return;
    const printWindow = window.open('', '', 'height=600,width=800');
    printWindow.document.write(`
      <html>
        <head>
          <title>Wipe Certificate</title>
          <style>
            body { font-family: Arial, sans-serif; margin: 40px; }
            h1 { text-align: center; color: #1e40af; font-size: 24px; margin-bottom: 20px; }
            .certificate-container { border: 2px solid #3b82f6; padding: 30px; border-radius: 8px; }
            .details p { margin: 8px 0; }
            .font-bold { font-weight: 600; }
            .text-green-600 { color: #16a34a; }
          </style>
        </head>
        <body>
          <div class="certificate-container">
            <h1>SecureWipe Eradication Certificate</h1>
            <div class="details">
              <p><span class="font-bold">Operation ID:</span> ${certificate.operation_id}</p>
              <p><span class="font-bold">Device:</span> ${certificate.device}</p>
              <p><span class="font-bold">Method:</span> ${certificate.method}</p>
              <p><span class="font-bold">Status:</span> <span class="text-green-600">${certificate.status}</span></p>
              <p><span class="font-bold">Compliance:</span> ${certificate.compliance_level}</p>
              <p><span class="font-bold">Start Time:</span> ${new Date(certificate.timestamp_start).toLocaleString()}</p>
              <p><span class="font-bold">End Time:</span> ${new Date(certificate.timestamp_end).toLocaleString()}</p>
              <p><span class="font-bold">Bytes Processed:</span> ${formatBytes(certificate.bytes_processed)}</p>
              <p><span class="font-bold">Verification Hash:</span> ${certificate.verification_hash}</p>
            </div>
          </div>
        </body>
      </html>
    `);
    printWindow.document.close();
    printWindow.focus();
    printWindow.print();
  };

  const formatBytes = (bytes) => {
    if (bytes === 0) return '0 B';
    const units = ['B', 'KB', 'MB', 'GB', 'TB', 'PB'];
    const i = parseInt(Math.floor(Math.log(bytes) / Math.log(1024)));
    return (bytes / Math.pow(1024, i)).toFixed(1) + ' ' + units[i];
  };

  const formatTime = (seconds) => {
    if (seconds < 60) return `${Math.round(seconds)} sec`;
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.round(seconds % 60);
    return `${minutes} min ${remainingSeconds} sec`;
  };

  const getWarningLevelColor = (level) => {
    switch (level) {
      case 'Safe': return 'bg-green-500';
      case 'Caution': return 'bg-yellow-500';
      case 'Dangerous': return 'bg-orange-500';
      case 'Forbidden': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-md p-6 space-y-6">
        <h1 className="text-3xl font-bold text-center text-gray-900">zeroTrace</h1>

        <div className="text-center text-sm font-medium text-gray-500">
          {statusMessage}
        </div>

        {/* VHD Attachment Section */}
        <div className="bg-gray-50 p-6 rounded-lg border">
          <h2 className="text-xl font-semibold text-gray-700 mb-4">Attach VHD File</h2>
          <div className="flex space-x-4">
            <input
              type="text"
              placeholder="VHD file path"
              value={vhdPath}
              onChange={(e) => setVhdPath(e.target.value)}
              className="flex-1 px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              onClick={attachVhd}
              className="bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors"
            >
              Attach VHD
            </button>
          </div>
        </div>

        {/* Disk List Section */}
        <div className="bg-gray-50 p-6 rounded-lg border">
          <h2 className="text-xl font-semibold text-gray-700 mb-4">Available Disks</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-gray-500 border-b border-gray-200">
                  <th className="py-2 font-medium text-left">Name</th>
                  <th className="py-2 font-medium text-left">Size</th>
                  <th className="py-2 font-medium text-left">File System</th>
                  <th className="py-2 font-medium text-left">Status</th>
                  <th className="py-2 font-medium text-center">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {disks.map((disk) => (
                  <tr key={disk.id}>
                    <td className="py-2">{disk.name}</td>
                    <td className="py-2">{formatBytes(disk.size)}</td>
                    <td className="py-2">{disk.fstype || 'N/A'}</td>
                    <td className="py-2">
                      <span className={`px-2 py-1 rounded-full text-xs font-semibold text-white ${getWarningLevelColor(disk.warning_level)}`}>
                        {disk.warning_level}
                      </span>
                    </td>
                    <td className="py-2 text-center">
                      <button
                        onClick={() => selectDisk(disk)}
                        disabled={!disk.can_wipe}
                        className={`px-3 py-1 rounded text-sm ${
                          disk.can_wipe 
                            ? 'bg-blue-600 text-white hover:bg-blue-700' 
                            : 'bg-gray-400 text-gray-200 cursor-not-allowed'
                        } transition-colors`}
                      >
                        Select
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <button
            onClick={refreshDisks}
            className="mt-4 w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors"
          >
            Refresh Disks
          </button>
        </div>

        {/* Wipe Options Section */}
        {showWipeOptions && (
          <div className="bg-gray-50 p-6 rounded-lg border">
            <h2 className="text-xl font-semibold text-gray-700 mb-4">Wipe Options</h2>
            <p className="text-gray-600 mb-4">
              Selected disk: <span className="font-bold">{selectedDisk?.name}</span>
            </p>
            
            {methodExplanation && (
              <div className="bg-blue-100 p-4 rounded-md text-sm text-blue-800 mb-4">
                <p className="font-medium">Method Explanation:</p>
                <p>{methodExplanation}</p>
              </div>
            )}

            <div className="space-y-4">
              <div>
                <label className="block font-medium text-gray-700 mb-2">Select Erasing Method</label>
                <select
                  value={wipeMethod}
                  onChange={(e) => handleMethodChange(e.target.value)}
                  className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="SinglePass">Single Pass (NIST 800-88)</option>
                  <option value="ThreePass">Three Pass (DoD 5220.22-M)</option>
                  <option value="SevenPass">Seven Pass (Gutmann lite)</option>
                  <option value="CryptoErase">Cryptographic Erase (AES-256)</option>
                  <option value="SecureFormat">Secure Format</option>
                </select>
              </div>
              
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  id="acknowledge-risks"
                  checked={acknowledgeRisks}
                  onChange={(e) => setAcknowledgeRisks(e.target.checked)}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <label htmlFor="acknowledge-risks" className="text-sm text-gray-600">
                  I acknowledge this will permanently destroy data on the selected drive.
                </label>
              </div>
              
              <button
                onClick={startWipe}
                disabled={!acknowledgeRisks}
                className={`w-full py-2 px-4 rounded-md transition-colors ${
                  acknowledgeRisks
                    ? 'bg-red-600 text-white hover:bg-red-700'
                    : 'bg-gray-400 text-gray-200 cursor-not-allowed'
                }`}
              >
                Start Wipe
              </button>
            </div>
          </div>
        )}

        {/* Wipe Progress Section */}
        {showProgress && (
          <div className="bg-gray-50 p-6 rounded-lg border">
            <h2 className="text-xl font-semibold text-gray-700 mb-4">Wipe Progress</h2>
            <p className="text-center font-medium text-gray-600 mb-4">{progress.current_stage}</p>
            <div className="w-full bg-gray-200 rounded-full h-3 mb-4">
              <div
                className="bg-blue-600 h-3 rounded-full transition-all duration-300"
                style={{ width: `${progress.progress_percent}%` }}
              ></div>
            </div>
            <div className="flex justify-between text-sm text-gray-500">
              <span>{progress.progress_percent.toFixed(1)}%</span>
              <span>{progress.speed}</span>
              <span>{progress.time_remaining}</span>
            </div>
          </div>
        )}

        {/* Certificate Section */}
        {showCertificate && certificate && (
          <div className="bg-gray-50 p-6 rounded-lg border">
            <h2 className="text-xl font-semibold text-gray-700 mb-4">Wipe Certificate</h2>
            
            {expertSummary && (
              <div className="bg-green-100 p-4 rounded-md text-sm text-green-800 mb-4">
                <p className="font-bold">Expert Analysis:</p>
                <p>{expertSummary}</p>
              </div>
            )}

            <div className="bg-white p-6 rounded-md shadow-inner space-y-2 text-sm text-gray-600 mb-4">
              <p><span className="font-bold">Operation ID:</span> {certificate.operation_id}</p>
              <p><span className="font-bold">Device:</span> {certificate.device}</p>
              <p><span className="font-bold">Method:</span> {certificate.method}</p>
              <p><span className="font-bold">Status:</span> <span className="text-green-600">{certificate.status}</span></p>
              <p><span className="font-bold">Compliance:</span> {certificate.compliance_level}</p>
              <p><span className="font-bold">Start Time:</span> {new Date(certificate.timestamp_start).toLocaleString()}</p>
              <p><span className="font-bold">End Time:</span> {new Date(certificate.timestamp_end).toLocaleString()}</p>
              <p><span className="font-bold">Bytes Processed:</span> {formatBytes(certificate.bytes_processed)}</p>
              <p><span className="font-bold">Verification Hash:</span> {certificate.verification_hash}</p>
            </div>

            <div className="flex justify-center space-x-4">
              <button
                onClick={downloadCertificate}
                className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors text-center"
              >
                Download JSON
              </button>
              <button
                onClick={printCertificate}
                className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors"
              >
                Print to PDF
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};



  const PricingPage = () => {
    const navigate = useNavigate();
    
    const plans = [
      {
        name: 'Basic',
        price: 29,
        features: [
          'Single drive wiping',
          'Basic overwrite patterns',
          'Email support',
          '30-day money back guarantee'
        ],
        popular: false
      },
      {
        name: 'Professional',
        price: 99,
        features: [
          'Multiple drive wiping',
          'NIST-compliant patterns',
          'Tamper-proof certificates',
          'Priority support',
          'Real-time progress tracking'
        ],
        popular: true
      },
      {
        name: 'Enterprise',
        price: 299,
        features: [
          'Unlimited drives',
          'Custom wipe patterns',
          'Batch operations',
          '24/7 phone support',
          'Compliance reports',
          'API access'
        ],
        popular: false
      }
    ];

    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-800 mb-4">Choose Your Plan</h1>
            <p className="text-xl text-gray-600">Secure your data with professional-grade wiping solutions</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {plans.map((plan) => (
              <div key={plan.name} className={`bg-white rounded-xl shadow-lg p-8 relative ${plan.popular ? 'ring-2 ring-green-500 transform scale-105' : ''}`}>
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <span className="bg-green-500 text-white px-4 py-1 rounded-full text-sm font-semibold">
                      Most Popular
                    </span>
                  </div>
                )}
                
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-gray-800 mb-4">{plan.name}</h3>
                  <div className="text-4xl font-bold text-green-600 mb-2">${plan.price}</div>
                  <div className="text-gray-500">per license</div>
                </div>
                
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className="text-gray-600">{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <button 
                  onClick={() => navigate(`/payment?plan=${plan.name.toLowerCase()}&price=${plan.price}`)} 
                  className={`w-full py-3 rounded-lg font-semibold transition-colors ${
                    plan.popular 
                      ? 'bg-green-600 hover:bg-green-700 text-white' 
                      : 'bg-gray-100 hover:bg-gray-200 text-gray-800'
                  }`}
                >
                  Get Started
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  const PaymentPage = () => {
    const [paymentComplete, setPaymentComplete] = useState(false);
    const [processing, setProcessing] = useState(false);
    const navigate = useNavigate();
    
    const urlParams = new URLSearchParams(window.location.search);
    const plan = urlParams.get('plan') || 'professional';
    const price = parseInt(urlParams.get('price')) || 99;

    const handlePayment = async () => {
      setProcessing(true);
      
      // Simulate Razorpay payment processing
      setTimeout(() => {
        setPaymentComplete(true);
        setProcessing(false);
      }, 2000);
    };

    if (paymentComplete) {
      return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
          <div className="bg-white rounded-xl shadow-lg p-8 text-center max-w-md mx-4">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Payment Successful!</h2>
            <p className="text-gray-600 mb-6">Your ZeroTrash {plan} license has been activated.</p>
            <button 
              onClick={() => navigate('/wipe')} 
              className="bg-green-600 hover:bg-green-700 px-6 py-3 rounded-lg text-white font-semibold w-full"
            >
              Start Using ZeroTrash
            </button>
          </div>
        </div>
      );
    }

    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-2xl mx-auto px-4">
          <h1 className="text-3xl font-bold text-gray-800 text-center mb-8">Complete Your Purchase</h1>
          
          <div className="bg-white rounded-xl shadow-lg p-8">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-2">
                {plan.charAt(0).toUpperCase() + plan.slice(1)} Plan
              </h2>
              <div className="text-4xl font-bold text-green-600">${price}</div>
            </div>
            
            <div className="space-y-4 mb-8">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Card Number</label>
                <input 
                  type="text" 
                  placeholder="1234 5678 9012 3456"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>
              
              <div className="flex space-x-4">
                <div className="flex-1">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Expiry</label>
                  <input 
                    type="text" 
                    placeholder="MM/YY"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                </div>
                <div className="flex-1">
                  <label className="block text-sm font-medium text-gray-700 mb-2">CVV</label>
                  <input 
                    type="text" 
                    placeholder="123"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Cardholder Name</label>
                <input 
                  type="text" 
                  placeholder="John Doe"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>
              
              <div className="bg-gray-50 p-4 rounded-md">
                <div className="flex justify-between items-center text-lg font-semibold">
                  <span>Total Amount:</span>
                  <span>${price}</span>
                </div>
              </div>
              
              <button 
                onClick={handlePayment}
                disabled={processing}
                className="w-full bg-green-600 hover:bg-green-700 disabled:bg-gray-400 py-3 rounded-md text-white font-semibold flex items-center justify-center space-x-2"
              >
                <CreditCard className="h-5 w-5" />
                <span>{processing ? 'Processing Payment...' : 'Pay with Razorpay'}</span>
              </button>
            </div>
            
            <div className="text-center">
              <p className="text-sm text-gray-500">
                Secured by Razorpay • 30-day money back guarantee
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const LoginPage = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [isLogin, setIsLogin] = useState(true);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
      e.preventDefault();
      setError('');
      setLoading(true);

      // Mock authentication with simple validation
      if (email && password) {
        setTimeout(() => {
          handleLogin(email, password);
          navigate('/');
          setLoading(false);
        }, 1000);
      } else {
        setError('Please enter both email and password');
        setLoading(false);
      }
    };

    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12">
        <div className="bg-white rounded-xl shadow-lg p-8 max-w-md w-full mx-4">
          <div className="text-center mb-8">
            <ZeroTrashLogo />
            <h2 className="text-2xl font-bold text-gray-800 mt-4">
              {isLogin ? 'Welcome Back' : 'Create Account'}
            </h2>
            <p className="text-gray-600 mt-2">
              {isLogin ? 'Sign in to your ZeroTrash account' : 'Join ZeroTrash today'}
            </p>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
              {error}
            </div>
          )}
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                placeholder="your@email.com"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
              <div className="relative">
                <input 
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent pr-10"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>
            
            <button 
              type="submit"
              disabled={loading}
              className="w-full bg-green-600 hover:bg-green-700 disabled:bg-gray-400 py-3 rounded-md text-white font-semibold transition-colors"
            >
              {loading ? 'Please wait...' : (isLogin ? 'Sign In' : 'Create Account')}
            </button>
          </form>
          
          <div className="mt-6 text-center">
            <button
              onClick={() => setIsLogin(!isLogin)}
              className="text-green-600 hover:text-green-700 font-medium"
            >
              {isLogin ? "Don't have an account? Sign up" : "Already have an account? Sign in"}
            </button>
          </div>
          
          <div className="mt-4 text-center text-sm text-gray-500">
            Demo credentials: any email and password
          </div>
        </div>
      </div>
    );
  };

  const ProfilePage = () => {
    if (!user) {
      return <Navigate to="/login" replace />;
    }
    
    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-2xl mx-auto px-4">
          <h1 className="text-3xl font-bold text-gray-800 text-center mb-8">User Profile</h1>
          
          <div className="bg-white rounded-xl shadow-lg p-8">
            <div className="text-center mb-8">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <User className="h-10 w-10 text-green-600" />
              </div>
              <h2 className="text-xl font-bold text-gray-800">{user?.name}</h2>
              <p className="text-gray-600">{user?.email}</p>
            </div>
            
            <div className="space-y-6">
              <div className="bg-gray-50 rounded-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-800">Subscription Status</h3>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    subscription?.status === 'active' 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-red-100 text-red-800'
                  }`}>
                    {subscription?.status === 'active' ? 'Active' : 'Inactive'}
                  </span>
                </div>
                {subscription?.status === 'active' ? (
                  <div className="space-y-2 text-gray-700">
                    <p><span className="font-medium">Plan:</span> {subscription.plan}</p>
                    <p><span className="font-medium">Status:</span> Active until renewal</p>
                  </div>
                ) : (
                  <div className="text-center">
                    <p className="text-gray-600 mb-4">No active subscription</p>
                    <Link 
                      to="/pricing" 
                      className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded-lg text-white font-medium"
                    >
                      Choose a Plan
                    </Link>
                  </div>
                )}
              </div>
              
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Usage Statistics</h3>
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div className="bg-white p-4 rounded-lg">
                    <div className="text-2xl font-bold text-green-600">8</div>
                    <div className="text-sm text-gray-600">Drives Wiped</div>
                  </div>
                  <div className="bg-white p-4 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600">1.2 TB</div>
                    <div className="text-sm text-gray-600">Data Secured</div>
                  </div>
                </div>
              </div>
              
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Security</h3>
                <div className="space-y-3 text-gray-700">
                  <p><span className="font-medium">Last login:</span> {new Date().toLocaleDateString()}</p>
                  <p><span className="font-medium">Account created:</span> Recently</p>
                  <p><span className="font-medium">Certificates generated:</span> <span className="text-green-600">5 verified</span></p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  if (authLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <RefreshCw className="h-12 w-12 text-green-600 animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Loading ZeroTrash...</p>
        </div>
      </div>
    );
  }

  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Navigation />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/wipe" element={<WipePage />} />
          <Route path="/pricing" element={<PricingPage />} />
          <Route path="/payment" element={<PaymentPage />} />
          <Route path="/how-it-works" element={<HowItWorksPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/profile" element={<ProfilePage />} />
        </Routes>
      </div>
    </Router>
  );
};

export default ZeroTrash;