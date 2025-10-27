import React, {useState} from 'react';
import MessageComposer from './MessageComposer';

export default function TicketDetail({ticket, onAddMessage}) {
  const [tab, setTab] = useState('Public');
  if(!ticket) return <div className="detail"><div className="small">Select a ticket to view details</div></div>;
  return (
    <div className="detail">
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
        <div>
          <div style={{fontWeight:700,fontSize:18}}>{ticket.title}</div>
          <div className="small">{ticket.id} • {ticket.status} • Assigned: {ticket.assigned}</div>
        </div>
        <div className="small">Priority: {ticket.priority}</div>
      </div>

      <div className="thread">
        {ticket.messages.map((m,idx)=>(
          <div key={idx} className={"msg "+(m.from==='User'?'':'user')}>
            <div style={{fontSize:12,color:'var(--muted)'}}>{m.from}</div>
            <div style={{marginTop:6}}>{m.text}</div>
          </div>
        ))}
      </div>

      <div className="composer">
        <div className="tabs">
          <div className={"tab "+(tab==='Public'?'active':'')} onClick={()=>setTab('Public')}>Public</div>
          <div className={"tab "+(tab==='Private'?'active':'')} onClick={()=>setTab('Private')}>Private</div>
        </div>
        <MessageComposer onSend={(text)=>onAddMessage(ticket.id, text, tab)} />
      </div>
    </div>
  )
}
