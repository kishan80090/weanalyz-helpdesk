import React from 'react';

export default function TicketList({tickets, selectTicket, activeId}) {
  return (
    <div className="ticket-list">
      {tickets.map(t => (
        <div key={t.id} className="ticket" onClick={()=>selectTicket(t.id)} style={{border:t.id===activeId?'1px solid rgba(110,231,183,0.15)':''}}>
          <div className="title">{t.title}</div>
          <div className="meta">{t.id} • {t.status} • {t.assigned} • {t.created}</div>
        </div>
      ))}
    </div>
  )
}
