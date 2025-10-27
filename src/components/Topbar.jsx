import React from 'react';

export default function Topbar({onSearch}) {
  return (
    <div className="topbar">
      <div style={{display:'flex',alignItems:'center',gap:12}}>
        <div className="search"><input placeholder="Search tickets or users..." onChange={(e)=>onSearch(e.target.value)} style={{background:'transparent',border:'none',outline:'none',color:'inherit'}} /></div>
        <div className="small">New Ticket</div>
      </div>
      <div style={{display:'flex',gap:12,alignItems:'center'}}>
        <div className="small">Notifications</div>
        <div className="small">Admin</div>
      </div>
    </div>
  )
}
