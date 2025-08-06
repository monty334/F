import React, { useEffect, useState } from 'react';
import { supabase } from './supabaseClient';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  const [constructors, setConstructors] = useState([]);
  const [newConstructor, setNewConstructor] = useState({ team_name: '', points: '', category: 'F1' });

  const [news, setNews] = useState([]);
  const [newNews, setNewNews] = useState({ title: '', content: '', image_url: '', date: '' });

  const [events, setEvents] = useState([]);
  const [newEvent, setNewEvent] = useState({ name: '', location: '', date: '', category: 'F1' });

  const [teams, setTeams] = useState([]);
  const [newTeam, setNewTeam] = useState({ name: '', category: 'F1' });

  const [drivers, setDrivers] = useState([]);
  const [newDriver, setNewDriver] = useState({ name: '', number: '', category: 'F1', points: '' });

  useEffect(() => {
    fetchConstructors();
    fetchNews();
    fetchEvents();
    fetchTeams();
    fetchDrivers();
  }, []);

  // === FETCHING ===
  const fetchConstructors = async () => {
    const { data } = await supabase.from('constructors').select('*');
    setConstructors(data || []);
  };

  const fetchNews = async () => {
    const { data } = await supabase.from('news').select('*');
    setNews(data || []);
  };

  const fetchEvents = async () => {
    const { data } = await supabase.from('events').select('*');
    setEvents(data || []);
  };

  const fetchTeams = async () => {
    const { data } = await supabase.from('teams').select('*');
    setTeams(data || []);
  };

  const fetchDrivers = async () => {
    const { data } = await supabase.from('drivers').select('*');
    setDrivers(data || []);
  };

  // === ADD HANDLERS ===
  const addConstructor = async () => {
    if (!newConstructor.team_name || !newConstructor.points || !newConstructor.category) return;
    await supabase.from('constructors').insert([newConstructor]);
    setNewConstructor({ team_name: '', points: '', category: 'F1' });
    fetchConstructors();
  };

  const addNews = async () => {
    if (!newNews.title || !newNews.content || !newNews.date) return;
    await supabase.from('news').insert([newNews]);
    setNewNews({ title: '', content: '', image_url: '', date: '' });
    fetchNews();
  };

  const addEvent = async () => {
    if (!newEvent.name || !newEvent.location || !newEvent.date) return;
    await supabase.from('events').insert([newEvent]);
    setNewEvent({ name: '', location: '', date: '', category: 'F1' });
    fetchEvents();
  };

  const addTeam = async () => {
    if (!newTeam.name || !newTeam.category) return;
    await supabase.from('teams').insert([newTeam]);
    setNewTeam({ name: '', category: 'F1' });
    fetchTeams();
  };

  const addDriver = async () => {
    if (!newDriver.name || !newDriver.number || !newDriver.points) return;
    await supabase.from('drivers').insert([newDriver]);
    setNewDriver({ name: '', number: '', category: 'F1', points: '' });
    fetchDrivers();
  };

  // === DELETE HANDLERS ===
  const deleteItem = async (table, id, fetchFunction) => {
    await supabase.from(table).delete().eq('id', id);
    fetchFunction();
  };

  // === EDIT HANDLERS ===
  const updateItem = async (table, id, field, value, fetchFunction) => {
    await supabase.from(table).update({ [field]: value }).eq('id', id);
    fetchFunction();
  };

  // === CATEGORY DROPDOWN ===
  const categoryOptions = ['F1', 'F2', 'F3', 'F4'];

  const sectionStyle = {
    padding: 20,
    border: '1px solid #ccc',
    borderRadius: 10,
    marginBottom: 30,
    background: '#fff',
  };

  return (
    <div style={{ maxWidth: 1000, margin: '0 auto', padding: 20, fontFamily: 'Arial, sans-serif' }}>
      <h1 style={{ textAlign: 'center' }}>Admin Dashboard</h1>
      <div style={{ textAlign: 'center', marginBottom: 20 }}>
        <Link to="/" style={{ color: '#cc1f1f', fontWeight: 'bold', textDecoration: 'none' }}>
          ← Go Back Home
        </Link>
      </div>

      {/* === CONSTRUCTORS === */}
      <section style={sectionStyle}>
        <h2>Constructors</h2>
        <div style={{ display: 'flex', gap: 10 }}>
          <input placeholder="Team Name" value={newConstructor.team_name} onChange={e => setNewConstructor({ ...newConstructor, team_name: e.target.value })} />
          <input placeholder="Points" type="number" value={newConstructor.points} onChange={e => setNewConstructor({ ...newConstructor, points: e.target.value })} />
          <select value={newConstructor.category} onChange={e => setNewConstructor({ ...newConstructor, category: e.target.value })}>
            {categoryOptions.map(c => <option key={c}>{c}</option>)}
          </select>
          <button onClick={addConstructor}>Add Constructor</button>
        </div>
        <ul>
          {constructors.map(c => (
            <li key={c.id}>
              <strong>{c.team_name}</strong> ({c.category}) —
              <input
                type="number"
                value={c.points}
                onChange={e => updateItem('constructors', c.id, 'points', e.target.value, fetchConstructors)}
                style={{ marginLeft: 10, width: 60 }}
              /> pts
              <button onClick={() => deleteItem('constructors', c.id, fetchConstructors)} style={{ marginLeft: 10 }}>❌</button>
            </li>
          ))}
        </ul>
      </section>

      {/* === DRIVERS === */}
      <section style={sectionStyle}>
        <h2>Drivers</h2>
        <div style={{ display: 'flex', gap: 10 }}>
          <input placeholder="Name" value={newDriver.name} onChange={e => setNewDriver({ ...newDriver, name: e.target.value })} />
          <input placeholder="Number" value={newDriver.number} onChange={e => setNewDriver({ ...newDriver, number: e.target.value })} />
          <input placeholder="Points" type="number" value={newDriver.points} onChange={e => setNewDriver({ ...newDriver, points: e.target.value })} />
          <select value={newDriver.category} onChange={e => setNewDriver({ ...newDriver, category: e.target.value })}>
            {categoryOptions.map(c => <option key={c}>{c}</option>)}
          </select>
          <button onClick={addDriver}>Add Driver</button>
        </div>
        <ul>
          {drivers.map(d => (
            <li key={d.id}>
              #{d.number} <strong>{d.name}</strong> ({d.category}) —
              <input
                type="number"
                value={d.points}
                onChange={e => updateItem('drivers', d.id, 'points', e.target.value, fetchDrivers)}
                style={{ marginLeft: 10, width: 60 }}
              /> pts
              <button onClick={() => deleteItem('drivers', d.id, fetchDrivers)} style={{ marginLeft: 10 }}>❌</button>
            </li>
          ))}
        </ul>
      </section>

      {/* === TEAMS === */}
      <section style={sectionStyle}>
        <h2>Teams</h2>
        <div style={{ display: 'flex', gap: 10 }}>
          <input placeholder="Team Name" value={newTeam.name} onChange={e => setNewTeam({ ...newTeam, name: e.target.value })} />
          <select value={newTeam.category} onChange={e => setNewTeam({ ...newTeam, category: e.target.value })}>
            {categoryOptions.map(c => <option key={c}>{c}</option>)}
          </select>
          <button onClick={addTeam}>Add Team</button>
        </div>
        <ul>
          {teams.map(t => (
            <li key={t.id}>
              <strong>{t.name}</strong> ({t.category})
              <button onClick={() => deleteItem('teams', t.id, fetchTeams)} style={{ marginLeft: 10 }}>❌</button>
            </li>
          ))}
        </ul>
      </section>

      {/* === EVENTS === */}
      <section style={sectionStyle}>
        <h2>Events</h2>
        <div style={{ display: 'flex', gap: 10 }}>
          <input placeholder="Event Name" value={newEvent.name} onChange={e => setNewEvent({ ...newEvent, name: e.target.value })} />
          <input placeholder="Location" value={newEvent.location} onChange={e => setNewEvent({ ...newEvent, location: e.target.value })} />
          <input type="date" value={newEvent.date} onChange={e => setNewEvent({ ...newEvent, date: e.target.value })} />
          <select value={newEvent.category} onChange={e => setNewEvent({ ...newEvent, category: e.target.value })}>
            {categoryOptions.map(c => <option key={c}>{c}</option>)}
          </select>
          <button onClick={addEvent}>Add Event</button>
        </div>
        <ul>
          {events.map(e => (
            <li key={e.id}>
              <strong>{e.name}</strong> ({e.location}, {e.category}) – {e.date}
              <button onClick={() => deleteItem('events', e.id, fetchEvents)} style={{ marginLeft: 10 }}>❌</button>
            </li>
          ))}
        </ul>
      </section>

      {/* === NEWS === */}
      <section style={sectionStyle}>
        <h2>News</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <input placeholder="Title" value={newNews.title} onChange={e => setNewNews({ ...newNews, title: e.target.value })} />
          <textarea placeholder="Content" rows="3" value={newNews.content} onChange={e => setNewNews({ ...newNews, content: e.target.value })} />
          <input placeholder="Image URL" value={newNews.image_url} onChange={e => setNewNews({ ...newNews, image_url: e.target.value })} />
          <input type="date" value={newNews.date} onChange={e => setNewNews({ ...newNews, date: e.target.value })} />
          <button onClick={addNews}>Add News</button>
        </div>
        <ul>
          {news.map(n => (
            <li key={n.id}>
              <strong>{n.title}</strong> — {n.date}
              <button onClick={() => deleteItem('news', n.id, fetchNews)} style={{ marginLeft: 10 }}>❌</button>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
