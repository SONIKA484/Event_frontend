import React, { useEffect, useState } from 'react';
import EventForm from './components/EventForm';
import EventList from './components/EventList';
import './App.css';

function App() {
  const [events, setEvents] = useState([]);
   const fetchEvents = async () => {
    try{
    const response = await fetch('http://localhost:3000/event');
    const data = await response.json();
    setEvents(data);
     } catch (error) {
      console.error('Failed to fetch events:', error);
    }
  };

   const deleteEvent = async (id) => {
    try{
    await fetch(`http://localhost:3000/event/${id}`, {
      method: 'DELETE',
    });
    fetchEvents(); // Refresh event list
    } catch (error) {
      console.error('Failed to delete event:', error);
    }
  };

  const addEvent = async(event) => {
    try{
    await fetch('http://localhost:3000/event',{
      method:'POST',
      headers:{
           'Content-Type': 'application/json'
      },
       body: JSON.stringify(event)
    })
     fetchEvents();
     } catch (error) {
      console.error('Failed to add event:', error);
    }
  };

   useEffect(() => {
  events.forEach(event => {
    const eventTime = new Date(event.date).getTime();
    const now = Date.now();
    const diff = eventTime - now;

    if (diff > 0 && diff <= 3600000) { // 1 hour before
      setTimeout(() => {
        alert(`Reminder: "${event.title}" is starting soon at ${event.location}!`);
      }, diff);
    }
  });
}, [events]);
  

  

  return (
    <div className="eventform-bg">
  <div className="container">
    <h1>Event Planner</h1>
    <EventForm addEvent={addEvent} />
    <EventList events={events} onDelete={deleteEvent} />
  </div>
</div>
  );
}

export default App;