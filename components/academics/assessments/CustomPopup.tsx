"use client";

import React from "react";

interface CustomPopupProps {
  message: string;
  confirmText: string;
  cancelText: string;
  onConfirm: () => void;
  onCancel: () => void;
}

const CustomPopup: React.FC<CustomPopupProps> = ({
  message,
  confirmText,
  cancelText,
  onConfirm,
  onCancel,
}) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="custom-popup">
        <p className="text-center text-gray-800 mb-4">{message}</p>
        <div className="popup-buttons">
          <button onClick={onConfirm} className="hover:bg-blue-700 transition">
            {confirmText}
          </button>
          <button onClick={onCancel} className="hover:bg-blue-700 transition">
            {cancelText}
          </button>
        </div>
      </div>
    </div>
  );
};

export default CustomPopup;
