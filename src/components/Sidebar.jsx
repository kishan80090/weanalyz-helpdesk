import React from 'react';

export default function Sidebar({view, setView, customViews}) {
  return (
    <div className="sidebar">
      <div className="logo">WeAnalyz Helpdesk</div>
      <div style={{marginTop:8}}>
        <div className={"nav-item "+(view==='dashboard'?'active':'')} onClick={()=>setView('dashboard')}>Dashboard</div>
        <div className={"nav-item "+(view==='tickets'?'active':'')} onClick={()=>setView('tickets')}>Tickets</div>
        <div className="nav-item">Knowledge Base</div>
        <div className="nav-item">Agents</div>
        <div className="nav-item">Reports</div>
      </div>
      <div style={{marginTop:'auto'}}>
        <div className="small">Custom Views</div>
        {customViews.map(cv => <div key={cv} className="nav-item">{cv}</div>)}
      </div>
    </div>
  )
}
