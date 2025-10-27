import React, {useState, useMemo} from 'react';
import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';
import TicketList from './components/TicketList';
import TicketDetail from './components/TicketDetail';
import Login from './components/Login';
import { tickets as initialTickets } from './data/tickets';

export default function App(){
  const [user, setUser] = useState(null);
  const [view, setView] = useState('dashboard');
  const [tickets, setTickets] = useState(initialTickets);
  const [activeId, setActiveId] = useState(tickets[0].id);
  const [query, setQuery] = useState('');
  const customViews = ['My Open', 'Escalations'];
  
  const filtered = useMemo(()=>{
    if(!query) return tickets;
    const q = query.toLowerCase();
    return tickets.filter(t=> t.title.toLowerCase().includes(q) || t.id.toLowerCase().includes(q));
  },[tickets,query]);

  const activeTicket = tickets.find(t=>t.id===activeId);

  const addMessage = (ticketId, text, visibility='Public')=>{
    setTickets(prev=>{
      return prev.map(t=>{
        if(t.id===ticketId){
          return {...t, messages:[...t.messages, {from: visibility==='Public'?'Agent':'Agent (Private)', text}]}
        }
        return t;
      })
    })
  }

  if(!user) return <Login onLogin={setUser} />;

  return (
    <div className="app">
      <Sidebar view={view} setView={setView} customViews={customViews} />
      <div className="container">
        <Topbar onSearch={setQuery} />
        <div className="cards">
          <div className="card">
            <div className="small">Open Tickets</div>
            <div style={{fontWeight:700,fontSize:20}}>12</div>
          </div>
          <div className="card">
            <div className="small">Pending</div>
            <div style={{fontWeight:700,fontSize:20}}>3</div>
          </div>
          <div className="card">
            <div className="small">Closed</div>
            <div style={{fontWeight:700,fontSize:20}}>34</div>
          </div>
        </div>

        <div className="content">
          <TicketList tickets={filtered} selectTicket={setActiveId} activeId={activeId} />
          <TicketDetail ticket={activeTicket} onAddMessage={addMessage} />
        </div>

      </div>
    </div>
  )
}
