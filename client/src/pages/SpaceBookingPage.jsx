
import { useState } from 'react';

export default function SpaceBookingPage() {
  const [space, setSpace] = useState('');
  const [date, setDate] = useState('');
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');
  const [message, setMessage] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    setMessage('');

    if (endTime <= startTime) {
      setMessage('End time must be later than start time.');
      return;
    }

    // UI submission only: connect this to a booking API when available.
    setMessage('Booking details validated successfully.');
  }

  return (
    <main>
      <h1>Book a Space</h1>

      <form onSubmit={handleSubmit}>
        <label>
          Choose a space
          <select
            value={space}
            onChange={(e) => setSpace(e.target.value)}
            required
          >
            <option value="">Select a space</option>
            <option value="study-room">Study Room</option>
            <option value="computer-lab">Computer Lab</option>
            <option value="meeting-room">Meeting Room</option>
          </select>
        </label>

        <label>
          Date
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            min={new Date().toLocaleDateString('en-CA')}
            required
          />
        </label>

        <label>
          Start time
          <input
            type="time"
            value={startTime}
            onChange={(e) => setStartTime(e.target.value)}
            required
          />
        </label>

        <label>
          End time
          <input
            type="time"
            value={endTime}
            onChange={(e) => setEndTime(e.target.value)}
            required
          />
        </label>

        {message && <p role="status">{message}</p>}

        <button type="submit">Submit booking</button>
      </form>
    </main>
  );
}
