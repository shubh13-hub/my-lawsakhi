import React, { useState, useEffect } from 'react';
import { AlertTriangle, X } from 'lucide-react';

const SOSButton = () => {
  const [showPopup, setShowPopup] = useState(false);
  const [countdown, setCountdown] = useState(10);
  const [alertSent, setAlertSent] = useState(false);
  const [isCountingDown, setIsCountingDown] = useState(false);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    
    if (isCountingDown && countdown > 0) {
      interval = setInterval(() => {
        setCountdown((prev) => prev - 1);
      }, 1000);
    } else if (countdown === 0 && isCountingDown) {
      handleSOSAlert();
    }

    return () => clearInterval(interval);
  }, [countdown, isCountingDown]);

  const handleSOSClick = () => {
    setShowPopup(true);
    setCountdown(10);
    setIsCountingDown(true);
    setAlertSent(false);
  };

  const handleCancel = () => {
    setShowPopup(false);
    setIsCountingDown(false);
    setCountdown(10);
    setAlertSent(false);
  };

  const handleSOSAlert = () => {
    setIsCountingDown(false);
    setAlertSent(true);
    
    // Simulate storing alert details
    const alertData = {
      timestamp: new Date().toLocaleString(),
      location: "Location services placeholder - Mumbai, Maharashtra",
      status: "Alert sent to Police and registered emergency contacts"
    };
    
    console.log('SOS Alert Data:', alertData);
    
    // Auto-close popup after 3 seconds
    setTimeout(() => {
      setShowPopup(false);
      setAlertSent(false);
      setCountdown(10);
    }, 3000);
  };

  return (
    <>
      {/* SOS Button */}
      <button
        onClick={handleSOSClick}
        className="fixed bottom-6 right-6 bg-gradient-to-br from-[#FF4C4C] to-red-600 hover:from-red-600 hover:to-red-700 text-white rounded-full p-5 shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:scale-110 z-50 animate-pulse hover:animate-none"
        aria-label="Emergency SOS"
      >
        <AlertTriangle className="h-7 w-7" />
      </button>

      {/* SOS Popup */}
      {showPopup && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-in fade-in duration-300">
          <div className="bg-white rounded-3xl p-8 max-w-sm w-full mx-4 shadow-3xl border border-gray-100 animate-in zoom-in-95 duration-300">
            {!alertSent ? (
              <>
                <div className="text-center mb-6">
                  <div className="mx-auto w-20 h-20 bg-gradient-to-br from-[#FF4C4C] to-red-600 rounded-full flex items-center justify-center mb-6 animate-pulse">
                    <AlertTriangle className="h-10 w-10 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Emergency SOS</h3>
                  <p className="text-gray-600 mb-2 leading-relaxed">
                    Hold on! Your SOS alert will be sent in{' '}
                    <span className="font-bold text-[#FF4C4C] text-xl">{countdown}</span> seconds.
                  </p>
                  <p className="text-gray-500 text-sm">
                    Tap cancel if this was triggered accidentally.
                  </p>
                </div>

                <div className="mb-6">
                  <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                    <div 
                      className="bg-gradient-to-r from-[#FF4C4C] to-red-600 h-3 rounded-full transition-all duration-1000 ease-linear shadow-sm"
                      style={{ width: `${((10 - countdown) / 10) * 100}%` }}
                    ></div>
                  </div>
                </div>

                <button
                  onClick={handleCancel}
                  className="w-full bg-white border-2 border-[#FF4C4C] text-[#FF4C4C] py-4 px-6 rounded-2xl font-semibold hover:bg-red-50 hover:border-red-600 hover:text-red-600 transition-all duration-200 transform hover:scale-105"
                >
                  Cancel Alert
                </button>
              </>
            ) : (
              <div className="text-center">
                <div className="mx-auto w-20 h-20 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center mb-6 animate-in zoom-in duration-500">
                  <svg className="h-10 w-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Alert Sent Successfully!</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Your emergency alert has been sent to Police and registered emergency contacts.
                </p>
                <div className="bg-gradient-to-r from-gray-50 to-blue-50 rounded-2xl p-4 text-left text-sm text-gray-700 border border-gray-100">
                  <p><strong>Time:</strong> {new Date().toLocaleString()}</p>
                  <p><strong>Location:</strong> Mumbai, Maharashtra (placeholder)</p>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default SOSButton;