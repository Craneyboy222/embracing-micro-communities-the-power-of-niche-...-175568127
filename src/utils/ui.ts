import React from 'react';

export function LoadingSpinner() {
  return <div className="spinner">Loading...</div>;
}

export function ErrorAlert({ message }: { message: string }) {
  return <div className="alert alert-danger">{message}</div>;
}

export function SuccessAlert({ message }: { message: string }) {
  return <div className="alert alert-success">{message}</div>;
}