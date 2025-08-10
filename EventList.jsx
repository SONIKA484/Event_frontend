import React from 'react';

function EventList({ events, onDelete }) {
  return (
    <div className="event-list-wrapper">
      <div className="event-list-container">
        <h2>Upcoming Events</h2>
        {events.length === 0 ? (
          <p>No events added yet.</p>
        ) : (
          <ul>
            {events.map((event, index) => (
              <li key={index} className="event-item">
                <strong>{event.title}</strong> – {new Date(event.date).toLocaleDateString()} at {event.location}
                <br />
                <em>{event.notes}</em>
                <br />
                <button onClick={() => onDelete(event._id)}>Delete</button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default EventList;