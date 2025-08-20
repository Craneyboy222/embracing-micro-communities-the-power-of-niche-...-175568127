import React from 'react';
import TimePicker from 'react-time-picker';
import 'react-time-picker/dist/TimePicker.css';
import PropTypes from 'prop-types';

interface TimePickerProps {
  selectedTime: string;
  onChange: (time: string) => void;
  className?: string;
}

const CustomTimePicker: React.FC<TimePickerProps> = ({ selectedTime, onChange, className }) => {
  return (
    <div className={`time-picker-container ${className}`} aria-label="Time Picker">
      <TimePicker
        value={selectedTime}
        onChange={onChange}
        disableClock={true}
      />
    </div>
  );
};

CustomTimePicker.propTypes = {
  selectedTime: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
  className: PropTypes.string,
};

export default CustomTimePicker;
